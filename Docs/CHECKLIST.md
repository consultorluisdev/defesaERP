# Checklist de Fechamento — DefesaERP

> **Atualizado em 16/12/2026.** Esta é a lista vigente para o próximo plantão. O checklist antigo foi preservado abaixo apenas como referência histórica; seus status não foram revalidados.

## Evidência mais recente

- Backend: build passou durante os testes; **78/79 testes passaram**. Falhou o teste de inicialização de banco SQLite legado.
- Frontend: `npm run build` passou; `npm run lint` e `npx tsc --noEmit` falharam em `design-system/index.ts` e `design-system/spacing/tokens.ts`.
- Rust: `cargo fmt --check` apontou diferenças; `cargo clippy` e `cargo test` não compilam por erros de schema OpenAPI.
- Deploy: configuração atual não comprova homologação nem produção. `render.yaml` não declara frontend nem agente Rust.

## Bloqueadores para fechar

- [ ] Corrigir o TypeScript e passar lint, type-check e build.
- [ ] Corrigir o agente Rust; passar format, clippy e testes.
- [ ] Corrigir o teste de banco legado; passar toda a suíte .NET.
- [ ] Validar migrações em PostgreSQL novo e existente, preservando dados.
- [ ] Confirmar fluxo ponta a ponta dos módulos operacionais e persistência após restart.
- [ ] Trocar dados simulados do Dashboard/Radar por dados reais ou rotulá-los explicitamente como demonstração.
- [ ] Integrar e testar agente Rust → API → frontend, incluindo indisponibilidade/timeout.

## Antes de homologação/produção

- [ ] Definir política de cadastro, perfis/permissões, e-mail único e ciclo de refresh/revogação.
- [ ] Verificar forwarded headers e rate limit atrás dos proxies; restringir CORS às origens finais.
- [ ] Implementar health/readiness que valide banco e dependências; padronizar erros e logs.
- [ ] Configurar frontend, API, agente e banco no deploy; definir `VITE_API_URL` e secrets no ambiente.
- [ ] Confirmar HTTPS, persistência de banco, backup automatizado e restauração testada.
- [ ] Executar smoke test em homologação e registrar aprovação/pendências.

## Critério de pronto

- [ ] `dotnet build` e `dotnet test -c Release` sem falhas.
- [ ] `npm run lint`, `npx tsc --noEmit` e `npm run build` sem falhas.
- [ ] `cargo fmt --check`, `cargo clippy --locked -- -D warnings` e `cargo test --locked` sem falhas.
- [ ] Nenhum dado simulado é apresentado como dado operacional real.
- [ ] Fluxos críticos, autenticação, monitoramento, restart e restauração foram verificados em homologação.

---

## Checklist legado (histórico; não usar como status atual)

## 📋 Geral / Infraestrutura

- [ ] **README principal** descrever arquitetura, stack, setup local e como contribuir
- [ ] **.gitignore** completo (incluir `appsettings.*.local.json`, `.env`, `venv/`, `__pycache__/`)
- [ ] **docker-compose.yml** com health checks nos serviços (postgres, backend, frontend)
- [ ] **Portainer** opcional ou movido para perfil separado (profiles no compose)
- [ ] **CI/CD** (GitHub Actions: build, test, lint, deploy)

## 🗄️ Backend (.NET 8 / ASP.NET Core)

### Segurança

- [ ] **Remover secrets do código** — JWT Key e passwords devem vir de variáveis de ambiente/user secrets
- [ ] **appsettings.json** genérico (sem credenciais reais); usar `appsettings.Development.json` + `User Secrets`
- [ ] **Senha do PostgreSQL** configurável via variável de ambiente (`POSTGRES_PASSWORD`)
- [ ] **CORS** configurado com origens dinâmicas (via config/ENV), não hardcoded (`localhost:3000`)
- [ ] **Rate limiting** nos endpoints de auth (login/register) para evitar brute force
- [ ] **Refresh token** — JWT atual tem expiração de 30 min, mas sem refresh token

### Arquitetura & Código

- [ ] **Separar responsabilidades** — `Program.cs` está com lógica de startup + wait database + tudo inline
- [ ] **Criar repositórios/Service layer** — controllers acessam `DbContext` diretamente
- [ ] **Exception handling middleware** global (try/catch genérico nos controllers hoje)
- [ ] **Validação de input** com FluentValidation ou DataAnnotations + filtro de validação
- [ ] **Health checks** — endpoint `/health` para o Docker/compose
- [ ] **Serilog ou ILogger** estruturado (hoje usa `Console.WriteLine`)
- [x] **Migrations PostgreSQL** — `Database.Migrate()` no startup e migration `AddSolicitacoes` criada.
- [ ] **SQLite de desenvolvimento** — ainda usa `EnsureCreated()` + upgrades idempotentes; avaliar migrations SQLite para os próximos módulos.
- [ ] **DTOs de response** (hoje retorna `Ok(token)` direto sem envelope padronizado)
- [ ] **Modelo User** — adicionar campos: Nome, Role, Ativo, DataCriacao, etc.

### Testes

- [ ] **Projeto de teste unitário** (xUnit) para `TokenService` e `AuthService`
- [x] **Projeto de teste de integração** para controllers com WebApplicationFactory + banco de teste — implementado para **Solicitações** (15 testes)

## 🧭 Backend — Status dos Módulos (01/12/2026)

### ✅ Concluído

- [x] **Solicitações** — CRUD completo em `/api/Solicitacoes`
  - Entidade, DTOs, service e controller protegido com `[Authorize]`
  - Protocolo único `SOL-{timestamp}-{guid}` com índice único e retry
  - `CreatedAt`/`UpdatedAt` em UTC; enums persistidos e retornados como string
  - Migration PostgreSQL `AddSolicitacoes`
  - SQLite de desenvolvimento atualizado com `CREATE TABLE IF NOT EXISTS` + índices, sem apagar dados
  - 56 testes aprovados (todos os módulos): Solicitações, Vistorias, Abrigos, Viaturas, Alerta, Auth, Dashboard, Equipes, Ocorrência, Ordenação, Protocolo, Database, DateTime UTC
  - Build Release: **0 erros / 0 avisos**

### 🎯 Próximo plantão — Vistorias

- [ ] Entidade `Vistoria` + enums `TipoVistoria`, `StatusVistoria`, `PrioridadeVistoria`
- [ ] `DbSet<Vistoria>` + índice único em `Protocolo` + enums como string
- [ ] DTOs de criação, atualização e resposta
- [ ] `VistoriaService` com listagem ordenada, busca por ID, criação, update e delete
- [ ] Protocolo único gerado no servidor; status inicial `Agendada`
- [ ] `CreatedAt`/`UpdatedAt` em UTC
- [ ] Controller `/api/Vistorias` com `[Authorize]`
- [ ] Migration PostgreSQL `AddVistorias`
- [ ] Upgrade idempotente do SQLite de desenvolvimento
- [ ] Testes de criação, validação, 404, update e delete
- [ ] Campos específicos: `dataAgendamento` e `dataRealizacao`

### 📋 Depois de Vistorias

- [ ] **Abrigos** — expandir a entidade atual (endereço, bairro, cidade, ocupação, status, responsável, telefone, observações) + DTOs, service, controller e migration
- [ ] **Viaturas** — CRUD + migration (prefixo, modelo, marca, placa, tipo, status, km, manutenção, responsável, base)
- [ ] **Riscos** — CRUD + migration (título, tipo, nível, status, cidade, bairro, coordenadas, data, descrição, responsável)
- [ ] **Relatórios** — definir se o backend só guarda metadados ou também gera PDF/CSV/XLSX
- [ ] **Análises** — endpoints de agregação usando ocorrências, equipes e alertas
- [ ] **Perfis** — roles/permissões (hoje `User` não tem role)
- [ ] **Configurações** — persistência das configurações geral/notificações/segurança/sistema
- [ ] **Monitoramento/Radar/IA Predict** — depende do serviço Rust `defesa-ia`; hoje `/api/Monitoramento` retorna 502
- [ ] Integrar os services mock do frontend (`abrigoService`, `viaturaService`, `riscoService`, `relatorioService`, `analiseService`, `perfilService`, `configuracaoService`) aos endpoints reais
- [ ] Ajustar os tipos de ID no frontend (`string` vs `number`) ao integrar os módulos que hoje usam mock

### 🗓️ Meta da semana — tudo menos testes

- [ ] Fechar todos os módulos operacionais (Vistorias, Abrigos, Viaturas, Riscos, Configurações, Relatórios e Análises)
- [ ] Perfis/roles e permissões
- [ ] Relatórios em PDF/CSV/XLSX
- [ ] Monitoramento real
- [ ] IA Predict / Radar
- [ ] Paginação e filtros server-side
- [ ] Tratamento global de erros
- [ ] Deploy PostgreSQL
- [ ] Integração do frontend com as APIs reais
- [ ] Testes automatizados ficam para a etapa seguinte

**Dependências externas**

- Serviço Rust `defesa-ia` para IA Predict/Radar
- Biblioteca e layout para geração de PDF/XLSX
- API/chave de clima para monitoramento real
- Matriz de permissões para Perfis/roles

### 🚫 Guardrails

- **Agente Rust `defesa-ia`:** não apagar, mover ou alterar. Está em outro perfil/máquina e fora do escopo deste workspace. Caminho a confirmar com o Luís.
- **Serviço `defesa-ia`:** é dependência externa do Monitoramento/Radar/IA Predict; qualquer mudança precisa de confirmação.
- **Banco de desenvolvimento:** não apagar `defesa-dev.db` nem os dados existentes.

### 🤝 Fluxo combinado

- [ ] Você codifica o módulo
- [ ] Eu reviso contrato, validação, EF, migration, respostas HTTP e testes
- [ ] Eu corrijo os pontos encontrados
- [ ] Rodo `dotnet build -c Release` e `dotnet test -c Release` sem parar a API da 8080

### ⚠️ Observações do ambiente

- [ ] Subir a API com o build novo para carregar `/api/Solicitacoes` (a instância anterior foi encerrada)
- [ ] `/api/Monitoramento` retorna 502 enquanto `defesa-ia:8000` não existir; o Dashboard trata como indisponível. Definir fallback local ou aguardar o serviço Rust

## 🧾 Notas de Revisão do Backend — 12/08/2026

### Corrigido nesta revisão

- [x] **Rate limiting** nos endpoints de auth (`/Auth/login`, `/Auth/register`, `/Auth/refresh`) — 5 req/min por IP (429)
- [x] **`Dashboard` sem `[AllowAnonymous]`** — agora exige token (frontend já envia via `api.ts`)
- [x] **JWT com lifetime curto** (30 min) + **refresh token** (7 dias) em `/api/Auth/refresh` (stateless, sem tabela)
- [x] **HttpClient com timeout** de 10s no `MonitoramentoController` (antes podia pendurar)
- [x] **Usuário dedicado `defesa` no Postgres** (prod compose) — senha obrigatória via `${POSTGRES_PASSWORD:?}`; volume existente precisa ser recriado (`docker compose down -v`)
- [x] **`Jwt:Key` e senha do DB fora do código** — ENV obrigatório (startup falha se ausente)
- [x] **CORS via config**, `AllowedHosts` restrito, **HSTS/HTTPS**, **compilação 0 erros/0 warnings**
- [x] **EquipesController/EquipeService** corrigidos e `EquipeService` no DI
- [x] **Warnings de nulidade** eliminados (`OcorrenciaService`, `EquipeService`, `DashboardService`)
- [x] **DashboardService**: comparações de status corrigidas para as constantes reais — antes retornava sempre 0/vazio
- [x] **UpdateOcorrenciaDto**: update parcial preserva valor existente (`dto.X ?? ocorrencia.X`)

### Pendências conhecidas

- [ ] **FRONTEND — implementar fluxo de refresh token no Axios (PRÓXIMA NOITE)**
  - Login já recebe `{ token, refreshToken }`, mas o frontend ignora o `refreshToken` (`AuthContext.tsx`)
  - Access token agora expira em 30 min → usuário será deslogado sem renovação
  - Fazer: guardar `refreshToken`, interceptor no Axios para tentar `/Auth/refresh` ao receber 401 e repetir a requisição original
- [ ] **Refresh token stateless** — sem revogação/rotação persistida; para controle real, criar tabela `RefreshTokens` + migração
- [x] **Migration `AddSolicitacoes`** criada para PostgreSQL; o SQLite de desenvolvimento recebeu a tabela via SQL idempotente no startup, sem apagar dados.
- [ ] **Demais tabelas** — `EnsureCreated()` ainda não altera tabelas existentes; aplicar o mesmo padrão ou migrations SQLite conforme os próximos módulos.

### Pontos de atenção levantados

- [ ] **JWT Key hardcoded** como fallback em `Program.cs:30` e `TokenServices.cs:20` — mover 100% para ENV/user secrets
- [ ] **Namespaces misturados** — `DefesaERP.*` (Equipes) vs `DefesaCivil.Api.*`; padronizar
- [x] **Protocolo de Solicitações** — gerado no servidor com timestamp + GUID, índice único e retry (sem `Count() + 1`).
- [ ] **Protocolo de Ocorrências** — `GerarNumeroProtocolo` ainda usa `Count() + 1`; corrigir com sequence/retry.
- [ ] **Dados mock** no DashboardService (cidades, equipes, clima) — falta integrar com `DefesaIA-api`
- [ ] **`AuthController.Register`** recebe senha no campo `PasswordHash` — renomear para `Password`
- [x] **Testes de Solicitações** — 15 testes xUnit cobrindo criação, validação, 404, update, delete, protocolo único e ordenação. + 56 testes integration em todo o backend (ver status dos módulos).
- [ ] **Testes dos demais módulos** — Ocorrências, Alertas, Equipes, Vistorias etc.

## 🐍 Monitoramento API (Python/FastAPI)

- [ ] **requirements.txt** ou `pyproject.toml` com dependências fixadas
- [ ] **Usar dados reais** da OpenWeatherMap (hoje retorna dados mockados/hardcoded)
- [ ] **Async/await** consistente (FastAPI suporta nativamente)
- [ ] **Tratamento de erros** HTTP padronizado
- [ ] **Health check** endpoint
- [ ] **Logging** estruturado
- [ ] **Testes** com pytest + httpx

## 🎨 Frontend (React + TypeScript + Vite)

### Qualidade de Código

- [ ] **TypeScript estrito** — revisar `any` soltos e tipos faltantes
- [ ] **Componentes modulares** — `Dashboard.tsx` parece muito grande; quebrar em sub-componentes
- [ ] **Variáveis de ambiente** — `VITE_API_URL` já configurada, verificar uso consistente
- [ ] **Pasta "Siderbar"** — corrigir typo para `Sidebar`
- [ ] **Arquivo `Layout.cs`** dentro de `components/Layout/Siderbar/` — parece arquivo acidental, remover e verificar impactos

### Funcionalidades

- [ ] **Logout** funcional (hoje limpa localStorage mas não invalida token no backend)
- [ ] **Tratamento de erro 401** global (interceptor Axios já redireciona, mas sem feedback ao usuário)
- [ ] **Loading states** em todas as páginas (Login, Register, Dashboard)
- [ ] **Toast/notificações** para sucesso/erro de operações
- [ ] **Responsividade** — testar mobile (sidebar, tabelas, gráficos)
- [ ] **Página 404** personalizada

### Testes

- [ ] **Testes unitários** com Vitest para hooks, contextos e utils
- [ ] **Testes de componente** com Testing Library para páginas principais (Login, Dashboard)
- [ ] **Configurar Vitest** no projeto (hoje não existe)

## 🗃️ Banco de Dados (PostgreSQL)

- [ ] ** Migrations** — usar `dotnet ef migrations` em vez de `EnsureCreated()`
- [ ] **Seed data** — usuário admin inicial, cidades, configurações
- [ ] **Índices** em colunas de busca (Email na tabela Users)
- [ ] **Backup automático** — script ou volume separado para dumps
- [ ] **Migração de dados reais** — planejar transição de mock para dados reais de monitoramento

## 🐳 Docker

- [ ] **Health checks** em todos os serviços no docker-compose
- [ ] **Perfis (profiles)** no compose para serviços opcionais (portainer)
- [ ] **Volumes nomeados** — postgres já tem; verificar se precisa de mais
- [ ] **Dockerfile multi-stage** para produção no frontend (Nginx em vez de Vite dev server)
- [ ] **`depends_on`** com condition: service_healthy

## 🔍 Observabilidade

- [ ] **Logging estruturado** (Serilog no backend, structlog no Python)
- [ ] **Métricas** — Prometheus + dotnet counters / OpenTelemetry
- [ ] **Tracing** — OpenTelemetry distribuído entre .NET e Python
- [ ] **Dashboards** — Grafana ou Portainer monitoring

## 📦 Extras (futuro)

- [ ] **CRUD de usuários** (admin gerenciar usuários)
- [ ] **CRUD de cidades/monitoramento** (configurar quais cidades monitorar)
- [ ] **Alertas/notificações** (email, WhatsApp, push) para condições críticas
- [ ] **Histórico de eventos** — tabela de logs de monitoramento com timeline
- [ ] **Relatórios** exportáveis (PDF, CSV)
- [ ] **Multi-tenancy** (defesas civis de várias cidades/estados)
