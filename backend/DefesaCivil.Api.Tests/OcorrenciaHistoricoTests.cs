using System.Net;
using System.Net.Http.Json;
using DefesaCivil.Api.DTOs.Ocorrencia;
using DefesaCivil.Api.Tests.Infrastructure;

namespace DefesaCivil.Api.Tests;

public class OcorrenciaHistoricoTests : IClassFixture<SolicitacoesApiFactory>
{
    private readonly HttpClient _client;

    public OcorrenciaHistoricoTests(SolicitacoesApiFactory factory)
    {
        _client = factory.CreateClient();
    }

    [Fact]
    public async Task Criacao_RegistraUsuarioESnapshotDaOcorrencia()
    {
        var id = await CriarOcorrencia();

        var response = await _client.GetAsync($"/api/Ocorrencias/{id}/historico");
        Assert.Equal(HttpStatusCode.OK, response.StatusCode);

        var historico = await response.Content.ReadFromJsonAsync<List<OcorrenciaHistoricoDto>>();
        var criacao = Assert.Single(historico!);
        Assert.Equal("Criada", criacao.Acao);
        Assert.Equal("test@defesa.sc", criacao.Usuario);
        Assert.Equal("Brusque", criacao.Alteracoes["cidade"].Depois);
        Assert.Null(criacao.Alteracoes["cidade"].Antes);
    }

    [Fact]
    public async Task Atualizacao_RegistraSomenteCamposAlterados()
    {
        var id = await CriarOcorrencia();

        var update = await _client.PutAsJsonAsync(
            $"/api/Ocorrencias/{id}",
            new { status = "Em Andamento" });
        Assert.Equal(HttpStatusCode.OK, update.StatusCode);

        var response = await _client.GetAsync($"/api/Ocorrencias/{id}/historico");
        var historico = await response.Content.ReadFromJsonAsync<List<OcorrenciaHistoricoDto>>();
        var atualizacao = historico!.First();

        Assert.Equal("Atualizada", atualizacao.Acao);
        Assert.Equal("Aberta", atualizacao.Alteracoes["status"].Antes);
        Assert.Equal("Em Andamento", atualizacao.Alteracoes["status"].Depois);
        Assert.DoesNotContain("observacoes", atualizacao.Alteracoes.Keys);
    }

    [Fact]
    public async Task Exclusao_PreservaHistoricoDepoisDeRemoverOcorrencia()
    {
        var id = await CriarOcorrencia();

        var delete = await _client.DeleteAsync($"/api/Ocorrencias/{id}");
        Assert.Equal(HttpStatusCode.NoContent, delete.StatusCode);

        var response = await _client.GetAsync($"/api/Ocorrencias/{id}/historico");
        var historico = await response.Content.ReadFromJsonAsync<List<OcorrenciaHistoricoDto>>();

        Assert.Equal(2, historico!.Count);
        Assert.Equal("Excluída", historico[0].Acao);
        Assert.Equal("Brusque", historico[0].Alteracoes["cidade"].Antes);
    }

    private async Task<int> CriarOcorrencia()
    {
        var response = await _client.PostAsJsonAsync(
            "/api/Ocorrencias",
            new
            {
                tipoOcorrencia = "Alagamento",
                descricao = "Água acumulada na rua",
                dataHora = "2026-12-05T18:00:00Z",
                cidade = "Brusque",
                bairro = "Centro",
                endereco = "Rua Central, 10",
                prioridade = "Alta",
                observacoes = "Acompanhar"
            });

        response.EnsureSuccessStatusCode();
        var ocorrencia = await response.Content.ReadFromJsonAsync<OcorrenciaResponseDto>();
        return ocorrencia!.Id;
    }
}
