using System;
using System.ComponentModel.DataAnnotations;

namespace DefesaCivil.Api.DTOs.Riscos
{
    public class UpdateRiscoDto
    {
        [StringLength(100)]
        public string? Titulo { get; set; }

        [StringLength(50)]
        public string? Tipo { get; set; }

        [StringLength(20)]
        public string? Nivel { get; set; }

        [StringLength(30)]
        public string? Status { get; set; }

        [StringLength(100)]
        public string? Cidade { get; set; }

        [StringLength(50)]
        public string? Bairro { get; set; }

        [StringLength(200)]
        public string? Endereco { get; set; }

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

        public DateTime? DataIdentificacao { get; set; }
    }
}
