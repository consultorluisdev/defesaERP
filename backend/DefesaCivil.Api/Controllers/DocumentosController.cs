using System.Security.Claims;
using DefesaCivil.Api.DTOs.Documento;
using DefesaCivil.Api.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace DefesaCivil.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public sealed class DocumentosController : ControllerBase
{
    private const long MultipartRequestLimit = DocumentoService.MaxFileBytes + 1024 * 1024;
    private readonly DocumentoService _service;

    public DocumentosController(DocumentoService service)
    {
        _service = service;
    }

    [HttpGet]
    public async Task<ActionResult<List<DocumentoResponseDto>>> GetAll(CancellationToken cancellationToken)
    {
        return Ok(await _service.ListarAsync(cancellationToken));
    }

    [HttpPost]
    [Consumes("multipart/form-data")]
    [RequestSizeLimit(MultipartRequestLimit)]
    [RequestFormLimits(MultipartBodyLengthLimit = MultipartRequestLimit)]
    public async Task<ActionResult<DocumentoResponseDto>> Upload(
        [FromForm] IFormFile arquivo,
        CancellationToken cancellationToken)
    {
        try
        {
            var documento = await _service.EnviarAsync(
                arquivo,
                User.FindFirstValue(ClaimTypes.NameIdentifier),
                User.FindFirstValue(ClaimTypes.Email),
                cancellationToken);

            return CreatedAtAction(nameof(Download), new { id = documento.Id }, documento);
        }
        catch (DocumentoInvalidoException exception)
        {
            return StatusCode(exception.StatusCode, new { error = exception.Message });
        }
    }

    [HttpGet("{id}/texto")]
    public async Task<ActionResult<DocumentoTextoResponseDto>> GetTexto(
        string id,
        CancellationToken cancellationToken)
    {
        try
        {
            var texto = await _service.LerTextoAsync(id, cancellationToken);
            return texto is null ? NotFound() : Ok(texto);
        }
        catch (DocumentoInvalidoException exception)
        {
            return StatusCode(exception.StatusCode, new { error = exception.Message });
        }
    }

    [HttpPost("{id}/versoes")]
    [RequestSizeLimit(MultipartRequestLimit)]
    public async Task<ActionResult<DocumentoResponseDto>> CriarVersaoTexto(
        string id,
        [FromBody] DocumentoTextoRequestDto dto,
        CancellationToken cancellationToken)
    {
        try
        {
            var documento = await _service.CriarVersaoTextoAsync(
                id,
                dto.Conteudo,
                User.FindFirstValue(ClaimTypes.NameIdentifier),
                User.FindFirstValue(ClaimTypes.Email),
                cancellationToken);

            if (documento is null)
                return NotFound();

            return CreatedAtAction(nameof(Download), new { id = documento.Id }, documento);
        }
        catch (DocumentoInvalidoException exception)
        {
            return StatusCode(exception.StatusCode, new { error = exception.Message });
        }
    }

    [HttpPost("{id}/versoes/arquivo")]
    [Consumes("multipart/form-data")]
    [RequestSizeLimit(MultipartRequestLimit)]
    [RequestFormLimits(MultipartBodyLengthLimit = MultipartRequestLimit)]
    public async Task<ActionResult<DocumentoResponseDto>> CriarVersaoArquivo(
        string id,
        [FromForm] IFormFile arquivo,
        CancellationToken cancellationToken)
    {
        try
        {
            var documento = await _service.CriarVersaoArquivoAsync(
                id,
                arquivo,
                User.FindFirstValue(ClaimTypes.NameIdentifier),
                User.FindFirstValue(ClaimTypes.Email),
                cancellationToken);

            if (documento is null)
                return NotFound();

            return CreatedAtAction(nameof(Download), new { id = documento.Id }, documento);
        }
        catch (DocumentoInvalidoException exception)
        {
            return StatusCode(exception.StatusCode, new { error = exception.Message });
        }
    }

    [HttpPost("rascunhos")]
    [RequestSizeLimit(MultipartRequestLimit)]
    public async Task<ActionResult<DocumentoResponseDto>> CriarRascunho(
        [FromBody] DocumentoTextoRequestDto dto,
        CancellationToken cancellationToken)
    {
        try
        {
            var documento = await _service.CriarRascunhoAsync(
                dto.NomeArquivo ?? string.Empty,
                dto.Conteudo,
                User.FindFirstValue(ClaimTypes.NameIdentifier),
                User.FindFirstValue(ClaimTypes.Email),
                cancellationToken);

            return CreatedAtAction(nameof(Download), new { id = documento.Id }, documento);
        }
        catch (DocumentoInvalidoException exception)
        {
            return StatusCode(exception.StatusCode, new { error = exception.Message });
        }
    }

    [HttpGet("{id}/download")]
    public async Task<IActionResult> Download(string id, CancellationToken cancellationToken)
    {
        var arquivo = await _service.AbrirDownloadAsync(id, cancellationToken);
        if (arquivo is null)
            return NotFound();

        Response.Headers["X-Content-Type-Options"] = "nosniff";
        return File(arquivo.Conteudo, arquivo.Dados.TipoConteudo, arquivo.Dados.NomeArquivo);
    }
}
