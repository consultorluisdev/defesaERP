using DefesaCivil.Api.Data;
using DefesaCivil.Api.DTOs.Ocorrencia;
using DefesaCivil.DTOs;
using DefesaCivil.Api.Entities;
using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text.Json;
using System.Threading.Tasks;
using DefesaCivil.Api.Common;

namespace DefesaERP.Services
{
    public class OcorrenciaService
    {
        private readonly AppDbContext _context;

        public OcorrenciaService(AppDbContext context)
        {
            _context = context;
        }

        public async Task<List<OcorrenciaResponseDto>> GetAll()
        {
            var ocorrencias = await _context.Ocorrencias
                .OrderByDescending(o => o.CreateAt)
                .ToListAsync();


            return ocorrencias.Select(ToResponseDto).ToList();
        }

        public async Task<OcorrenciaResponseDto?> GetById(int id)
        {
            var ocorrencia = await _context.Ocorrencias
                .FirstOrDefaultAsync(o => o.Id == id);

            if (ocorrencia == null)
                return null;
            return ToResponseDto(ocorrencia);
        }
        public async Task<OcorrenciaResponseDto> Create(
            CreateOcorrenciaDto dto,
            string? usuarioId = null,
            string? usuario = null)
        {
            var now = DateTime.UtcNow;

            await using var tx = await _context.Database.BeginTransactionAsync();

            var ocorrencia = new Ocorrencias
            {
                NumeroProtocolo = "TMP-" + Guid.NewGuid().ToString("N")[..12],
                TipoOcorrencia = dto.TipoOcorrencia,
                Descricao = dto.Descricao,
                Cidade = dto.Cidade,
                Bairro = dto.Bairro,
                Endereco = dto.Endereco,
                Latitude = dto.Latitude ?? string.Empty,
                Longitude = dto.Longitude ?? string.Empty,
                Status = OcorrenciaStatus.Aberta,
                Prioridade = dto.Prioridade,
                Responsavel = dto.Responsavel ?? string.Empty,
                TelefoneSolicitante = dto.TelefoneSolicitante ?? string.Empty,
                NomeSolicitante = dto.NomeSolicitante ?? string.Empty,
                Observacoes = dto.Observacoes ?? string.Empty,
                DataHora = DateTimeUtc.Normalize(dto.DataHora),
                CreateAt = now,
                UpdateAt = now
            };

            _context.Ocorrencias.Add(ocorrencia);
            await _context.SaveChangesAsync();

            ocorrencia.NumeroProtocolo = $"OC-{now:yyyyMMdd}-{ocorrencia.Id:D4}";
            await _context.SaveChangesAsync();

            AddHistorico(ocorrencia, "Criada", new(), CapturarCampos(ocorrencia), usuarioId, usuario);
            await _context.SaveChangesAsync();

            await tx.CommitAsync();

            return ToResponseDto(ocorrencia);
        }
        public async Task<OcorrenciaResponseDto?> Update(
            int id,
            UpdateOcorrenciaDto dto,
            string? usuarioId = null,
            string? usuario = null)
        {
            var ocorrencia = await _context.Ocorrencias
            .FirstOrDefaultAsync(o => o.Id == id);

            if (ocorrencia == null)
                return null;

            var antes = CapturarCampos(ocorrencia);

            ocorrencia.TipoOcorrencia = dto.TipoOcorrencia ?? ocorrencia.TipoOcorrencia;
            ocorrencia.Descricao = dto.Descricao ?? ocorrencia.Descricao;
            ocorrencia.Cidade = dto.Cidade ?? ocorrencia.Cidade;
            ocorrencia.Bairro = dto.Bairro ?? ocorrencia.Bairro;
            ocorrencia.Endereco = dto.Endereco ?? ocorrencia.Endereco;
            ocorrencia.Latitude = dto.Latitude ?? ocorrencia.Latitude;
            ocorrencia.Longitude = dto.Longitude ?? ocorrencia.Longitude;
            ocorrencia.Status = dto.Status ?? ocorrencia.Status;
            ocorrencia.Prioridade = dto.Prioridade ?? ocorrencia.Prioridade;
            ocorrencia.Responsavel = dto.Responsavel ?? ocorrencia.Responsavel;
            ocorrencia.TelefoneSolicitante = dto.TelefoneSolicitante ?? ocorrencia.TelefoneSolicitante;

            ocorrencia.NomeSolicitante = dto.NomeSolicitante ?? ocorrencia.NomeSolicitante;
            ocorrencia.Observacoes = dto.Observacoes ?? ocorrencia.Observacoes;

            if (dto.DataHora.HasValue)
                ocorrencia.DataHora = DateTimeUtc.Normalize(dto.DataHora.Value);

            ocorrencia.UpdateAt = DateTime.UtcNow;

            var depois = CapturarCampos(ocorrencia);
            if (TemAlteracoes(antes, depois))
                AddHistorico(ocorrencia, "Atualizada", antes, depois, usuarioId, usuario);

            await _context.SaveChangesAsync();

            return ToResponseDto(ocorrencia);
        }
        public async Task<bool> Delete(int id, string? usuarioId = null, string? usuario = null)
        {
            var ocorrencia = await _context.Ocorrencias
                .FirstOrDefaultAsync(o => o.Id == id);

            if (ocorrencia == null)
                return false;

            AddHistorico(ocorrencia, "Excluída", CapturarCampos(ocorrencia), new(), usuarioId, usuario);
            _context.Ocorrencias.Remove(ocorrencia);
            await _context.SaveChangesAsync();

            return true;
        }

        public async Task<List<OcorrenciaHistoricoDto>> GetHistorico(int ocorrenciaId)
        {
            var historicos = await _context.OcorrenciasHistorico
                .Where(h => h.OcorrenciaId == ocorrenciaId)
                .OrderByDescending(h => h.DataHoraUtc)
                .ThenByDescending(h => h.Id)
                .ToListAsync();

            return historicos.Select(h => new OcorrenciaHistoricoDto
            {
                Id = h.Id,
                OcorrenciaId = h.OcorrenciaId,
                NumeroProtocolo = h.NumeroProtocolo,
                Acao = h.Acao,
                UsuarioId = h.UsuarioId,
                Usuario = h.Usuario,
                DataHoraUtc = DateTimeUtc.Normalize(h.DataHoraUtc),
                Alteracoes = JsonSerializer.Deserialize<Dictionary<string, OcorrenciaCampoHistoricoDto>>(
                    h.AlteracoesJson) ?? throw new InvalidOperationException(
                    $"Histórico inválido para a ocorrência {h.OcorrenciaId}.")
            }).ToList();
        }

        public async Task<List<OcorrenciaResponseDto>> GetByStatus(string status)
        {
            var ocorrencias = await _context.Ocorrencias
                .Where(o => o.Status == status)
                .OrderByDescending(o => o.CreateAt)
                .ToListAsync();

            return ocorrencias.Select(ToResponseDto).ToList();
        }
        public async Task<List<OcorrenciaResponseDto>> GetByCidade(string cidade)
        {
            var ocorrencias = await _context.Ocorrencias
                .Where(o => o.Cidade.ToLower() == cidade.ToLower())
                .OrderByDescending(o => o.CreateAt)
                .ToListAsync();

            return ocorrencias.Select(ToResponseDto).ToList();
        }
        public async Task<List<OcorrenciaResponseDto>> GetByPrioridade(string prioridade)
        {
            var ocorrencias = await _context.Ocorrencias
                .Where(o => o.Prioridade == prioridade)
                .OrderByDescending(o => o.CreateAt)
                .ToListAsync();

            return ocorrencias.Select(ToResponseDto).ToList();
        }

        public async Task<List<OcorrenciaResponseDto>> GetOcorrenciasAbertas()
        {
            var ocorrencias = await _context.Ocorrencias
                .Where(o => o.Status == OcorrenciaStatus.Aberta ||
                            o.Status == OcorrenciaStatus.EmAndamento)
                .OrderByDescending(o =>
                    o.Prioridade == OcorrenciaPrioridade.Critica ? 4 :
                    o.Prioridade == OcorrenciaPrioridade.Alta ? 3 :
                    o.Prioridade == OcorrenciaPrioridade.Media ? 2 :
                    o.Prioridade == OcorrenciaPrioridade.Baixa ? 1 : 0)
                .ThenByDescending(o => o.CreateAt)
                .ToListAsync();

            return ocorrencias.Select(ToResponseDto).ToList();
        }

        public async Task<List<OcorrenciaResponseDto>> GetUltimasOcorrencias(int quantidade)
        {
            var ocorrencias = await _context.Ocorrencias
                .OrderByDescending(o => o.CreateAt)
                .Take(quantidade)
                .ToListAsync();

            return ocorrencias.Select(ToResponseDto).ToList();
        }
        private OcorrenciaResponseDto ToResponseDto(Ocorrencias ocorrencia)
        {
            return new OcorrenciaResponseDto
            {
                Id = ocorrencia.Id,
                NumeroProtocolo = ocorrencia.NumeroProtocolo,
                TipoOcorrencia = ocorrencia.TipoOcorrencia,
                Descricao = ocorrencia.Descricao,
                Cidade = ocorrencia.Cidade,
                Bairro = ocorrencia.Bairro,
                Endereco = ocorrencia.Endereco,
                Latitude = ocorrencia.Latitude,
                Longitude = ocorrencia.Longitude,
                Status = ocorrencia.Status,
                Prioridade = ocorrencia.Prioridade,
                Responsavel = ocorrencia.Responsavel,
                TelefoneSolicitante = ocorrencia.TelefoneSolicitante,
                NomeSolicitante = ocorrencia.NomeSolicitante,
                Observacoes = ocorrencia.Observacoes,
                DataHora = DateTimeUtc.Normalize(ocorrencia.DataHora),
                CreatedAt = DateTimeUtc.Normalize(ocorrencia.CreateAt),
                UpdatedAt = DateTimeUtc.Normalize(ocorrencia.UpdateAt)
            };
        }

        private void AddHistorico(
            Ocorrencias ocorrencia,
            string acao,
            Dictionary<string, string?> antes,
            Dictionary<string, string?> depois,
            string? usuarioId,
            string? usuario)
        {
            _context.OcorrenciasHistorico.Add(new OcorrenciaHistorico
            {
                OcorrenciaId = ocorrencia.Id,
                NumeroProtocolo = ocorrencia.NumeroProtocolo,
                Acao = acao,
                UsuarioId = usuarioId,
                Usuario = string.IsNullOrWhiteSpace(usuario) ? "Sistema" : usuario,
                DataHoraUtc = DateTime.UtcNow,
                AlteracoesJson = JsonSerializer.Serialize(CalcularAlteracoes(antes, depois))
            });
        }

        private static Dictionary<string, string?> CapturarCampos(Ocorrencias ocorrencia) => new()
        {
            ["tipoOcorrencia"] = ocorrencia.TipoOcorrencia,
            ["descricao"] = ocorrencia.Descricao,
            ["dataHora"] = DateTimeUtc.Normalize(ocorrencia.DataHora).ToString("O"),
            ["cidade"] = ocorrencia.Cidade,
            ["bairro"] = ocorrencia.Bairro,
            ["endereco"] = ocorrencia.Endereco,
            ["latitude"] = ocorrencia.Latitude,
            ["longitude"] = ocorrencia.Longitude,
            ["status"] = ocorrencia.Status,
            ["prioridade"] = ocorrencia.Prioridade,
            ["responsavel"] = ocorrencia.Responsavel,
            ["telefoneSolicitante"] = ocorrencia.TelefoneSolicitante,
            ["nomeSolicitante"] = ocorrencia.NomeSolicitante,
            ["observacoes"] = ocorrencia.Observacoes
        };

        private static bool TemAlteracoes(
            Dictionary<string, string?> antes,
            Dictionary<string, string?> depois) =>
            CalcularAlteracoes(antes, depois).Count > 0;

        private static Dictionary<string, OcorrenciaCampoHistoricoDto> CalcularAlteracoes(
            Dictionary<string, string?> antes,
            Dictionary<string, string?> depois)
        {
            var alteracoes = new Dictionary<string, OcorrenciaCampoHistoricoDto>();

            foreach (var campo in antes.Keys.Union(depois.Keys))
            {
                antes.TryGetValue(campo, out var valorAntes);
                depois.TryGetValue(campo, out var valorDepois);

                if (valorAntes != valorDepois)
                    alteracoes[campo] = new OcorrenciaCampoHistoricoDto
                    {
                        Antes = valorAntes,
                        Depois = valorDepois
                    };
            }

            return alteracoes;
        }

    }

}
