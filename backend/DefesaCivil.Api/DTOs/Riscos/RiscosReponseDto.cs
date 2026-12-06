using System;

namespace DefesaCivil.Api.DTOs.Riscos
{
    public class RiscoResponseDto
    {
        public int Id { get; set; }
        public string Titulo { get; set; } = string.Empty;
        public string Tipo { get; set; } = string.Empty;
        public string Nivel { get; set; } = string.Empty;
        public string Status { get; set; } = string.Empty;
        public string Cidade { get; set; } = string.Empty;
        public string Bairro { get; set; } = string.Empty;
        public string Endereco { get; set; } = string.Empty;
        public string? Latitude { get; set; }
        public string? Longitude { get; set; }
        public string? Descricao { get; set; }
        public string? Responsavel { get; set; }
        public string? Observacoes { get; set; }
        public DateTime DataIdentificacao { get; set; }
        public DateTime CreatedAt { get; set; }
        public DateTime? UpdatedAt { get; set; }
    }
}
