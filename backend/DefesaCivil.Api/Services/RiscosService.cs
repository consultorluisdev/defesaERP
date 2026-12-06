using DefesaCivil.Api.Common;
using DefesaCivil.Api.Data;
using DefesaCivil.Api.DTOs.Riscos;
using DefesaCivil.Api.Entities;
using Microsoft.EntityFrameworkCore;

namespace DefesaCivil.Api.Services
{
    public class RiscoService
    {
        private readonly AppDbContext _context;

        public RiscoService(AppDbContext context)
        {
            _context = context;
        }

        public async Task<List<RiscoResponseDto>> GetAll()
        {
            var riscos = await _context.Riscos
                .OrderByDescending(r => r.DataIdentificacao)
                .ToListAsync();

            return riscos.Select(ToResponseDto).ToList();
        }

        public async Task<RiscoResponseDto?> GetById(int id)
        {
            var risco = await _context.Riscos.FirstOrDefaultAsync(r => r.Id == id);
            return risco == null ? null : ToResponseDto(risco);
        }

        public async Task<RiscoResponseDto> Create(CreateRiscoDto dto)
        {
            var risco = new Risco
            {
                Titulo = dto.Titulo,
                Tipo = dto.Tipo,
                Nivel = dto.Nivel,
                Status = RiscoStatus.Ativo,
                Cidade = dto.Cidade,
                Bairro = dto.Bairro,
                Endereco = dto.Endereco,
                Latitude = dto.Latitude,
                Longitude = dto.Longitude,
                Descricao = dto.Descricao,
                Responsavel = dto.Responsavel,
                Observacoes = dto.Observacoes,
                DataIdentificacao = DateTimeUtc.Normalize(dto.DataIdentificacao),
                CreatedAt = DateTime.UtcNow
            };

            _context.Riscos.Add(risco);
            await _context.SaveChangesAsync();

            return ToResponseDto(risco);
        }

        public async Task<RiscoResponseDto?> Update(int id, UpdateRiscoDto dto)
        {
            var risco = await _context.Riscos.FirstOrDefaultAsync(r => r.Id == id);
            if (risco == null) return null;

            risco.Titulo = dto.Titulo ?? risco.Titulo;
            risco.Tipo = dto.Tipo ?? risco.Tipo;
            risco.Nivel = dto.Nivel ?? risco.Nivel;
            risco.Status = dto.Status ?? risco.Status;
            risco.Cidade = dto.Cidade ?? risco.Cidade;
            risco.Bairro = dto.Bairro ?? risco.Bairro;
            risco.Endereco = dto.Endereco ?? risco.Endereco;
            risco.Latitude = dto.Latitude ?? risco.Latitude;
            risco.Longitude = dto.Longitude ?? risco.Longitude;
            risco.Descricao = dto.Descricao ?? risco.Descricao;
            risco.Responsavel = dto.Responsavel ?? risco.Responsavel;
            risco.Observacoes = dto.Observacoes ?? risco.Observacoes;

            if (dto.DataIdentificacao.HasValue)
                risco.DataIdentificacao = DateTimeUtc.Normalize(dto.DataIdentificacao.Value);

            risco.UpdatedAt = DateTime.UtcNow;

            await _context.SaveChangesAsync();
            return ToResponseDto(risco);
        }

        public async Task<bool> Delete(int id)
        {
            var risco = await _context.Riscos.FirstOrDefaultAsync(r => r.Id == id);
            if (risco == null) return false;

            _context.Riscos.Remove(risco);
            await _context.SaveChangesAsync();
            return true;
        }

        public async Task<List<RiscoResponseDto>> GetByNivel(string nivel)
        {
            var riscos = await _context.Riscos
                .Where(r => r.Nivel == nivel)
                .OrderByDescending(r => r.DataIdentificacao)
                .ToListAsync();

            return riscos.Select(ToResponseDto).ToList();
        }

        public async Task<List<RiscoResponseDto>> GetAtivos()
        {
            var riscos = await _context.Riscos
                .Where(r => r.Status == RiscoStatus.Ativo)
                .OrderBy(r =>
                    r.Nivel == RiscoNivel.Critico ? 0 :
                    r.Nivel == RiscoNivel.Alto ? 1 :
                    r.Nivel == RiscoNivel.Moderado ? 2 : 3)
                .ThenByDescending(r => r.DataIdentificacao)
                .ToListAsync();

            return riscos.Select(ToResponseDto).ToList();
        }

        private RiscoResponseDto ToResponseDto(Risco risco)
        {
            return new RiscoResponseDto
            {
                Id = risco.Id,
                Titulo = risco.Titulo,
                Tipo = risco.Tipo,
                Nivel = risco.Nivel,
                Status = risco.Status,
                Cidade = risco.Cidade,
                Bairro = risco.Bairro,
                Endereco = risco.Endereco,
                Latitude = risco.Latitude,
                Longitude = risco.Longitude,
                Descricao = risco.Descricao,
                Responsavel = risco.Responsavel,
                Observacoes = risco.Observacoes,
                DataIdentificacao = risco.DataIdentificacao,
                CreatedAt = risco.CreatedAt,
                UpdatedAt = risco.UpdatedAt
            };
        }
    }
}
