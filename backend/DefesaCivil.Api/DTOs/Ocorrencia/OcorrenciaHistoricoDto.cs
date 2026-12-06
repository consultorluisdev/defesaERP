namespace DefesaCivil.Api.DTOs.Ocorrencia;

public class OcorrenciaHistoricoDto
{
    public int Id { get; set; }
    public int OcorrenciaId { get; set; }
    public string NumeroProtocolo { get; set; } = string.Empty;
    public string Acao { get; set; } = string.Empty;
    public string? UsuarioId { get; set; }
    public string Usuario { get; set; } = string.Empty;
    public DateTime DataHoraUtc { get; set; }
    public Dictionary<string, OcorrenciaCampoHistoricoDto> Alteracoes { get; set; } = new();
}

public class OcorrenciaCampoHistoricoDto
{
    public string? Antes { get; set; }
    public string? Depois { get; set; }
}
