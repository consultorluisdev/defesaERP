using System;
using System.Net;
using System.Net.Http.Json;
using System.Threading.Tasks;
using DefesaCivil.Api.DTOs.Riscos;
using DefesaCivil.Api.Tests.Infrastructure;
using Xunit;

namespace DefesaCivil.Api.Tests
{
    public class RiscosEndpointsTests : IClassFixture<SolicitacoesApiFactory>
    {
        private readonly HttpClient _client;

        public RiscosEndpointsTests(SolicitacoesApiFactory factory)
        {
            _client = factory.CreateClient();
        }

        [Fact]
        public async Task Create_Risco_Retorna201()
        {
            var dto = new CreateRiscoDto
            {
                Titulo = "Encosta com risco de deslizamento",
                Tipo = "Deslizamento",
                Nivel = "Alto",
                Cidade = "Florianópolis",
                Bairro = "Centro",
                Endereco = "Rua A, 123",
                DataIdentificacao = DateTime.UtcNow
            };

            var response = await _client.PostAsJsonAsync("/api/Riscos", dto);

            Assert.Equal(HttpStatusCode.Created, response.StatusCode);

            var criado = await response.Content.ReadFromJsonAsync<RiscoResponseDto>();
            Assert.NotNull(criado);
            Assert.Equal("Encosta com risco de deslizamento", criado!.Titulo);
            Assert.Equal("Ativo", criado.Status);
        }

        [Fact]
        public async Task Update_Parcial_Retorna200()
        {
            var id = await CriarRisco();

            var payload = new { nivel = "Moderado", status = "Monitorado" };
            var response = await _client.PutAsJsonAsync($"/api/Riscos/{id}", payload);

            Assert.Equal(HttpStatusCode.OK, response.StatusCode);

            var atualizado = await response.Content.ReadFromJsonAsync<RiscoResponseDto>();
            Assert.NotNull(atualizado);
            Assert.Equal("Moderado", atualizado!.Nivel);
            Assert.Equal("Monitorado", atualizado.Status);
        }

        [Fact]
        public async Task GetAtivos_OrdenaPorNivel()
        {
            await CriarRisco("Baixo");
            await CriarRisco("Alto");
            await CriarRisco("Crítico");

            var response = await _client.GetAsync("/api/Riscos/dashboard/ativos");
            Assert.Equal(HttpStatusCode.OK, response.StatusCode);

            var lista = await response.Content.ReadFromJsonAsync<List<RiscoResponseDto>>();
            Assert.NotNull(lista);
            Assert.Equal("Crítico", lista![0].Nivel);
        }

        [Fact]
        public async Task Delete_Risco_Retorna204()
        {
            var id = await CriarRisco();
            var response = await _client.DeleteAsync($"/api/Riscos/{id}");
            Assert.Equal(HttpStatusCode.NoContent, response.StatusCode);
        }

        private async Task<int> CriarRisco(string nivel = "Médio")
        {
            var dto = new CreateRiscoDto
            {
                Titulo = "Risco Teste",
                Tipo = "Outros",
                Nivel = nivel,
                Cidade = "Florianópolis",
                Bairro = "Centro",
                Endereco = "Rua X",
                DataIdentificacao = DateTime.UtcNow
            };

            var response = await _client.PostAsJsonAsync("/api/Riscos", dto);
            response.EnsureSuccessStatusCode();
            var criado = await response.Content.ReadFromJsonAsync<RiscoResponseDto>();
            return criado!.Id;
        }
    }
}
