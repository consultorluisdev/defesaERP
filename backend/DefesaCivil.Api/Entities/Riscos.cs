using System;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace DefesaCivil.Api.Entities
{
    [Table("riscos")]
    public class Risco
    {
        [Key]
        [Column("id")]
        public int Id { get; set; }

        [Column("titulo")]
        [StringLength(100)]
        public string Titulo { get; set; } = string.Empty;

        [Column("tipo")]
        [StringLength(50)]
        public string Tipo { get; set; } = string.Empty;

        [Column("nivel")]
        [StringLength(20)]
        public string Nivel { get; set; } = RiscoNivel.Baixo;

        [Column("status")]
        [StringLength(30)]
        public string Status { get; set; } = RiscoStatus.Ativo;

        [Column("cidade")]
        [StringLength(100)]
        public string Cidade { get; set; } = string.Empty;

        [Column("bairro")]
        [StringLength(50)]
        public string Bairro { get; set; } = string.Empty;

        [Column("endereco")]
        [StringLength(200)]
        public string Endereco { get; set; } = string.Empty;

        [Column("latitude")]
        [StringLength(20)]
        public string? Latitude { get; set; }

        [Column("longitude")]
        [StringLength(20)]
        public string? Longitude { get; set; }

        [Column("descricao")]
        [StringLength(500)]
        public string? Descricao { get; set; }

        [Column("responsavel")]
        [StringLength(100)]
        public string? Responsavel { get; set; }

        [Column("observacoes")]
        [StringLength(500)]
        public string? Observacoes { get; set; }

        [Column("data_identificacao")]
        public DateTime DataIdentificacao { get; set; }

        [Column("created_at")]
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

        [Column("updated_at")]
        public DateTime? UpdatedAt { get; set; }
    }

    public static class RiscoNivel
    {
        public const string Baixo = "Baixo";
        public const string Moderado = "Moderado";
        public const string Alto = "Alto";
        public const string Critico = "Crítico";
    }

    public static class RiscoStatus
    {
        public const string Ativo = "Ativo";
        public const string Monitorado = "Monitorado";
        public const string Resolvido = "Resolvido";
    }

    public static class RiscoTipo
    {
        public const string Deslizamento = "Deslizamento";
        public const string Alagamento = "Alagamento";
        public const string Enchente = "Enchente";
        public const string Erosao = "Erosão";
        public const string Incendio = "Incêndio";
        public const string Estrutural = "Estrutural";
        public const string Outros = "Outros";
    }
}
