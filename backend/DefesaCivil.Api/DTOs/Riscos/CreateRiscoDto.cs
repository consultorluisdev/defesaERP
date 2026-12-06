using System;
using System.ComponentModel.DataAnnotations;

namespace DefesaCivil.Api.DTOs.Riscos
{
    public class CreateRiscoDto
    {
        [Required]
        [StringLength(100)]
        public string Titulo { get; set; } = string.Empty;

        [Required]
        [StringLength(50)]
        public string Tipo { get; set; } = string.Empty;

        [StringLength(20)]
        public string Nivel { get; set; } = "Baixo";

        [Required]
        [StringLength(100)]
        public string Cidade { get; set; } = string.Empty;

        [StringLength(50)]
        public string Bairro { get; set; } = string.Empty;

        [StringLength(200)]
        public string Endereco { get; set; } = string.Empty;

        [StringLength(20)]
        public string? Latitude { get; set; }

        [StringLength(20)]
        public string? Longitude { get; set; }

        [StringLength(500)]
        public string? Descricao { get; set; }

        [StringLength(100)]
        public string? Responsavel { get; set; }

        [StringLength(500)]
        public string? Observacoes { get; set; }

        [Required]
        public DateTime DataIdentificacao { get; set; }
    }
}
