using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace DefesaCivil.Api.Entities;

[Table("documentos")]
public class Documento
{
    [Key]
    [Column("id")]
    [StringLength(32)]
    public string Id { get; set; } = string.Empty;

    [Column("nome_arquivo")]
    [StringLength(255)]
    public string NomeArquivo { get; set; } = string.Empty;

    [Column("nome_armazenado")]
    [StringLength(50)]
    public string NomeArmazenado { get; set; } = string.Empty;

    [Column("grupo_id")]
    [StringLength(32)]
    public string? GrupoId { get; set; }

    [Column("versao")]
    public int Versao { get; set; } = 1;

    [Column("tipo_conteudo")]
    [StringLength(100)]
    public string TipoConteudo { get; set; } = string.Empty;

    [Column("tamanho_bytes")]
    public long TamanhoBytes { get; set; }

    [Column("usuario_id")]
    [StringLength(100)]
    public string? UsuarioId { get; set; }

    [Column("usuario")]
    [StringLength(200)]
    public string Usuario { get; set; } = string.Empty;

    [Column("criado_em_utc")]
    public DateTime CriadoEmUtc { get; set; }
}
