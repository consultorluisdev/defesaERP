using System.ComponentModel.DataAnnotations;

namespace DefesaCivil.Api.DTOs.Documento;

public class DocumentoResponseDto
{
    public string Id { get; set; } = string.Empty;
    public string NomeArquivo { get; set; } = string.Empty;
    public string GrupoId { get; set; } = string.Empty;
    public int Versao { get; set; }
    public string TipoConteudo { get; set; } = string.Empty;
    public long TamanhoBytes { get; set; }
    public string? UsuarioId { get; set; }
    public string Usuario { get; set; } = string.Empty;
    public DateTime CriadoEmUtc { get; set; }
}

public class DocumentoTextoRequestDto
{
    [StringLength(255)]
    public string? NomeArquivo { get; set; }

    [Required(AllowEmptyStrings = true)]
    [StringLength(25_000_000)]
    public string Conteudo { get; set; } = string.Empty;
}

public class DocumentoTextoResponseDto
{
    public string Id { get; set; } = string.Empty;
    public string GrupoId { get; set; } = string.Empty;
    public string NomeArquivo { get; set; } = string.Empty;
    public int Versao { get; set; }
    public string Conteudo { get; set; } = string.Empty;
}
