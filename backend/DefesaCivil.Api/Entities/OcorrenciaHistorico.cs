using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace DefesaCivil.Api.Entities;

[Table("ocorrencias_historico")]
public class OcorrenciaHistorico
{
    [Key]
    [Column("id")]
    public int Id { get; set; }

    [Column("ocorrencia_id")]
    public int OcorrenciaId { get; set; }

    [Column("numero_protocolo")]
    [StringLength(20)]
    public string NumeroProtocolo { get; set; } = string.Empty;

    [Column("acao")]
    [StringLength(20)]
    public string Acao { get; set; } = string.Empty;

    [Column("usuario_id")]
    [StringLength(100)]
    public string? UsuarioId { get; set; }

    [Column("usuario")]
    [StringLength(200)]
    public string Usuario { get; set; } = string.Empty;

    [Column("data_hora_utc")]
    public DateTime DataHoraUtc { get; set; }

    [Column("alteracoes_json")]
    public string AlteracoesJson { get; set; } = "{}";
}
