using System.Text;
using DefesaCivil.Api.Data;
using DefesaCivil.Api.DTOs.Documento;
using DefesaCivil.Api.Entities;
using Microsoft.EntityFrameworkCore;

namespace DefesaCivil.Api.Services;

public sealed class DocumentoService
{
    public const long MaxFileBytes = 25 * 1024 * 1024;

    private static readonly Dictionary<string, string> AllowedTypes = new(StringComparer.OrdinalIgnoreCase)
    {
        [".docx"] = "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        [".pdf"] = "application/pdf",
        [".txt"] = "text/plain",
        [".jpg"] = "image/jpeg",
        [".jpeg"] = "image/jpeg",
        [".png"] = "image/png"
    };

    private readonly AppDbContext _context;
    private readonly string _storageRoot;
    private readonly ILogger<DocumentoService> _logger;

    public DocumentoService(
        AppDbContext context,
        IWebHostEnvironment environment,
        IConfiguration configuration,
        ILogger<DocumentoService> logger)
    {
        _context = context;
        _logger = logger;

        var configuredRoot = configuration["DocumentStorage:RootPath"];
        _storageRoot = Path.GetFullPath(string.IsNullOrWhiteSpace(configuredRoot)
            ? Path.Combine(environment.ContentRootPath, "App_Data", "documentos")
            : configuredRoot);
    }

    public async Task<List<DocumentoResponseDto>> ListarAsync(CancellationToken cancellationToken)
    {
        var documentos = await _context.Documentos
            .OrderByDescending(documento => documento.CriadoEmUtc)
            .ThenByDescending(documento => documento.Id)
            .ToListAsync(cancellationToken);

        return documentos.Select(ToResponse).ToList();
    }

    public async Task<DocumentoResponseDto> EnviarAsync(
        IFormFile arquivo,
        string? usuarioId,
        string? usuario,
        CancellationToken cancellationToken)
    {
        var extensao = await ValidarArquivoAsync(arquivo, cancellationToken);
        var tipoConteudo = AllowedTypes[extensao];

        var nomeArquivo = SanitizarNomeArquivo(arquivo.FileName);
        var id = Guid.NewGuid().ToString("N");
        var nomeArmazenado = $"{id}{extensao.ToLowerInvariant()}";
        var documento = new Documento
        {
            Id = id,
            GrupoId = id,
            Versao = 1,
            NomeArquivo = nomeArquivo,
            NomeArmazenado = nomeArmazenado,
            TipoConteudo = tipoConteudo,
            UsuarioId = usuarioId,
            Usuario = NomeUsuarioOuSistema(usuario),
            CriadoEmUtc = DateTime.UtcNow
        };

        return await PersistirAsync(
            documento,
            (output, token) => arquivo.CopyToAsync(output, token),
            cancellationToken);
    }

    public async Task<DocumentoResponseDto?> CriarVersaoArquivoAsync(
        string id,
        IFormFile arquivo,
        string? usuarioId,
        string? usuario,
        CancellationToken cancellationToken)
    {
        var origem = await _context.Documentos
            .FirstOrDefaultAsync(item => item.Id == id, cancellationToken);

        if (origem is null)
            return null;

        var extensao = await ValidarArquivoAsync(arquivo, cancellationToken);
        if (!Path.GetExtension(origem.NomeArquivo).Equals(extensao, StringComparison.OrdinalIgnoreCase))
        {
            throw new DocumentoInvalidoException(
                $"A nova versão deve manter o formato {Path.GetExtension(origem.NomeArquivo)}.");
        }

        var grupoId = origem.GrupoId ?? origem.Id;
        var idNovaVersao = Guid.NewGuid().ToString("N");
        var documento = new Documento
        {
            Id = idNovaVersao,
            GrupoId = grupoId,
            Versao = await ObterProximaVersaoAsync(grupoId, cancellationToken),
            NomeArquivo = origem.NomeArquivo,
            NomeArmazenado = $"{idNovaVersao}{extensao.ToLowerInvariant()}",
            TipoConteudo = AllowedTypes[extensao],
            UsuarioId = usuarioId,
            Usuario = NomeUsuarioOuSistema(usuario),
            CriadoEmUtc = DateTime.UtcNow
        };

        return await PersistirAsync(
            documento,
            (output, token) => arquivo.CopyToAsync(output, token),
            cancellationToken);
    }

    public async Task<DocumentoTextoResponseDto?> LerTextoAsync(
        string id,
        CancellationToken cancellationToken)
    {
        var documento = await _context.Documentos
            .FirstOrDefaultAsync(item => item.Id == id, cancellationToken);

        if (documento is null)
            return null;

        GarantirTexto(documento);
        var caminho = CaminhoArmazenado(documento);
        if (!System.IO.File.Exists(caminho))
            return null;

        string conteudo;
        try
        {
            conteudo = await System.IO.File.ReadAllTextAsync(
                caminho,
                new UTF8Encoding(false, true),
                cancellationToken);
        }
        catch (DecoderFallbackException)
        {
            throw new DocumentoInvalidoException(
                "O TXT não está codificado em UTF-8 e não pode ser editado pelo editor básico.",
                StatusCodes.Status422UnprocessableEntity);
        }

        return new DocumentoTextoResponseDto
        {
            Id = documento.Id,
            GrupoId = documento.GrupoId ?? documento.Id,
            NomeArquivo = documento.NomeArquivo,
            Versao = documento.Versao,
            Conteudo = conteudo
        };
    }

    public async Task<DocumentoResponseDto?> CriarVersaoTextoAsync(
        string id,
        string conteudo,
        string? usuarioId,
        string? usuario,
        CancellationToken cancellationToken)
    {
        var origem = await _context.Documentos
            .FirstOrDefaultAsync(item => item.Id == id, cancellationToken);

        if (origem is null)
            return null;

        GarantirTexto(origem);
        var bytes = CodificarTexto(conteudo);
        GarantirLimiteTexto(bytes);

        var grupoId = origem.GrupoId ?? origem.Id;
        var idNovaVersao = Guid.NewGuid().ToString("N");
        var documento = new Documento
        {
            Id = idNovaVersao,
            GrupoId = grupoId,
            Versao = await ObterProximaVersaoAsync(grupoId, cancellationToken),
            NomeArquivo = origem.NomeArquivo,
            NomeArmazenado = $"{idNovaVersao}.txt",
            TipoConteudo = "text/plain",
            UsuarioId = usuarioId,
            Usuario = NomeUsuarioOuSistema(usuario),
            CriadoEmUtc = DateTime.UtcNow
        };

        return await PersistirAsync(
            documento,
            (output, token) => output.WriteAsync(bytes.AsMemory(), token).AsTask(),
            cancellationToken);
    }

    private async Task<string> ValidarArquivoAsync(IFormFile arquivo, CancellationToken cancellationToken)
    {
        if (arquivo.Length <= 0)
            throw new DocumentoInvalidoException("O arquivo está vazio.");

        if (arquivo.Length > MaxFileBytes)
        {
            throw new DocumentoInvalidoException(
                "O arquivo excede o limite de 25 MB.",
                StatusCodes.Status413RequestEntityTooLarge);
        }

        var extensao = Path.GetExtension(arquivo.FileName);
        if (!AllowedTypes.ContainsKey(extensao))
            throw new DocumentoInvalidoException("Formato não permitido. Envie DOCX, PDF, TXT, JPG ou PNG.");

        await ValidarAssinaturaAsync(arquivo, extensao, cancellationToken);
        return extensao;
    }

    private async Task<int> ObterProximaVersaoAsync(string grupoId, CancellationToken cancellationToken)
    {
        var versoes = await _context.Documentos
            .Where(item => item.GrupoId == grupoId || (item.GrupoId == null && item.Id == grupoId))
            .Select(item => item.Versao)
            .ToListAsync(cancellationToken);

        return versoes.Max() + 1;
    }

    public async Task<DocumentoResponseDto> CriarRascunhoAsync(
        string nomeArquivo,
        string conteudo,
        string? usuarioId,
        string? usuario,
        CancellationToken cancellationToken)
    {
        var bytes = CodificarTexto(conteudo);
        GarantirLimiteTexto(bytes);

        var id = Guid.NewGuid().ToString("N");
        var documento = new Documento
        {
            Id = id,
            GrupoId = id,
            Versao = 1,
            NomeArquivo = NormalizarNomeTexto(nomeArquivo),
            NomeArmazenado = $"{id}.txt",
            TipoConteudo = "text/plain",
            UsuarioId = usuarioId,
            Usuario = NomeUsuarioOuSistema(usuario),
            CriadoEmUtc = DateTime.UtcNow
        };

        return await PersistirAsync(
            documento,
            (output, token) => output.WriteAsync(bytes.AsMemory(), token).AsTask(),
            cancellationToken);
    }

    public async Task<DocumentoArquivo?> AbrirDownloadAsync(string id, CancellationToken cancellationToken)
    {
        var documento = await _context.Documentos
            .FirstOrDefaultAsync(item => item.Id == id, cancellationToken);

        if (documento is null)
            return null;

        var caminho = CaminhoArmazenado(documento);
        if (!System.IO.File.Exists(caminho))
            return null;

        var stream = new FileStream(
            caminho,
            FileMode.Open,
            FileAccess.Read,
            FileShare.Read,
            bufferSize: 81920,
            options: FileOptions.Asynchronous | FileOptions.SequentialScan);

        return new DocumentoArquivo(ToResponse(documento), stream);
    }

    private async Task ValidarAssinaturaAsync(
        IFormFile arquivo,
        string extensao,
        CancellationToken cancellationToken)
    {
        if (extensao.Equals(".txt", StringComparison.OrdinalIgnoreCase))
        {
            await using var texto = arquivo.OpenReadStream();
            using var reader = new StreamReader(texto, new UTF8Encoding(false, true), detectEncodingFromByteOrderMarks: true);
            var buffer = new char[4096];
            try
            {
                while (await reader.ReadAsync(buffer.AsMemory(), cancellationToken) > 0)
                {
                }
            }
            catch (DecoderFallbackException)
            {
                throw new DocumentoInvalidoException("O arquivo TXT precisa usar uma codificação de texto compatível.");
            }
            return;
        }

        var header = new byte[8];
        await using var input = arquivo.OpenReadStream();
        var bytesLidos = await input.ReadAsync(header.AsMemory(), cancellationToken);

        var valido = extensao.ToLowerInvariant() switch
        {
            ".pdf" => bytesLidos >= 5 && header.AsSpan(0, 5).SequenceEqual("%PDF-"u8),
            ".docx" => bytesLidos >= 4 && header.AsSpan(0, 4).SequenceEqual(new byte[] { 0x50, 0x4B, 0x03, 0x04 }),
            ".jpg" or ".jpeg" => bytesLidos >= 3 && header[0] == 0xFF && header[1] == 0xD8 && header[2] == 0xFF,
            ".png" => bytesLidos >= 8 && header.AsSpan().SequenceEqual(new byte[] { 0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A }),
            _ => false
        };

        if (!valido)
            throw new DocumentoInvalidoException("O conteúdo do arquivo não corresponde ao formato informado.");
    }

    private async Task<DocumentoResponseDto> PersistirAsync(
        Documento documento,
        Func<Stream, CancellationToken, Task> escrever,
        CancellationToken cancellationToken)
    {
        var temporaryPath = Path.Combine(_storageRoot, $"{documento.Id}.upload");
        var destinationPath = Path.Combine(_storageRoot, documento.NomeArmazenado);
        Directory.CreateDirectory(_storageRoot);

        var persistido = false;
        try
        {
            await using (var output = new FileStream(
                temporaryPath,
                FileMode.CreateNew,
                FileAccess.Write,
                FileShare.None,
                bufferSize: 81920,
                options: FileOptions.Asynchronous | FileOptions.SequentialScan))
            {
                await escrever(output, cancellationToken);
                await output.FlushAsync(cancellationToken);
                documento.TamanhoBytes = output.Length;
            }

            if (documento.TamanhoBytes > MaxFileBytes)
                throw new DocumentoInvalidoException("O arquivo excede o limite de 25 MB.", StatusCodes.Status413RequestEntityTooLarge);

            System.IO.File.Move(temporaryPath, destinationPath);
            _context.Documentos.Add(documento);
            await _context.SaveChangesAsync(cancellationToken);
            persistido = true;

            return ToResponse(documento);
        }
        finally
        {
            ApagarArquivoSeExistir(temporaryPath);
            if (!persistido)
                ApagarArquivoSeExistir(destinationPath);
        }
    }

    private static byte[] CodificarTexto(string conteudo)
    {
        try
        {
            return new UTF8Encoding(false, true).GetBytes(conteudo);
        }
        catch (EncoderFallbackException)
        {
            throw new DocumentoInvalidoException("O texto contém caracteres inválidos.");
        }
    }

    private static void GarantirLimiteTexto(byte[] bytes)
    {
        if (bytes.LongLength > MaxFileBytes)
            throw new DocumentoInvalidoException("O texto excede o limite de 25 MB.", StatusCodes.Status413RequestEntityTooLarge);
    }

    private static void GarantirTexto(Documento documento)
    {
        if (!Path.GetExtension(documento.NomeArquivo).Equals(".txt", StringComparison.OrdinalIgnoreCase))
            throw new DocumentoInvalidoException("O editor básico permite editar somente arquivos TXT.", StatusCodes.Status415UnsupportedMediaType);
    }

    private static string NormalizarNomeTexto(string nome)
    {
        var nomeSeguro = SanitizarNomeArquivo(nome);
        var baseNome = Path.GetFileNameWithoutExtension(nomeSeguro);
        if (string.IsNullOrWhiteSpace(baseNome))
            throw new DocumentoInvalidoException("Informe um nome válido para o rascunho.");

        return $"{baseNome}.txt";
    }

    private static string NomeUsuarioOuSistema(string? usuario) =>
        string.IsNullOrWhiteSpace(usuario) ? "Sistema" : usuario;

    private string CaminhoArmazenado(Documento documento) =>
        Path.Combine(_storageRoot, Path.GetFileName(documento.NomeArmazenado));

    private void ApagarArquivoSeExistir(string caminho)
    {
        try
        {
            System.IO.File.Delete(caminho);
        }
        catch (IOException exception)
        {
            _logger.LogError(exception, "Não foi possível limpar o arquivo temporário {Path}.", caminho);
        }
        catch (UnauthorizedAccessException exception)
        {
            _logger.LogError(exception, "Sem permissão para limpar o arquivo temporário {Path}.", caminho);
        }
    }

    private static string SanitizarNomeArquivo(string nome)
    {
        var nomeSeguro = Path.GetFileName(nome.Replace('\\', '/'));
        nomeSeguro = new string(nomeSeguro.Where(caractere => !char.IsControl(caractere)).ToArray()).Trim();

        if (string.IsNullOrWhiteSpace(nomeSeguro))
            throw new DocumentoInvalidoException("O nome do arquivo é inválido.");

        return nomeSeguro.Length <= 255 ? nomeSeguro : nomeSeguro[..255];
    }

    private static DocumentoResponseDto ToResponse(Documento documento) => new()
    {
        Id = documento.Id,
        NomeArquivo = documento.NomeArquivo,
        GrupoId = documento.GrupoId ?? documento.Id,
        Versao = documento.Versao,
        TipoConteudo = documento.TipoConteudo,
        TamanhoBytes = documento.TamanhoBytes,
        UsuarioId = documento.UsuarioId,
        Usuario = documento.Usuario,
        CriadoEmUtc = documento.CriadoEmUtc
    };
}

public sealed record DocumentoArquivo(DocumentoResponseDto Dados, Stream Conteudo);

public sealed class DocumentoInvalidoException : Exception
{
    public DocumentoInvalidoException(string message, int statusCode = StatusCodes.Status400BadRequest)
        : base(message)
    {
        StatusCode = statusCode;
    }

    public int StatusCode { get; }
}
