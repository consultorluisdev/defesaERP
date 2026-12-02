# Auditoria DefesaERP — Backend + Frontend

> Data original: 22/10/2026  
> Última revisão: 23/11/2026  
> Escopo: `backend/DefesaCivil.Api` (.NET 10), `backend/defesa-ia` (Rust/Axum, em implementação), `frontend/defesa-web` (React 19 + Vite), Docker/Postgres.  
> Tipo: revisão estática + verificação de status contra o código atual.  
> Regra desta auditoria: **nenhum código-fonte foi alterado por este documento**; ele registra o estado verificado e o que falta.  
> Observação: a antiga pasta `backend/DefesaIA-api` (Python/FastAPI) foi removida no commit `b89d5c5`; o agente de monitoramento agora é o `backend/defesa-ia` (Rust/Axum), em implementação.

---

## Revisão de status — 23/11/2026

- **Resolvidos (6):** P0-01, P0-02, P0-03, P0-05, P1-12, P2-13.
- **Com progresso parcial (8):** P0-04, P1-06, P1-09, P1-11, P2-14, P2-15, P2-17, P2-18.
- **Ainda não iniciados (4):** P1-07, P1-08, P1-10, P2-16.
- **Verificado no frontend:** `npx tsc --noEmit` e `npm run lint` passam em 23/11/2026.
- **Monitoramento:** o serviço Python foi removido; o novo agente Rust está em `backend/defesa-ia` e ainda não está concluído. O `MonitoramentoController` já tem timeout, valida status HTTP e retorna 502; o Dashboard já exibe estado de erro.
- **Fora desta auditoria:** o backend de Vistorias ainda não existe (a página e o service do frontend existem) e Abrigos, Viaturas, Riscos, Relatórios, Análises, Perfis e Configurações ainda usam dados mock.
- **Estimativa restante:** 10–14 dias de trabalho focado para fechar a auditoria completa; P0 + P1 em 5–6 dias úteis.

---

## Como usar este documento com o ChatGPT

Cada achado tem um ID (`P0-01`, `P1-07`, etc.), arquivos/linhas de referência, impacto, correção esperada e critérios de aceite. Para trabalhar um item por vez, use o prompt mestre abaixo e depois cole o bloco do achado.

### Prompt mestre

```text
Contexto: projeto DefesaERP — API ASP.NET Core 10 + EF Core 10 + PostgreSQL, frontend React 19/TypeScript/Vite,
e um agente de monitoramento em Rust (Axum). O código está em backend/DefesaCivil.Api, backend/defesa-ia e frontend/defesa-web.

Objetivo: corrigir UM achado da auditoria por vez, com mudanças mínimas e seguras.

Regras:
- Não alterar contratos públicos sem atualizar o frontend e os DTOs.
- Não introduzir secrets no código.
- Manter o padrão existente (controllers -> services -> DbContext).
- Apresentar: causa raiz, arquivos alterados, diff completo e como testar.
- Se a correção exigir decisão de produto/arquitetura, perguntar antes de implementar.

Achado: <colar o bloco do achado>
```

---

## Resumo dos achados

| ID | Severidade | Tema | Status em 23/11/2026 | O que falta |
|---|---|---|---|---|
| P0-01 | Crítica | Schema do banco divergente das entidades / `EnsureCreated` | ✅ Resolvido | — |
| P0-02 | Crítica | Datas sem UTC quebram gravação em `timestamptz` | ✅ Resolvido | — |
| P0-03 | Crítica | Atualização parcial de ocorrência retorna 400 | ✅ Resolvido | — |
| P0-04 | Crítica | Integração de monitoramento quebrada (porta/endpoint) | 🟡 Parcial | Concluir o agente Rust `backend/defesa-ia` e subir no compose |
| P0-05 | Crítica | Geração de protocolo com `Count() + 1` | ✅ Resolvido | — |
| P1-06 | Alta | Módulo de Equipes incompleto no frontend | 🟡 Parcial (~60%) | `EquipeForm` vazio; falta editar/excluir e detalhes completos |
| P1-07 | Alta | Refresh token ignorado pelo frontend | 🔴 Aberto | Persistir e renovar sessão; fila de 401 no `api.ts` |
| P1-08 | Alta | Rate limit global atrás do Nginx | 🔴 Aberto | `UseForwardedHeaders` antes do rate limiter |
| P1-09 | Alta | Dashboard e indicadores com dados fictícios | 🟡 Parcial (~30%) | `DashboardService` ainda mockado; remover números fixos da UI |
| P1-10 | Alta | Autenticação sem índice único/normalização de e-mail | 🔴 Aberto | Índice único, normalização, `Role`/`Ativo`/`CreatedAt` |
| P1-11 | Alta | Sem tratamento global de erros e health checks | 🟡 Parcial (~30%) | `/health` estático; sem middleware de exceções; healthcheck só no Postgres |
| P1-12 | Alta | Ordenação de prioridade lexicográfica | ✅ Resolvido | — |
| P2-13 | Média | Contratos frontend/backend inconsistentes | ✅ Resolvido | — |
| P2-14 | Média | Build/lint não validam TypeScript | 🟡 Parcial (~20%) | `tsc --noEmit` e lint passam; falta incluir no `build`/CI |
| P2-15 | Média | Riscos de infraestrutura Docker/Nginx | 🟡 Parcial (~40%) | Postgres já em localhost; falta `.dockerignore`, non-root, healthchecks, TLS/headers |
| P2-16 | Média | Falta de paginação e limites de consulta | 🔴 Aberto | Paginação, filtros server-side e `CancellationToken` |
| P2-17 | Média | Sem testes/CI e com código morto | 🟡 Parcial (~40%) | 31 testes backend; sem CI, sem testes frontend, sem testes do agente Rust |
| P2-18 | Média | Inconsistências de UX e tema | 🟡 Parcial (~70%) | Tema e erros corrigidos; restam badges fixos, “AO VIVO” e acessibilidade |

---

# P0 — Críticos

## P0-01 — Schema do banco divergente das entidades

**Arquivos**
- `backend/DefesaCivil.Api/Program.cs:120`
- `backend/DefesaCivil.Api/Migrations/20260706231538_CriarTabelaOcorrencias.cs:44`
- `backend/DefesaCivil.Api/Data/AppDbContext.cs:22`

**Problema**
O startup usa `db.Database.EnsureCreated()`. As migrations existentes são antigas e não representam o modelo atual: `Ocorrencias` foi criada com `Titulo/Nivel/DataAbertura`, `Equipes` com apenas `Nome/LocalizacaoAtual/Status` e `Alertas` com `CidadeId`. O modelo atual usa outras colunas e `Cidade` como string.

**Impacto**
- `EnsureCreated` não altera banco existente: colunas novas de Equipes/Ocorrências não são criadas.
- Em banco criado por migrations antigas, as consultas falham com 500.
- As migrations atuais são código morto e não podem ser aplicadas com segurança.
- `dotnet ef database update` criaria um schema incompatível com o código.

**Correção esperada**
1. Escolher a estratégia: recriar o schema (sem dados relevantes) ou criar migration corretiva a partir do modelo atual.
2. Remover `EnsureCreated` do startup e aplicar migrations (`Database.Migrate()` ou pipeline de deploy).
3. Alinhar `AppDbContext` e migrations; validar todos os `DbSet`.
4. Falhar o startup se o banco não estiver acessível (hoje o loop engole o erro após 10 tentativas).

**Critérios de aceite**
- [x] Banco novo sobe com todas as tabelas/colunas do modelo atual.
- [x] Banco existente é migrado sem perda de dados (ou recriado de forma documentada).
- [x] Startup falha explicitamente se o banco não responder.
- [x] `dotnet ef migrations add` a partir do estado atual não gera diferenças inesperadas.

**Resolução (2026-11-21)**
- `Program.cs` não usa mais `EnsureCreated` nem SQL manual; o startup chama `DatabaseInitializer.InitializeAsync`, que executa `Database.MigrateAsync()` para SQLite e PostgreSQL.
- O banco SQLite de desenvolvimento criado por `EnsureCreated` recebe um baseline automático das migrations `InitialCreate` e `AddSolicitacoes`, preservando os dados existentes.
- As migrations existentes foram validadas contra o modelo atual: `dotnet ef migrations has-pending-model-changes` com provider Npgsql retorna “No changes”.
- `ocorrencias.id` recebeu a annotation `Sqlite:Autoincrement` para o SQLite não reutilizar Id/protocolo após exclusão; o PostgreSQL continua usando identity.
- `DatabaseInitializerTests` cobre banco novo, banco legado com dados preservados e execução idempotente.
- O startup propaga a exceção se o banco ou as migrations falharem (o loop de retry que engolia o erro foi removido).
- Observação: o baseline SQLite é exclusivo de desenvolvimento; em produção (`allowLegacySqliteBaseline: false`) apenas migrations são aplicadas.

**Prompt para o ChatGPT**
```text
Corrija P0-01. O projeto usa EnsureCreated() em Program.cs:120 e tem migrations obsoletas.
Compare as entidades atuais (Ocorrencias, Alerta, Equipe, Abrigo, Cidade, User) com as migrations e proponha
uma estratégia segura (recriar schema ou migration corretiva). Remova EnsureCreated, aplique migrations no
startup e faça o startup falhar se o banco não conectar. Entregue os comandos EF e os arquivos alterados.
```

---

## P0-02 — Datas sem UTC quebram gravação no PostgreSQL

**Arquivos**
- `backend/DefesaCivil.Api/Services/AlertaService.cs:44`
- `backend/DefesaCivil.Api/Services/OcorrenciaService.cs:59,90`
- `frontend/defesa-web/src/components/Alertas/AlertaForm.tsx:102-113`
- `frontend/defesa-web/src/components/Ocorrencias/OcorrenciaForm.tsx:19`

**Problema**
O frontend envia `datetime-local` sem timezone (`2026-10-22T14:30`). O `System.Text.Json` cria `DateTime` com `Kind=Unspecified`. O Npgsql 8 rejeita `Unspecified` em colunas `timestamp with time zone`, que é o mapeamento padrão de `DateTime` no EF Core/Npgsql.

**Impacto**
Provável erro 500 ao criar/editar alertas e ocorrências pela interface, mesmo com o banco correto.

**Correção esperada**
1. Padronizar datas como UTC no backend (converter com `DateTime.SpecifyKind(..., DateTimeKind.Utc)` ou `DateTimeOffset`).
2. No frontend, enviar ISO com `Z` (`new Date(valor).toISOString()`) ou `DateTimeOffset` no DTO.
3. Exibir datas no fuso local apenas na apresentação.
4. Adicionar testes de persistência para os dois fluxos.

**Critérios de aceite**
- [x] Criar e editar alerta pela UI persiste sem erro.
- [x] Criar e editar ocorrência pela UI persiste sem erro.
- [x] Datas no banco ficam em UTC.
- [x] A API aceita ISO com e sem offset de forma controlada.

**Resolução (2026-11-21)**
- `Common/DateTimeUtc.Normalize` centraliza a regra: `Unspecified` é tratado como UTC e `Local` é convertido para UTC.
- `OcorrenciaService.Create/Update/ToResponseDto` e `AlertaService.Create/Update` + `AlertaResponseDto.FromEntity` normalizam entrada e saída.
- Frontend (`OcorrenciaForm` e `AlertaForm`) envia ISO com `Z`; a exibição continua em horário local.
- Testes: `DateTimeUtcTests` e `OcorrenciaUpdateParcialTests.Create_ComDataUnspecified_PersisteUtc`.

**Prompt para o ChatGPT**
```text
Corrija P0-02. Datas vindas de input datetime-local chegam como DateTimeKind.Unspecified e o Npgsql 8
rejeita isso em timestamp with time zone. Ajuste AlertaService/OcorrenciaService e os formulários React
para enviar/salvar UTC (ou DateTimeOffset), mantendo exibição em horário local. Inclua testes.
```

---

## P0-03 — Atualização parcial de ocorrência retorna 400

**Arquivos**
- `backend/DefesaCivil.Api/DTOs/Ocorrencia/UpdateOcorrenciaDto.cs:15-55`
- `backend/DefesaCivil.Api/Services/OcorrenciaService.cs:77`
- `frontend/defesa-web/src/pages/OcorrenciaPage.tsx:50-53`

**Problema**
`UpdateOcorrenciaDto` marca `Cidade`, `Bairro`, `Endereco`, `Responsavel`, `TelefoneSolicitante` e `NomeSolicitante` como `[Required]`. O frontend, ao mudar apenas o status, envia somente `status` e `dataOcorrencia`.

**Impacto**
A ação “Marcar como Em Andamento/Concluída/Cancelada” falha com 400 e não há tratamento de erro visível.

**Correção esperada**
1. Adequar o DTO para atualização parcial (remover `[Required]` dos campos opcionais ou criar DTO específico de status).
2. Validar apenas o que foi enviado.
3. Tratar erro no frontend com feedback ao usuário.

**Critérios de aceite**
- [x] Alterar status funciona enviando apenas `{ status, dataHora }`.
- [x] Edição completa continua funcionando.
- [x] Erros aparecem na UI.

**Resolução (2026-11-21)**
- `UpdateOcorrenciaDto` ficou totalmente opcional (sem `[Required]`), incluindo `DataHora?`.
- `OcorrenciaService.Update` aplica somente os campos enviados e preserva o restante.
- `OcorrenciaPage` envia `{ status, dataHora }` e exibe mensagem de erro no `catch`.
- Testes de integração em `OcorrenciaUpdateParcialTests` cobrem status, data, preservação e criação com data `Unspecified`.

**Prompt para o ChatGPT**
```text
Corrija P0-03. UpdateOcorrenciaDto exige campos que o frontend não envia ao mudar status (OcorrenciaPage.tsx:50).
Torne a atualização parcial válida (ou crie um DTO de mudança de status), mantenha a edição completa e adicione
tratamento de erro no frontend. Entregue diff e casos de teste.
```

---

## P0-04 — Integração de monitoramento quebrada

**Arquivos**
- `backend/DefesaCivil.Api/Controllers/MonitoramentoController.cs`
- `backend/defesa-ia/` (serviço Rust/Axum em implementação)
- `docker-compose.yml` / `docker-compose.dev.yml`
- `backend/DefesaCivil.Api/appsettings.json`

**Problema original**
- O backend chamava `http://defesa-ia:8000/monitoramento`.
- O container realmente construído (`monitor-agent`) escutava na porta **8001**.
- O `monitor-agent` não possuía a rota `/monitoramento`.
- O `main.py` da raiz, que tinha `/monitoramento`, não era usado pelo compose.
- O controller não verificava `IsSuccessStatusCode` nem capturava exceções.

**Estado atual (23/11/2026)**
- A pasta `backend/DefesaIA-api` (Python/FastAPI) foi removida no commit `b89d5c5`.
- O `MonitoramentoController` já usa `Services:DefesaIAUrl` (fallback `http://defesa-ia:8000`), valida `IsSuccessStatusCode` e retorna 502 com mensagem clara.
- O Dashboard já consome `/api/Monitoramento` e exibe `monitoramentoError` quando a integração falha.
- O novo agente Rust está em `backend/defesa-ia` com `Cargo.toml`, domínio, configuração, regras de risco e erros. Ainda faltam `main.rs`, provider Open-Meteo, rotas, testes, Dockerfile e a inclusão no compose.

**Correção esperada (restante)**
1. Implementar `GET /health` e `GET /monitoramento` no agente Rust.
2. Buscar clima real no Open-Meteo para Brusque, Blumenau, Itajaí, Guabiruba, Gaspar e Camboriú, com cache de 10 minutos.
3. Classificar risco como `Baixo`, `Moderado`, `Alto` ou `Critico`.
4. Subir `defesa-ia:8000` no compose (dev: `127.0.0.1:8001:8000`) e configurar `Services__DefesaIAUrl`.
5. Proteger `MonitoramentoController` com `[Authorize]` e manter timeout/502.

**Critérios de aceite**
- [ ] `GET /api/Monitoramento` retorna 200 com a lista de cidades.
- [ ] Indisponibilidade do agente retorna 502/503 claro, não corpo de erro como 200.
- [ ] Dashboard mostra dados reais ou estado de erro explícito.
- [ ] Porta/hostname consistentes entre compose, Dockerfile e backend.
- [ ] Agente tem testes para regras de risco e contrato de `/monitoramento`.

**Prompt para o ChatGPT**
```text
Finalize P0-04 no DefesaERP. O frontend e o MonitoramentoController já estão prontos. Implemente o agente Rust
em backend/defesa-ia com Axum: /health, /monitoramento, Open-Meteo para 6 cidades, cache de 10 min e risco
Baixo/Moderado/Alto/Critico. Inclua Dockerfile, compose e testes. Mantenha o contrato [{ cidade, risco, ... }]
consumido pelo Dashboard.
```

---

## P0-05 — Geração de protocolo com `Count() + 1`

**Arquivos**
- `backend/DefesaCivil.Api/Services/OcorrenciaService.cs:45,165`
- `backend/DefesaCivil.Api/DTOs/Ocorrencia/CreateOcorrenciaDto.cs:7-9`
- `frontend/defesa-web/src/components/Ocorrencias/OcorrenciaForm.tsx:52-58`

**Problema**
O backend ignora `NumeroProtocolo` recebido e gera com `Count() + 1`, usando chamada síncrona dentro de fluxo assíncrono. Sob concorrência, dois pedidos podem gerar o mesmo número; após exclusões, o número pode repetir. Existe índice único em `NumeroProtocolo`, então a colisão vira erro 500.

**Impacto**
Perda de requisições em uso concorrente e UX confusa: a UI exige um protocolo que será descartado.

**Correção esperada**
1. Usar sequence do PostgreSQL ou contador atômico no banco para gerar o número.
2. Remover a exigência de protocolo do DTO/UI, ou permitir informar apenas em importação.
3. Manter formato `OC-AAAAMMDD-XXXX` com garantia de unicidade.
4. Tratar conflito com retry seguro quando aplicável.

**Critérios de aceite**
- [x] Criação concorrente não gera protocolo duplicado.
- [x] Exclusões não reutilizam protocolo.
- [x] UI não pede protocolo manual.
- [x] Teste de concorrência cobre o cenário.

**Resolução (2026-11-21)**
- `OcorrenciaService.Create` abre transação, insere com protocolo temporário, usa o `Id` identity como contador atômico e grava `OC-{yyyyMMdd}-{Id:D4}` antes do commit.
- `GerarNumeroProtocolo()` e o `Count() + 1` foram removidos.
- `ProtocoloOcorrenciaTests` cobre exclusão/recriação e 10 POSTs paralelos usando SQLite em arquivo.

**Prompt para o ChatGPT**
```text
Corrija P0-05. OcorrenciaService gera protocolo com Count()+1 e ignora o valor enviado pelo frontend.
Implemente geração atômica (sequence do Postgres ou equivalente), mantenha o formato OC-AAAAMMDD-XXXX e
remova o campo obrigatório da UI. Inclua teste de concorrência.
```

---

# P1 — Altos

## P1-06 — Módulo de Equipes incompleto no frontend

**Arquivos**
- `frontend/defesa-web/src/components/Equipes/EquipeForm.tsx` (ainda vazio)
- `frontend/defesa-web/src/components/Equipes/EquipeDetails.tsx`
- `frontend/defesa-web/src/components/Equipes/EquipeList.tsx`
- `frontend/defesa-web/src/pages/EquipesPage.tsx`
- `frontend/defesa-web/src/components/Equipes/EquipeFilters.tsx`
- `frontend/defesa-web/src/components/Equipes/EquipeCard.tsx`
- `frontend/defesa-web/src/types/equipe.ts`

**Problema original**
O backend de Equipes está implementado, mas a rota `/equipes` era placeholder e os três componentes principais estavam vazios. `EquipeFilters` não compilava e os enums do frontend divergiam do backend.

**Estado atual (23/11/2026)**
- `EquipesPage`, `EquipeList`, `EquipeCard`, `EquipeFilters` e `EquipeDetails` funcionam: listagem, busca, filtros por status/tipo, seleção e detalhes.
- `App.tsx` registra a rota real `/equipes`.
- `equipeService` cobre listar, buscar, criar, atualizar, excluir e consultar por status.
- O formulário `EquipeForm` continua um esqueleto (`{/* Campos serão adicionados aqui */}`), sem campos controlados, validação ou edição.
- Não há ação de editar/excluir na interface e `EquipeDetails` exibe apenas parte dos campos.
- `EquipeCard` usa `<div onClick>`; falta suporte a teclado (entra também no P2-18).

**Correção esperada**
1. Implementar os campos do `EquipeForm` (nome, descrição, tipo, status, responsável, telefone, e-mail, município, endereço, membros, localização e observações).
2. Suportar criação e edição, com validação e feedback de erro.
3. Adicionar ações de editar/excluir na lista e confirmação de exclusão.
4. Completar `EquipeDetails` com todos os campos relevantes.
5. Tornar o card acessível por teclado.

**Critérios de aceite**
- [ ] `/equipes` lista, filtra, cria, edita e exclui equipes.
- [x] Nenhum erro de TypeScript/lint nos componentes de Equipes.
- [x] Enums e validações alinhados ao backend.

**Prompt para o ChatGPT**
```text
Finalize P1-06. A página de Equipes já lista/filtra/detalha, mas EquipeForm está vazio e não há editar/excluir.
Implemente o formulário completo (criar e editar), ações na lista com confirmação, detalhes completos e
acessibilidade do card. Mantenha o contrato de equipeService e os tipos atuais.
```

---

## P1-07 — Refresh token ignorado pelo frontend

**Arquivos**
- `frontend/defesa-web/src/contexts/AuthContext.tsx:67`
- `frontend/defesa-web/src/services/api.ts:23-35`
- `frontend/defesa-web/src/routes/PrivateRoute.tsx:5`
- `backend/DefesaCivil.Api/Controllers/AuthController.cs:69-96`

**Problema**
O login retorna `{ token, refreshToken }`, mas o frontend salva apenas `token` e descarta `refreshToken`. O interceptor apenas remove o token e redireciona no 401. `PrivateRoute` não verifica expiração.

**Impacto**
Sessão encerra após 30 minutos sem renovação, contrariando o fluxo implementado no backend.

**Correção esperada**
1. Persistir `refreshToken` com segurança.
2. No 401, tentar `/Auth/refresh` uma vez e repetir a requisição original.
3. Evitar loop de refresh e concorrência de múltiplas renovações.
4. Considerar rotação/revogação e armazenamento em cookie `httpOnly`.
5. Redirecionar para login apenas quando o refresh falhar.

**Critérios de aceite**
- [ ] Após expirar o access token, a requisição é renovada automaticamente.
- [ ] Refresh inválido desloga e limpa a sessão.
- [ ] Não há loops nem múltiplas chamadas simultâneas de refresh.
- [ ] Token não fica exposto em logs.

**Prompt para o ChatGPT**
```text
Implemente P1-07. O backend já retorna refreshToken, mas AuthContext/api.ts ignoram. Adicione persistência,
interceptor de resposta com fila para múltiplos 401, chamada única a /Auth/refresh e repetição da requisição
original. Explique riscos de localStorage e proponha cookie httpOnly se viável.
```

---

## P1-08 — Rate limit global atrás do Nginx

**Arquivos**
- `backend/DefesaCivil.Api/Program.cs:58-71`
- `frontend/defesa-web/nginx.conf:12-18`

**Problema**
O rate limit particiona por `context.Connection.RemoteIpAddress`. O Nginx faz proxy de `/api/` e envia `X-Forwarded-For`, mas a API não chama `UseForwardedHeaders`. Assim, todos os clientes passam a ser o IP do container Nginx.

**Impacto**
O limite de 5 requisições/min para autenticação passa a ser global entre todos os usuários.

**Correção esperada**
1. Configurar `ForwardedHeadersOptions` (`XForwardedFor | XForwardedProto`) com proxies conhecidos.
2. Aplicar antes do rate limiter.
3. Validar o comportamento em Docker e em produção.
4. Opcionalmente, usar partição combinada IP + e-mail no login.

**Critérios de aceite**
- [ ] IP real do cliente aparece no rate limiter.
- [ ] Um cliente não consome o limite de outro.
- [ ] HTTPS/proxy continuam funcionando.

**Prompt para o ChatGPT**
```text
Corrija P1-08. A API está atrás do Nginx e usa RemoteIpAddress no rate limiter sem UseForwardedHeaders.
Configure ForwardedHeaders de forma segura e valide o limite por IP real, sem confiar cegamente em headers
de qualquer origem. Entregue o diff de Program.cs e nginx.conf se necessário.
```

---

## P1-09 — Dashboard e indicadores com dados fictícios

**Arquivos**
- `backend/DefesaCivil.Api/Services/DashboardService.cs:87-90,120-154`
- `frontend/defesa-web/src/pages/Dashboard.tsx:117-121,134,145,196`
- `frontend/defesa-web/src/components/Layout/Sidebar/Sidebar.tsx:43-46`
- `frontend/defesa-web/src/components/Layout/Topbar/Topbar.tsx:86`

**Problema original**
Clima (`65/15/28.5`), cidades, equipes e alertas de fallback eram fixos. A UI exibia “Sistema Online” permanentemente, “+2 nas últimas 24h”, “5 aguardando atendimento”, “Capacidade: 450” e badges fixos “7/12/3”.

**Estado atual (23/11/2026)**
- O Dashboard já trata falha de `/Dashboard` e `/Monitoramento`: mostra “Dados indisponíveis” e a mensagem de erro na tabela de cidades.
- `DashboardService` ainda devolve clima, cidades, alertas e equipes mockados no payload.
- A UI mantém textos e números fixos (“+2 nas últimas 24h”, “5 aguardando atendimento”, “Capacidade: 450”).
- A Sidebar mantém badges fixos `7`, `12` e `3`.

**Impacto**
Indicadores enganosos para operação real; difícil distinguir falha de integração de dados válidos.

**Correção esperada**
1. Remover mocks do caminho de produção ou rotulá-los explicitamente como demonstração.
2. Calcular deltas, capacidade e badges a partir do banco.
3. Substituir textos fixos por dados reais ou remover os que não têm fonte.
4. Manter o estado de erro já implementado.

**Critérios de aceite**
- [ ] Nenhum número fixo no Dashboard em produção.
- [ ] Badges refletem contagens reais.
- [x] Falha do backend é visível para o usuário.
- [ ] Dados mockados só existem em ambiente de demonstração.

**Prompt para o ChatGPT**
```text
Finalize P1-09. O Dashboard já exibe erro de integração, mas DashboardService ainda retorna mocks e a UI tem
textos/badges fixos. Remova os mocks do fluxo real, calcule indicadores do banco, atualize Sidebar/Topbar e
mantenha fallback explícito apenas em modo demonstração.
```

---

## P1-10 — Autenticação sem índice único/normalização de e-mail

**Arquivos**
- `backend/DefesaCivil.Api/Data/AppDbContext.cs:22-65`
- `backend/DefesaCivil.Api/Controllers/AuthController.cs:25-48`
- `backend/DefesaCivil.Api/Models/User.cs:3`

**Problema**
`User.Email` não tem índice único nem normalização. O cadastro verifica duplicidade com `AnyAsync` e depois insere; duas requisições simultâneas podem duplicar. Diferenças de maiúsculas/minúsculas também permitem duplicatas. O modelo não tem `Role`, `Ativo`, `CreatedAt`. O registro é público e sem validação de e-mail.

**Impacto**
Contas duplicadas, login ambíguo, dificuldade de auditoria e ausência de controle de acesso por perfil.

**Correção esperada**
1. Normalizar e-mail (trim + lowercase) e criar índice único.
2. Tratar violação de unicidade como 409.
3. Adicionar `Role`, `Ativo` e `CreatedAt` ao usuário.
4. Restringir registro público ou proteger criação de usuários.
5. Aplicar política mínima de senha e validação de e-mail.
6. Adicionar autorização por perfil nas rotas sensíveis.

**Critérios de aceite**
- [ ] Não é possível criar e-mails duplicados, inclusive com caixa diferente.
- [ ] Concorrência não gera 500 por constraint.
- [ ] Rotas sensíveis exigem perfil adequado.
- [ ] Registro público pode ser desativado por configuração.

**Prompt para o ChatGPT**
```text
Corrija P1-10. Normalize User.Email, crie índice único, trate corrida de cadastro e adicione Role/Ativo/CreatedAt.
Proponha política de senha e proteja o registro público e rotas sensíveis com autorização por perfil.
Inclua migration e testes.
```

---

## P1-11 — Sem tratamento global de erros e health checks

**Arquivos**
- `backend/DefesaCivil.Api/Program.cs`
- `backend/DefesaCivil.Api/Controllers/DashboardController.cs:28`
- `docker-compose.yml:1-63`

**Problema original**
Não havia middleware global de exceções. O Dashboard capturava qualquer erro e devolvia mensagem genérica. Não havia endpoint `/health` próprio, healthchecks no compose, logs estruturados ou `depends_on: condition: service_healthy`.

**Estado atual (23/11/2026)**
- Existe `GET /health`, mas estático (`{ status = "ok" }`), sem checar banco ou dependências.
- O compose já usa `healthcheck` no Postgres e `depends_on: condition: service_healthy` para o backend.
- Continuam ausentes: middleware global de exceções/ProblemDetails, healthchecks de backend/frontend/agente, logging estruturado e remoção do `try/catch` genérico do `DashboardController`.

**Impacto**
Diagnóstico difícil, respostas inconsistentes e containers considerados saudáveis mesmo com banco indisponível.

**Correção esperada**
1. Adicionar `UseExceptionHandler`/ProblemDetails.
2. Evoluir `/health` para liveness/readiness refletindo banco e agente.
3. Adicionar healthchecks de backend/frontend/agente no compose.
4. Usar `ILogger` estruturado.
5. Remover o `try/catch` genérico do controller.

**Critérios de aceite**
- [ ] Erros retornam ProblemDetails sem stack trace em produção.
- [ ] `/health` reflete banco/API.
- [x] Compose só inicia dependentes quando o Postgres está saudável.
- [ ] Logs incluem correlação e nível adequado.

**Prompt para o ChatGPT**
```text
Finalize P1-11. Já existe /health estático e healthcheck do Postgres no compose. Adicione middleware global de
exceções/ProblemDetails, readiness real (banco + agente), healthchecks dos serviços e logging estruturado.
Remova o catch genérico do DashboardController.
```

---

## P1-12 — Ordenação de prioridade lexicográfica

**Arquivos**
- `backend/DefesaCivil.Api/Services/OcorrenciaService.cs:139-149`

**Problema**
`OrderByDescending(o => o.Prioridade)` ordena strings alfabeticamente. A ordem resultante não representa criticidade (`Baixa`, `Alta`, `Média`, `Crítica`).

**Impacto**
Fila de ocorrências exibida em ordem incorreta, podendo esconder casos críticos.

**Correção esperada**
1. Mapear prioridade para valor numérico no banco ou em memória.
2. Ordenar por criticidade (Crítica > Alta > Média > Baixa) e depois por data.
3. Aplicar a mesma regra em outras listagens/filtros.

**Critérios de aceite**
- [x] Lista “abertas” coloca Crítica primeiro.
- [x] Empate é resolvido por data de criação decrescente.
- [x] Teste cobre todas as prioridades.

**Resolução (2026-11-21)**
- `GetOcorrenciasAbertas` ordena por ranking de criticidade (Crítica=4, Alta=3, Média=2, Baixa=1) e desempata por `CreateAt` decrescente.
- `OrdenacaoPrioridadeTests` cobre as quatro prioridades e o desempate.

**Prompt para o ChatGPT**
```text
Corrija P1-12. OcorrenciaService ordena prioridade como string. Implemente ordenação por criticidade
(Crítica > Alta > Média > Baixa) seguida de CreateAt desc, preferencialmente traduzível pelo EF Core.
Inclua teste.
```

---

# P2 — Médios

## P2-13 — Contratos frontend/backend inconsistentes

**Arquivos**
- `backend/DefesaCivil.Api/DTOs/Ocorrencia/OcorrenciaResponseDto.cs:21`
- `frontend/defesa-web/src/types/ocorrencia.ts:32`
- `backend/DefesaCivil.Api/DTOs/Alerta/AlertaDtos.cs:21-42`
- `frontend/defesa-web/src/components/Alertas/AlertaForm.tsx:247-258`
- `frontend/defesa-web/src/types/equipe.ts:50-67`
- `backend/DefesaCivil.Api/Entities/Equipes.cs:7-32`

**Problema**
- Backend retorna `CreateAt`; frontend espera `createdAt`.
- `UpdateAlertaDto` não possui `dataInicio`, mas o formulário permite editá-la.
- `CriarOcorrenciaDto` exige protocolo/status que o backend ignora.
- Enums de equipe divergem (`Operacoes` no frontend; `Bombeiros/DefesaCivil/Outros` no backend).
- `UpdateOcorrenciaDto` usa `DataOcorrencia` enquanto o restante usa `DataHora`.

**Impacto**
Campos silenciosamente ignorados, dados `undefined` e futuras falhas de integração.

**Correção esperada**
1. Padronizar nomes (`createAt`/`createdAt`, `dataHora`/`dataOcorrencia`).
2. Adicionar `dataInicio` ao update de alerta ou tornar o campo somente leitura.
3. Remover do DTO/UI campos que o backend não usa.
4. Compartilhar ou documentar enums.

**Critérios de aceite**
- [x] Nenhum campo exibido na UI é ignorado pelo backend.
- [x] Tipos TypeScript refletem exatamente as respostas da API.
- [x] Enums de equipe alinhados.

**Resolução (2026-11-21)**
- `OcorrenciaResponseDto` expõe `CreatedAt`/`UpdatedAt` e o frontend usa `createdAt`/`updatedAt`.
- `UpdateOcorrenciaDto` usa `DataHora?`; o formulário e a página enviam `dataHora`.
- `CriarOcorrenciaDto` e `OcorrenciaForm` não enviam mais protocolo/status (o backend gera o protocolo e define `Aberta`).
- `UpdateAlertaDto` aceita `DataInicio` e o formulário envia a data em ISO.
- `TiposEquipe`/`StatusEquipe` alinhados com `Entities/Equipes.cs`.

**Prompt para o ChatGPT**
```text
Corrija P2-13. Alinhe os contratos: CreateAt/createdAt, dataInicio no update de alerta, protocolo/status na
criação de ocorrência e enums de equipe. Atualize DTOs, services, tipos TypeScript e formulários. Entregue uma
tabela antes/depois dos contratos.
```

---

## P2-14 — Build/lint não validam TypeScript

**Arquivos**
- `frontend/defesa-web/package.json:8`
- `frontend/defesa-web/tsconfig.app.json`
- `frontend/defesa-web/vite.config.js`

**Problema original**
`npm run build` executa apenas `vite build`, que remove tipos sem checá-los. `tsconfig.app.json` está órfão (`noEmit:false`, `outDir:dist`) e não é usado por script algum.

**Estado atual (23/11/2026)**
- `npx tsc --noEmit -p tsconfig.json` passa sem erros.
- `npm run lint` passa sem erros.
- O script `build` continua `vite build` e não valida tipos.
- `tsconfig.app.json` continua órfão e divergente do `tsconfig.json`.

**Impacto**
TypeScript estrito configurado, mas sem efeito prático no CI.

**Correção esperada**
1. Adicionar `tsc -b`/`tsc --noEmit` ao script de build e ao CI.
2. Corrigir/remover `tsconfig.app.json`.
3. Rodar ESLint no CI.

**Critérios de aceite**
- [ ] `npm run build` falha em erro de tipo.
- [x] `npm run lint` passa.
- [ ] Configuração de TS é única e documentada.

**Prompt para o ChatGPT**
```text
Finalize P2-14. tsc --noEmit e lint já passam. Inclua typecheck no script build e no CI, remova/corrija
tsconfig.app.json e documente a configuração única de TS.
```

---

## P2-15 — Riscos de infraestrutura Docker/Nginx

**Arquivos**
- `docker-compose.yml`
- `docker-compose.dev.yml`
- `frontend/defesa-web/nginx.conf`
- `backend/DefesaCivil.Api/Dockerfile`
- `frontend/defesa-web/Dockerfile`
- `backend/defesa-ia/Dockerfile` (a criar)

**Problema original**
- Postgres exposto em `5432` no host.
- Portainer exposto em `9000/9443` com `/var/run/docker.sock`.
- Sem healthchecks, sem `.dockerignore`, containers rodando como root.
- Nginx sem TLS e sem headers de segurança.
- `UseHttpsRedirection` em container HTTP-only.
- `AllowedHosts: localhost` limita acesso por domínio.

**Estado atual (23/11/2026)**
- Postgres e Portainer já estão publicados apenas em `127.0.0.1` nos dois composes.
- O Postgres tem healthcheck e o backend espera `service_healthy`.
- Portainer continua no profile padrão, com acesso ao `docker.sock`.
- Backend, frontend e agente ainda não têm healthcheck; não há `.dockerignore`; containers rodam como root.
- Nginx continua sem TLS/headers de segurança.
- `Program.cs` ainda chama `UseHttpsRedirection()` (e `UseHsts()` em produção) atrás do proxy HTTP.

**Impacto**
Superfície de ataque maior, builds lentos e comportamento incorreto em produção.

**Correção esperada**
1. Mover Portainer para profile opcional (`profiles: ["tools"]`).
2. Adicionar `.dockerignore`, usuários non-root e healthchecks de backend/frontend/agente.
3. Configurar TLS/headers no Nginx (ou proxy externo).
4. Parametrizar `AllowedHosts` e CORS por ambiente.
5. Reavaliar `UseHttpsRedirection` atrás do proxy.

**Critérios de aceite**
- [x] Postgres não acessível externamente em produção (apenas loopback).
- [ ] Portainer não exposto por padrão.
- [ ] Containers non-root e com healthcheck.
- [ ] HTTPS/headers configurados no edge.
- [ ] Nenhum warning de HTTPS no startup em produção.

**Prompt para o ChatGPT**
```text
Finalize P2-15. Postgres/Portainer já estão em loopback e o Postgres tem healthcheck. Mova o Portainer para
profile opcional, adicione .dockerignore, usuários non-root, healthchecks dos serviços, TLS/security headers no
Nginx e parametrize AllowedHosts/CORS. Reavalie UseHttpsRedirection atrás do proxy.
```

---

## P2-16 — Falta de paginação e limites de consulta

**Arquivos**
- `backend/DefesaCivil.Api/Services/AlertaService.cs:17`
- `backend/DefesaCivil.Api/Services/OcorrenciaService.cs:22`
- `backend/DefesaCivil.Api/Services/EquipeService.cs:17`

**Problema**
Todos os `GetAll` carregam a tabela inteira. As buscas usam `ToLower().Contains` sem índices funcionais. Não há `CancellationToken` nos endpoints.

**Impacto**
Consumo de memória e latência crescem com o volume; buscas ficam lentas.

**Correção esperada**
1. Adicionar paginação (`page`, `pageSize`, total) e limites máximos.
2. Criar índices adequados ou usar `citext`/`ILIKE` com trigram.
3. Propagar `CancellationToken`.
4. Filtrar no servidor em vez de carregar tudo e filtrar no cliente.

**Critérios de aceite**
- [ ] Nenhum endpoint retorna conjunto ilimitado por padrão.
- [ ] Filtros são aplicados no banco.
- [ ] Consultas cancelam quando o cliente desconecta.

**Prompt para o ChatGPT**
```text
Implemente P2-16. Adicione paginação com limite máximo em Alertas/Ocorrências/Equipes, filtros no servidor,
índices apropriados e CancellationToken. Atualize os services e os tipos/serviços do frontend.
```

---

## P2-17 — Sem testes/CI e com código morto

**Arquivos**
- `backend/DefesaCivil.Api.Tests/` (31 testes)
- `backend/defesa-ia/tests/` (a criar)
- `frontend/defesa-web/` (sem testes automatizados)
- `.github/workflows/` (inexistente)
- `frontend/defesa-web/src/components/Equipes/EquipeForm.tsx` (esqueleto)

**Problema original**
Não havia testes (xUnit, Vitest/RTL, pytest) nem CI. Havia duas aplicações Python sobrepostas, uma sem uso e com encoding corrompido. Requirements Python não eram fixados.

**Estado atual (23/11/2026)**
- O backend .NET tem 31 testes (`[Fact]`/`[Theory]`) cobrindo datas UTC, update parcial, protocolo, prioridade, solicitações e inicialização do banco.
- O código Python duplicado foi removido junto com `backend/DefesaIA-api`.
- Não há pipeline de CI, testes de frontend (Vitest/RTL) nem testes do agente Rust.
- `EquipeForm` continua como esqueleto (código morto até o P1-06).

**Impacto**
Regressões silenciosas, baixa confiança para refatorar e builds não reproduzíveis.

**Correção esperada**
1. Criar pipeline CI: build/test .NET, `cargo fmt --check`/`clippy`/`test`, `npm lint`/`tsc`/test.
2. Adicionar testes de frontend nos fluxos críticos.
3. Adicionar testes Rust para regras de risco e contrato de `/monitoramento`.
4. Remover/completar código morto (`EquipeForm`).
5. Atualizar README com o novo agente e setup completo.

**Critérios de aceite**
- [ ] CI executa build/lint/test em PR.
- [ ] Cobertura mínima definida e cumprida nos fluxos críticos.
- [x] Apenas uma aplicação de agente ativa (`backend/defesa-ia`; Python removido).
- [ ] README permite subir o projeto do zero, incluindo o agente.

**Prompt para o ChatGPT**
```text
Finalize P2-17. O backend já tem 31 testes e o Python duplicado foi removido. Crie o pipeline de CI (dotnet,
cargo fmt/clippy/test, npm lint/tsc/test), testes de frontend e testes Rust de risco/contrato, e atualize o README
com o novo serviço defesa-ia.
```

---

## P2-18 — Inconsistências de UX e tema

**Arquivos**
- `frontend/defesa-web/src/pages/AlertasPage.tsx`
- `frontend/defesa-web/src/pages/OcorrenciaPage.tsx`
- `frontend/defesa-web/src/components/Ocorrencias/OcorrenciaForm.tsx`
- `frontend/defesa-web/src/components/Alertas/AlertaList.tsx`
- `frontend/defesa-web/src/components/Layout/Topbar/Topbar.tsx`
- `frontend/defesa-web/src/components/Equipes/EquipeCard.tsx`
- `frontend/defesa-web/src/components/Ocorrencias/OcorrenciaCard.tsx`

**Problema original**
Alertas/Ocorrências fixavam tema escuro (`bg-[#0b1222]`) ignorando o ThemeToggle. O formulário de ocorrência engolia erros sem feedback. `handleChangeStatus` não tinha try/catch. Estados vazios usavam vermelho (pareciam erro). Cards clicáveis não eram acessíveis por teclado.

**Estado atual (23/11/2026)**
- As páginas usam classes `dark:` e o tema claro/escuro funciona.
- `handleChangeStatus` tem try/catch e exibe erro; formulários já mostram feedback de falha.
- Estados vazios e de erro estão diferenciados nas listas.
- Continuam pendentes: badge “AO VIVO” fixo no Topbar, badges fixos da Sidebar (P1-09) e cards `<div onClick>` sem `role`/`tabIndex`/teclado.

**Impacto**
Experiência inconsistente e difícil de operar; elementos clicáveis inacessíveis.

**Correção esperada**
1. Remover ou condicionar o badge “AO VIVO” a dados reais.
2. Resolver badges fixos junto com o P1-09.
3. Transformar cards clicáveis em botões/links acessíveis (foco, Enter/Espaço, aria).
4. Revisar contraste e estados de foco nas telas restantes.

**Critérios de aceite**
- [x] Alternância claro/escuro funciona em todas as telas.
- [x] Toda falha de operação é visível.
- [x] Estados vazios e de erro são distintos.
- [ ] Ações principais são acessíveis por teclado.

**Prompt para o ChatGPT**
```text
Finalize P2-18. Tema e feedback de erro já estão corretos. Remova/condicione o badge AO VIVO, alinhe badges
com dados reais (P1-09) e torne EquipeCard/OcorrenciaCard acessíveis por teclado (role, tabIndex, Enter/Espaço,
foco visível).
```

---

# Plano de correção sugerido

## Fase 0 — Baseline (concluída em 23/11/2026)
- `npx tsc --noEmit` e `npm run lint` passam no frontend.
- Backend .NET com 31 testes automatizados.
- P0-01, P0-02, P0-03, P0-05, P1-12 e P2-13 resolvidos.

## Fase 1 — Bloqueador restante (P0)
- Concluir o agente Rust `backend/defesa-ia` e a integração de monitoramento (P0-04).

## Fase 2 — Segurança e confiabilidade (P1)
- Forwarded headers e rate limit real (P1-08).
- E-mail único/normalizado e perfis (P1-10).
- Refresh token/rotação/revogação (P1-07).
- Erros globais, health e logs (P1-11).
- Formulário e CRUD completo de Equipes (P1-06).
- Remoção de mocks do Dashboard (P1-09).

## Fase 3 — Qualidade (P2)
- Typecheck no build/CI (P2-14).
- Infra Docker/Nginx (P2-15).
- Paginação, índices e `CancellationToken` (P2-16).
- Testes de frontend/Rust e pipeline CI (P2-17).
- Acessibilidade e badges reais (P2-18).

## Sequência sugerida para a semana
1. **Seg:** agente Rust + compose + integração (P0-04).
2. **Ter:** P1-08 + P2-14 + P1-11.
3. **Qua:** P1-10 + P1-07.
4. **Qui:** P1-06 + resíduos de P2-18.
5. **Sex:** P1-09 + QA + documentação.
6. **Semana seguinte:** P2-15, P2-16, P2-17.

---

# Referências rápidas por arquivo

| Arquivo | IDs |
|---|---|
| `backend/DefesaCivil.Api/Program.cs` | P0-01, P1-08, P1-11 |
| `backend/DefesaCivil.Api/Data/AppDbContext.cs` | P0-01, P1-10 |
| `backend/DefesaCivil.Api/Migrations/20260706231538_CriarTabelaOcorrencias.cs` | P0-01 |
| `backend/DefesaCivil.Api/Services/AlertaService.cs` | P0-02 |
| `backend/DefesaCivil.Api/Services/OcorrenciaService.cs` | P0-02, P0-03, P0-05, P1-12, P2-16 |
| `backend/DefesaCivil.Api/Services/EquipeService.cs` | P2-16 |
| `backend/DefesaCivil.Api/Services/DashboardService.cs` | P1-09 |
| `backend/DefesaCivil.Api/Controllers/AuthController.cs` | P1-07, P1-10 |
| `backend/DefesaCivil.Api/Controllers/MonitoramentoController.cs` | P0-04 |
| `backend/DefesaCivil.Api/Controllers/DashboardController.cs` | P1-11 |
| `backend/DefesaCivil.Api/DTOs/Ocorrencia/UpdateOcorrenciaDto.cs` | P0-03, P2-13 |
| `backend/DefesaCivil.Api/DTOs/Ocorrencia/CreateOcorrenciaDto.cs` | P0-05, P2-13 |
| `backend/DefesaCivil.Api/DTOs/Ocorrencia/OcorrenciaResponseDto.cs` | P2-13 |
| `backend/DefesaCivil.Api/DTOs/Alerta/AlertaDtos.cs` | P2-13 |
| `backend/DefesaCivil.Api/Entities/Equipes.cs` | P1-06, P2-13 |
| `backend/defesa-ia/Cargo.toml` | P0-04, P2-17 |
| `backend/defesa-ia/src/config.rs` | P0-04 |
| `backend/defesa-ia/src/domain.rs` | P0-04 |
| `backend/defesa-ia/src/risk.rs` | P0-04, P2-17 |
| `backend/defesa-ia/src/weather.rs` | P0-04 |
| `backend/defesa-ia/src/routes.rs` | P0-04 |
| `backend/defesa-ia/Dockerfile` | P0-04, P2-15 |
| `frontend/defesa-web/src/App.tsx` | P1-06 |
| `frontend/defesa-web/src/components/Equipes/*` | P1-06 |
| `frontend/defesa-web/src/contexts/AuthContext.tsx` | P1-07 |
| `frontend/defesa-web/src/services/api.ts` | P1-07 |
| `frontend/defesa-web/src/routes/PrivateRoute.tsx` | P1-07 |
| `frontend/defesa-web/src/pages/Dashboard.tsx` | P1-09 |
| `frontend/defesa-web/src/pages/AlertasPage.tsx` | P2-18 |
| `frontend/defesa-web/src/pages/OcorrenciaPage.tsx` | P0-03, P2-18 |
| `frontend/defesa-web/src/components/Alertas/AlertaForm.tsx` | P0-02, P2-13 |
| `frontend/defesa-web/src/components/Ocorrencias/OcorrenciaForm.tsx` | P0-02, P0-05, P2-18 |
| `frontend/defesa-web/src/types/ocorrencia.ts` | P2-13 |
| `frontend/defesa-web/src/types/equipe.ts` | P1-06, P2-13 |
| `frontend/defesa-web/package.json` | P2-14 |
| `frontend/defesa-web/tsconfig.app.json` | P2-14 |
| `frontend/defesa-web/nginx.conf` | P1-08, P2-15 |
| `backend/DefesaCivil.Api/appsettings.json` | P0-04 |
| `docker-compose.yml` | P0-04, P1-11, P2-15 |
| `docker-compose.dev.yml` | P0-04, P2-15 |
| `.env.example` | P0-04 |

---

# Decisões

## Tomadas em 23/11/2026
1. **Agente de monitoramento:** Rust/Axum no monorepo, em `backend/defesa-ia`.
2. **Fonte de clima:** Open-Meteo (sem chave), com provider preparado para troca futura.
3. **Escopo do MVP do agente:** clima + risco por cidade; sem LLM/Rig nesta etapa.
4. **Meta da semana:** fechar P0 + P1; P2-15/P2-16/P2-17 ficam para a semana seguinte.
5. **Contrato:** `GET /monitoramento` continua retornando uma lista compatível com o Dashboard (`cidade`, `risco`, ...).

## Ainda pendentes
1. **Autenticação:** manter JWT em `localStorage` ou migrar para cookie `httpOnly` com refresh persistido?
2. **Registro público:** manter aberto, exigir aprovação ou restringir a administradores?
3. **Dados mockados:** remover por completo ou manter atrás de uma flag de demonstração?
4. **Deploy:** TLS será terminado no Nginx do projeto ou em um proxy externo?

---

# Observação final

Esta auditoria é estática. Antes de corrigir, rode:

```bash
cd backend/DefesaCivil.Api && dotnet build && dotnet test
cd backend/defesa-ia && cargo fmt --check && cargo clippy -- -D warnings && cargo test
cd frontend/defesa-web && npm install && npm run lint && npx tsc --noEmit
```

Os resultados podem revelar erros adicionais de compilação/tipagem além dos apontados aqui.
