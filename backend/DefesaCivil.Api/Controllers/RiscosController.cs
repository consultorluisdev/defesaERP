using DefesaCivil.Api.DTOs.Riscos;
using DefesaCivil.Api.Services;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Authorization;

namespace DefesaCivil.Api.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    [Authorize]
    public class RiscosController : ControllerBase
    {
        private readonly RiscoService _service;

        public RiscosController(RiscoService service)
        {
            _service = service;
        }
        [HttpGet]
        public async Task<ActionResult<List<RiscoResponseDto>>> GetAll()
        {
            var riscos = await _service.GetAll();
            return Ok(riscos);
        }
        [HttpGet("{id}")]
            public async Task<ActionResult<RiscoResponseDto>> GetById(int id)
        {
            var risco = await _service.GetById(id);
            if (risco == null) return NotFound();
            return Ok(risco);
        }
        [HttpPost]
        public async Task<ActionResult<RiscoResponseDto>> Create(CreateRiscoDto dto)
        {
            var risco = await _service.Create(dto);
            return CreatedAtAction(nameof(GetById), new { id = risco.Id }, risco);
        }
        [HttpPut("{id}")]
        public async Task<ActionResult<RiscoResponseDto>> Update(int id, UpdateRiscoDto dto)
        {
            var risco = await _service.Update(id, dto);
            if (risco == null) return NotFound();
            return Ok(risco);
        }
        [HttpDelete("{id}")]
        public async Task<ActionResult> Delete(int id)
        {
            var result = await _service.Delete(id);
            if (!result) return NotFound();
            return NoContent();
        }
        [HttpGet("nivel/{nivel}")]
        public async Task<ActionResult<List<RiscoResponseDto>>> GetByNivel(string nivel)
        {
            var riscos = await _service.GetByNivel(nivel);
            return Ok(riscos);
        }
        [HttpGet("dashboard/ativos")]
        public async Task<ActionResult<List<RiscoResponseDto>>> GetAtivos()
        {
            var riscos = await _service.GetAtivos();
            return Ok(riscos);
        }
    }
}
