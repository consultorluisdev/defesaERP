using System.Net;
using System.Net.Http.Headers;
using System.Net.Http.Json;
using System.Text;
using DefesaCivil.Api.DTOs.Documento;
using DefesaCivil.Api.Tests.Infrastructure;

namespace DefesaCivil.Api.Tests;

public class DocumentosUploadTests : IClassFixture<SolicitacoesApiFactory>
{
    private readonly HttpClient _client;

    public DocumentosUploadTests(SolicitacoesApiFactory factory)
    {
        _client = factory.CreateClient();
    }

    [Theory]
    [InlineData("relatorio.docx")]
    [InlineData("relatorio.pdf")]
    [InlineData("relatorio.txt")]
    [InlineData("foto.jpg")]
    [InlineData("foto.jpeg")]
    [InlineData("foto.png")]
    public async Task Upload_AceitaFormatosPermitidos(string nomeArquivo)
    {
        using var content = CriarUpload(nomeArquivo, ConteudoValido(nomeArquivo));

        var response = await _client.PostAsync("/api/Documentos", content);

        Assert.Equal(HttpStatusCode.Created, response.StatusCode);
        var documento = await response.Content.ReadFromJsonAsync<DocumentoResponseDto>();
        Assert.NotNull(documento);
        Assert.Equal(nomeArquivo, documento!.NomeArquivo);
        Assert.Equal("test@defesa.sc", documento.Usuario);
    }

    [Fact]
    public async Task Upload_PermiteListarEBaixarDocumentoArmazenado()
    {
        var conteudo = Encoding.ASCII.GetBytes("%PDF-1.7\nconteudo de teste");
        using var upload = CriarUpload("relatorio.pdf", conteudo);
        var uploadResponse = await _client.PostAsync("/api/Documentos", upload);
        uploadResponse.EnsureSuccessStatusCode();
        var documento = await uploadResponse.Content.ReadFromJsonAsync<DocumentoResponseDto>();

        var listResponse = await _client.GetAsync("/api/Documentos");
        var documentos = await listResponse.Content.ReadFromJsonAsync<List<DocumentoResponseDto>>();
        Assert.Contains(documentos!, item => item.Id == documento!.Id);

        var downloadResponse = await _client.GetAsync($"/api/Documentos/{documento!.Id}/download");
        Assert.Equal(HttpStatusCode.OK, downloadResponse.StatusCode);
        Assert.Equal("application/pdf", downloadResponse.Content.Headers.ContentType!.MediaType);
        Assert.Equal(conteudo, await downloadResponse.Content.ReadAsByteArrayAsync());
    }

    [Fact]
    public async Task Upload_RejeitaConteudoQueNaoCorrespondeAoFormato()
    {
        using var content = CriarUpload("relatorio.pdf", Encoding.UTF8.GetBytes("nao e um pdf"));

        var response = await _client.PostAsync("/api/Documentos", content);

        Assert.Equal(HttpStatusCode.BadRequest, response.StatusCode);
    }

    [Fact]
    public async Task Upload_RejeitaExtensaoNaoPermitida()
    {
        using var content = CriarUpload("script.exe", Encoding.UTF8.GetBytes("arquivo"));

        var response = await _client.PostAsync("/api/Documentos", content);

        Assert.Equal(HttpStatusCode.BadRequest, response.StatusCode);
    }

    [Fact]
    public async Task Texto_PermiteEditarCriandoNovaVersaoSemAlterarOriginal()
    {
        var originalContent = Encoding.UTF8.GetBytes("Versão original");
        using var upload = CriarUpload("relato.txt", originalContent);
        var uploadResponse = await _client.PostAsync("/api/Documentos", upload);
        uploadResponse.EnsureSuccessStatusCode();
        var original = await uploadResponse.Content.ReadFromJsonAsync<DocumentoResponseDto>();

        var textResponse = await _client.GetAsync($"/api/Documentos/{original!.Id}/texto");
        var texto = await textResponse.Content.ReadFromJsonAsync<DocumentoTextoResponseDto>();
        Assert.Equal("Versão original", texto!.Conteudo);

        var versionResponse = await _client.PostAsJsonAsync(
            $"/api/Documentos/{original.Id}/versoes",
            new { conteudo = "Versão revisada" });
        Assert.Equal(HttpStatusCode.Created, versionResponse.StatusCode);
        var version = await versionResponse.Content.ReadFromJsonAsync<DocumentoResponseDto>();

        Assert.Equal(original.GrupoId, version!.GrupoId);
        Assert.Equal(2, version.Versao);

        var originalAfterEdit = await _client.GetAsync($"/api/Documentos/{original.Id}/texto");
        var unchangedText = await originalAfterEdit.Content.ReadFromJsonAsync<DocumentoTextoResponseDto>();
        var newVersionText = await _client.GetAsync($"/api/Documentos/{version.Id}/texto");
        var revisedText = await newVersionText.Content.ReadFromJsonAsync<DocumentoTextoResponseDto>();

        Assert.Equal("Versão original", unchangedText!.Conteudo);
        Assert.Equal("Versão revisada", revisedText!.Conteudo);
    }

    [Fact]
    public async Task Arquivo_PermiteEnviarNovaVersaoDocxSemAlterarOriginal()
    {
        var originalContent = new byte[] { 0x50, 0x4B, 0x03, 0x04, 0x01 };
        var revisedContent = new byte[] { 0x50, 0x4B, 0x03, 0x04, 0x02 };
        using var upload = CriarUpload("relatorio.docx", originalContent);
        var uploadResponse = await _client.PostAsync("/api/Documentos", upload);
        uploadResponse.EnsureSuccessStatusCode();
        var original = await uploadResponse.Content.ReadFromJsonAsync<DocumentoResponseDto>();

        using var revisedUpload = CriarUpload("relatorio.docx", revisedContent);
        var versionResponse = await _client.PostAsync(
            $"/api/Documentos/{original!.Id}/versoes/arquivo",
            revisedUpload);

        Assert.Equal(HttpStatusCode.Created, versionResponse.StatusCode);
        var version = await versionResponse.Content.ReadFromJsonAsync<DocumentoResponseDto>();
        Assert.Equal(original.GrupoId, version!.GrupoId);
        Assert.Equal(2, version.Versao);

        var originalDownload = await _client.GetAsync($"/api/Documentos/{original.Id}/download");
        var versionDownload = await _client.GetAsync($"/api/Documentos/{version.Id}/download");
        Assert.Equal(originalContent, await originalDownload.Content.ReadAsByteArrayAsync());
        Assert.Equal(revisedContent, await versionDownload.Content.ReadAsByteArrayAsync());
    }

    [Fact]
    public async Task Arquivo_RejeitaNovaVersaoComFormatoDiferente()
    {
        using var upload = CriarUpload("relatorio.docx", ConteudoValido("relatorio.docx"));
        var uploadResponse = await _client.PostAsync("/api/Documentos", upload);
        uploadResponse.EnsureSuccessStatusCode();
        var original = await uploadResponse.Content.ReadFromJsonAsync<DocumentoResponseDto>();

        using var revisedUpload = CriarUpload("relatorio.pdf", ConteudoValido("relatorio.pdf"));
        var response = await _client.PostAsync(
            $"/api/Documentos/{original!.Id}/versoes/arquivo",
            revisedUpload);

        Assert.Equal(HttpStatusCode.BadRequest, response.StatusCode);
    }

    [Fact]
    public async Task Rascunho_CriaTxtEditavelComNomePadronizado()
    {
        var response = await _client.PostAsJsonAsync(
            "/api/Documentos/rascunhos",
            new { nomeArquivo = "Relatório de atendimento", conteudo = "Resumo do atendimento" });

        Assert.Equal(HttpStatusCode.Created, response.StatusCode);
        var documento = await response.Content.ReadFromJsonAsync<DocumentoResponseDto>();
        Assert.Equal("Relatório de atendimento.txt", documento!.NomeArquivo);
        Assert.Equal(1, documento.Versao);

        var textoResponse = await _client.GetAsync($"/api/Documentos/{documento.Id}/texto");
        var texto = await textoResponse.Content.ReadFromJsonAsync<DocumentoTextoResponseDto>();
        Assert.Equal("Resumo do atendimento", texto!.Conteudo);
    }

    private static MultipartFormDataContent CriarUpload(string nomeArquivo, byte[] bytes)
    {
        var form = new MultipartFormDataContent();
        var file = new ByteArrayContent(bytes);
        file.Headers.ContentType = new MediaTypeHeaderValue("application/octet-stream");
        form.Add(file, "arquivo", nomeArquivo);
        return form;
    }

    private static byte[] ConteudoValido(string nomeArquivo) =>
        Path.GetExtension(nomeArquivo).ToLowerInvariant() switch
        {
            ".docx" => new byte[] { 0x50, 0x4B, 0x03, 0x04, 0x00 },
            ".pdf" => Encoding.ASCII.GetBytes("%PDF-1.7\n"),
            ".txt" => Encoding.UTF8.GetBytes("Relato de ocorrência"),
            ".jpg" or ".jpeg" => new byte[] { 0xFF, 0xD8, 0xFF, 0xE0 },
            ".png" => new byte[] { 0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A },
            _ => throw new ArgumentOutOfRangeException(nameof(nomeArquivo))
        };
}
