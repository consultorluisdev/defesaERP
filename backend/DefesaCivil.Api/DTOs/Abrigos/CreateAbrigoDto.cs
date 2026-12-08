using System.ComponentModel.DataAnnotations;

namespace DefesaCivil.Api.DTOs.Abrigos
{
    public class CreateAbrigoDto : IValidatableObject
    {
        [Required]
        [StringLength(100)]
        public string Nome { get; set; } = string.Empty;

        public bool Disponivel { get; set; } = true;

        [Range(1, 10000)]
        public int Capacidade { get; set; }

        [Range(-90, 90)]
        public double? Latitude { get; set; }

        [Range(-180, 180)]
        public double? Longitude { get; set; }

        public IEnumerable<ValidationResult> Validate(ValidationContext validationContext)
        {
            if (Latitude.HasValue != Longitude.HasValue)
                yield return new ValidationResult(
                    "Informe latitude e longitude juntas.",
                    new[] { nameof(Latitude), nameof(Longitude) });
        }
    }
}
