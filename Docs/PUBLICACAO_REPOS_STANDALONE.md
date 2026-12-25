# Publicação dos repositórios standalone — `rn-app-template` e `modalink-mobile`

> **Handoff:** tudo o que foi preparado para publicar os dois repositórios fora do `defesaERP`, com as configurações de cada repositório, comandos, limpeza do `defesaERP` e atualização do Notion.
>
> **Estado:** os dois projetos já estão prontos, commitados e validados. O código está salvo em **branches de backup no `origin` do `defesaERP`**. Falta apenas criar os repositórios no GitHub e fazer o push (não foi possível autenticar o GitHub CLI nesta máquina).
>
> **Última atualização:** 25/12/2026

---

## 1. TL;DR — o que fazer em casa

| Ordem | Ação | Seção |
|---|---|---|
| 1 | Baixar as branches preparadas do `defesaERP` | [4.1](#41-baixar-as-branches-preparadas) |
| 2 | Criar o repositório `consultorluisdev/rn-app-template` (público, **Template repository**) e fazer push de `main` + tag `v1.0.0` | [4.2](#42-criar-e-publicar-rn-app-template) |
| 3 | Criar o repositório `consultorluisdev/modalink-mobile` (público) e fazer push de `main` | [4.3](#43-criar-e-publicar-modalink-mobile) |
| 4 | Conferir os repositórios e rodar as validações | [4.4](#44-conferir-publicação-e-validações) |
| 5 | Remover as cópias antigas de `templates/rn-app` e `frontend/modalink-mobile` do `defesaERP`, atualizar o guia e os links do Defesa Mobile | [4.5](#45-limpar-o-defesaerp-só-depois-de-publicar) |
| 6 | Apagar as branches de backup do `origin` e locais | [4.5](#45-limpar-o-defesaerp-só-depois-de-publicar) |
| 7 | Atualizar as páginas do Notion | [4.6](#46-atualizar-o-notion) |

**Resumo dos repositórios:**

| Repositório novo | Visibilidade | Configuração especial | Branch de backup no `defesaERP` | Commit |
|---|---|---|---|---|
| `consultorluisdev/rn-app-template` | Público | **Template repository** ligado; tag `v1.0.0` | `template-standalone` | `e74e835` |
| `consultorluisdev/modalink-mobile` | Público | — | `modalink-mobile-split` | `f1535d7` |

---

## 2. Estado atual (o que já está pronto)

### 2.1 Projetos preparados

| Repositório novo | O que contém | Validação já feita |
|---|---|---|
| **`rn-app-template`** | Monorepo com `apps/mobile` (Expo SDK 58 + React Native 0.88), `apps/web` (React 19 + Vite 8 + Tailwind CSS 4), `packages/design-system` (tokens/temas compartilhados), `docs/` (`GUIA_APPS_MOBILE_RN.md` e `DESIGN_SYSTEM.md`), `README.md` completo em PT-BR, banner (`assets/banner.svg`), screenshots reais (`assets/screenshots/`) e licença MIT | `npm run verify` OK (typecheck dos 3 workspaces, Jest 4/4, Vitest 6/6, build web com ~290 kB de JS / ~87 kB gzip); `npm run doctor` 20/20; `npm run build:mobile:web` OK (bundle 3.3 MB) |
| **`modalink-mobile`** | App Expo standalone do ModaLink (49 arquivos), com README atualizado para o repositório próprio (links para `rn-app-template`, sem caminhos internos do `defesaERP`) | `npm install`, `npm run typecheck`, `npx jest --runInBand` (2/2) e `npx expo-doctor` 20/20 |

### 2.2 Onde o código está salvo

**No GitHub (garantido — é o que você leva para casa):**

- `origin/template-standalone` no repositório `consultorluisdev/defesaERP` → commit `e74e835` (árvore do `rn-app-template` final).
- `origin/modalink-mobile-split` no repositório `consultorluisdev/defesaERP` → commit `f1535d7` (árvore do `modalink-mobile` final).
- A branch `main` do `defesaERP` **não foi alterada** (continua em `5150cdd`), a não ser por este documento.
- Essas duas branches são **temporárias**: apague-as depois que os repositórios novos estiverem publicados e validados.

**Nesta máquina (temporário — pode não existir depois):**

- `C:\Users\98868837072\AppData\Local\Temp\opencode\rn-app-template` → branch `main` em `e74e835`, tag anotada `v1.0.0` (`RN App Template v1.0.0`).
- `C:\Users\98868837072\AppData\Local\Temp\opencode\modalink-mobile` → branch `main` em `f1535d7`.
- Scripts auxiliares de screenshot/banner em `C:\Users\98868837072\AppData\Local\Temp\opencode\pw\` — **não são necessários**: banner e screenshots já estão versionados na branch `template-standalone`.

**Cópias antigas no `defesaERP` (mantidas de propósito até publicar):**

- `templates/rn-app/` — template antigo (só mobile, sem web/design system compartilhado).
- `frontend/modalink-mobile/` — base antiga do ModaLink com README apontando para caminhos internos do `defesaERP`.

Não remova essas cópias antes de os dois repositórios novos estarem publicados e validados.

### 2.3 Autenticação no GitHub (situação desta máquina)

- **SSH funciona:** `ssh -T git@github.com` responde `Hi consultorluisdev!` — o push por SSH (`git@github.com:consultorluisdev/...`) está liberado.
- **GitHub CLI (`gh`) não está autenticado:** o `gh` portable fica em `C:\Users\98868837072\AppData\Local\Temp\opencode\gh\bin\gh.exe` (v2.108.0), mas os fluxos de device login (`C869-90F8`, `6258-2D02`, `98AB-E574`) não foram concluídos no GitHub.
- **HTTPS/GCM sem credenciais:** o `git-credential-manager` não tem conta GitHub salva; use SSH (`git@github.com:...`) ou rode `gh auth login` + `gh auth setup-git` em casa.
- Em casa, se o `gh` não estiver autenticado, rode `gh auth login` (ou crie os repositórios pelo site e faça o push por SSH).

---

## 3. Configurações dos repositórios no GitHub

### 3.1 `consultorluisdev/rn-app-template`

| Configuração | Valor |
|---|---|
| Owner | `consultorluisdev` |
| Nome | `rn-app-template` |
| Visibilidade | **Public** |
| Template repository | **Sim** (Settings → *Template repository*, ou `is_template: true` na API) |
| Default branch | `main` |
| Tag | `v1.0.0` (anotada: `RN App Template v1.0.0`) |
| Description | `Template monorepo React Native + Expo + Web (React + Vite + Tailwind CSS 4) com design system compartilhado.` |
| Topics | `expo`, `react-native`, `react`, `vite`, `tailwindcss`, `typescript`, `monorepo`, `design-system`, `template` |
| Homepage | (deixar vazio) |
| Licença | MIT — arquivo `LICENSE` já no repositório (`Copyright (c) 2026 Luis Fernando Lopes`) |
| README | `README.md` na raiz, em PT-BR, com banner, badges, screenshots, arquitetura, getting started, deploy e docs |

### 3.2 `consultorluisdev/modalink-mobile`

| Configuração | Valor |
|---|---|
| Owner | `consultorluisdev` |
| Nome | `modalink-mobile` |
| Visibilidade | **Public** |
| Template repository | Não |
| Default branch | `main` |
| Description | `App mobile do ModaLink ERP (Expo + React Native).` |
| Topics | `modalink`, `expo`, `react-native`, `typescript`, `erp`, `moda` |
| Homepage | (deixar vazio) |
| README | `README.md` na raiz, já standalone |

> **Observação:** já existe o repositório público `consultorluisdev/modalink` (SaaS ModaLink, com backend .NET 8, `frontend/modalink-frontend` e `mobile/modalink-mobile/`). Ele **não foi tocado**. O `modalink-mobile` novo nasce como repositório independente; se depois fizer sentido integrar o app dentro do `modalink`, é só migrar.

### 3.3 Configurações internas dos apps (referência)

**Template `rn-app-template` (marca placeholder):**

| Item | Valor |
|---|---|
| Nome / marca / tagline | `Meu Mobile` · `MEU` + `APP` · `Sua empresa - Cidade/UF` |
| Pacotes | raiz `rn-app-template`; workspaces `@rn-app-template/design-system`, `@rn-app-template/mobile`, `@rn-app-template/web` |
| Paleta base (placeholder) | primária `#FF8000` (hover `#EA580C`); navy `#0B1F3B`; fundo escuro `#07172D`/`#102744`; status: sucesso `#22C55E`, warning `#FACC15`, info `#3B82F6`, erro `#EF4444` |
| Scripts da raiz | `dev:web`, `dev:mobile`, `mobile:web`, `build:web`, `build:mobile:web`, `typecheck`, `test`, `doctor`, `verify` |
| Login demo web | e-mail `demo@meuapp.com` · senha `123456` (qualquer e-mail válido com senha 4+ também entra) |
| Login demo mobile | qualquer usuário/senha (ou em branco) → **Entrar** |
| Env web | `VITE_API_URL` em `apps/web/.env` (modelo em `apps/web/.env.example`) |
| Env mobile | `EXPO_PUBLIC_API_URL` em `apps/mobile/.env` (modelo em `apps/mobile/.env.example`) |
| Tema | chave `app-theme` nas duas plataformas; mobile inicia em `dark`, web em `system` |
| Expo | `name: "Meu Mobile"`, `slug: "meu-mobile"`, package/bundle `com.suaempresa.meumobile` |
| Deploy web | `apps/web/vercel.json`, `apps/web/Dockerfile` (build a partir da raiz do monorepo), `apps/web/nginx.conf` |
| Links que já apontam para o repo novo | README, `docs/*`, link “Ver documentação do template” em `apps/web/src/pages/ReportsPage.tsx` |

**`modalink-mobile`:**

| Item | Valor |
|---|---|
| Nome | `ModaLink` |
| Marca (`APP_BRAND`) | `MODA` + `LINK` |
| Tagline (provisória) | `Gestão de moda, vendas e clientes` |
| Versão | `1.0.0` |
| Slug Expo | `modalink-mobile` |
| Package Android / Bundle iOS | `com.modalink.app` |
| Pacote npm | `modalink-mobile` |
| Chave do tema | `modalink-theme` |
| Repositório | `consultorluisdev/modalink-mobile` |
| Template base | `rn-app-template` (design system laranja do template ainda em uso provisório) |
| Scripts | `start`, `start:tunnel`, `android`, `ios`, `web`, `typecheck`, `test` |
| Validação | `npm run typecheck`, `npx jest --runInBand` (2/2), `npx expo-doctor` (20/20) |

---

## 4. Passo a passo para publicar

### 4.0 Pré-requisitos

- Git com a chave SSH da conta `consultorluisdev` configurada (ou `gh auth login` + `gh auth setup-git` para HTTPS).
- GitHub CLI autenticado (`gh auth login`) — opcional; todas as etapas de criação/edição de repositório também podem ser feitas pelo site.
- Node.js `>= 20.19` e npm (para rodar as validações depois do push).

### 4.1 Baixar as branches preparadas

```powershell
git clone git@github.com:consultorluisdev/defesaERP.git
cd defesaERP
git fetch origin template-standalone modalink-mobile-split
```

Se o `defesaERP` já estiver clonado em casa, basta `git fetch origin` dentro dele.

### 4.2 Criar e publicar `rn-app-template`

**Opção A — GitHub CLI (recomendado se o `gh` estiver autenticado):**

```powershell
gh repo create consultorluisdev/rn-app-template --public --description "Template monorepo React Native + Expo + Web (React + Vite + Tailwind CSS 4) com design system compartilhado."
gh repo edit consultorluisdev/rn-app-template --template --add-topic expo --add-topic react-native --add-topic react --add-topic vite --add-topic tailwindcss --add-topic typescript --add-topic monorepo --add-topic design-system --add-topic template
```

**Opção B — pelo site do GitHub:**

1. Abra `https://github.com/new`.
2. Repository name: `rn-app-template`; marque **Public**; **não** marque README, `.gitignore` nem license; clique em **Create repository**.
3. Em **Settings → General → Template repository**, marque a opção.
4. No bloco **About** (engrenagem), cole a descrição e os topics da seção 3.1.

**Preparar a pasta e fazer o push (igual nas duas opções):**

```powershell
git clone --branch template-standalone --single-branch git@github.com:consultorluisdev/defesaERP.git ../rn-app-template
cd ../rn-app-template
git branch -m template-standalone main
git tag -a v1.0.0 -m "RN App Template v1.0.0"
git remote set-url origin git@github.com:consultorluisdev/rn-app-template.git
git push -u origin main
git push origin v1.0.0
cd ../defesaERP
```

> Se a pasta `../rn-app-template` já existir, escolha outro nome/caminho e ajuste os comandos.

### 4.3 Criar e publicar `modalink-mobile`

**Opção A — GitHub CLI:**

```powershell
gh repo create consultorluisdev/modalink-mobile --public --description "App mobile do ModaLink ERP (Expo + React Native)."
gh repo edit consultorluisdev/modalink-mobile --add-topic modalink --add-topic expo --add-topic react-native --add-topic typescript --add-topic erp --add-topic moda
```

**Opção B — pelo site do GitHub:**

1. `https://github.com/new` → nome `modalink-mobile`; **Public**; sem README/.gitignore/license; **Create repository**.
2. No bloco **About** (engrenagem), cole a descrição e os topics da seção 3.2.

**Preparar a pasta e fazer o push:**

```powershell
git clone --branch modalink-mobile-split --single-branch git@github.com:consultorluisdev/defesaERP.git ../modalink-mobile
cd ../modalink-mobile
git branch -m modalink-mobile-split main
git remote set-url origin git@github.com:consultorluisdev/modalink-mobile.git
git push -u origin main
cd ../defesaERP
```

### 4.4 Conferir publicação e validações

```powershell
git ls-remote git@github.com:consultorluisdev/rn-app-template.git
git ls-remote git@github.com:consultorluisdev/modalink-mobile.git

# Com gh autenticado:
gh api repos/consultorluisdev/rn-app-template --jq '{name: .full_name, template: .is_template, visibility: .visibility, description: .description, topics: .topics}'
gh api repos/consultorluisdev/modalink-mobile --jq '{name: .full_name, visibility: .visibility, description: .description, topics: .topics}'
```

No `rn-app-template`, confira também se a tag aparece em `https://github.com/consultorluisdev/rn-app-template/tags` e se o botão **Use this template** está visível na página do repositório.

Validação local (opcional, mas recomendada):

```powershell
cd ../rn-app-template
npm install
npm run verify
npm run doctor

cd ../modalink-mobile
npm install
npm run typecheck
npx jest --runInBand
npx expo-doctor
```

Resultados esperados: `npm run verify` sem erros (Jest 4/4 + Vitest 6/6 + build web), `expo-doctor` 20/20 nos dois apps e Jest 2/2 no `modalink-mobile`.

> O primeiro clone de cada repositório já traz o `package-lock.json` commitado. Se `npm install` alterar o lockfile, **não commite** sem necessidade.

### 4.5 Limpar o `defesaERP` (só depois de publicar)

Só faça esta etapa depois que os dois repositórios novos estiverem publicados, com push feito e validados.

**1. Remover as cópias antigas do `defesaERP`:**

```powershell
cd ../defesaERP
git switch main
git pull --ff-only
git rm -r templates/rn-app frontend/modalink-mobile
if (Test-Path frontend/modalink-mobile) { Remove-Item -Recurse -Force frontend/modalink-mobile }
if (Test-Path templates/rn-app) { Remove-Item -Recurse -Force templates/rn-app }
```

> O `node_modules` antigo de `frontend/modalink-mobile` é ignorado pelo Git e pode ficar para trás; o `Remove-Item` acima limpa o que sobrar.

**2. Atualizar `Docs/GUIA_APPS_MOBILE_RN.md` para apontar para o novo repositório:**

Substitua o conteúdo do arquivo por este texto (o guia completo agora vive no `rn-app-template`):

```powershell
@'
# Guia — Apps Mobile com React Native + Expo

> O guia completo agora vive no repositório do template: **[rn-app-template](https://github.com/consultorluisdev/rn-app-template)**.

- **Template (monorepo mobile + web + design system):** https://github.com/consultorluisdev/rn-app-template
- **Guia atualizado:** https://github.com/consultorluisdev/rn-app-template/blob/main/docs/GUIA_APPS_MOBILE_RN.md
- **Design System:** https://github.com/consultorluisdev/rn-app-template/blob/main/docs/DESIGN_SYSTEM.md

O **Defesa Mobile** (`frontend/defesa-mobile/`) foi criado antes do monorepo e segue a estrutura própria dele (app Expo isolado). Para novos apps, comece pelo template `rn-app-template`.
'@ | Set-Content -Encoding UTF8 Docs/GUIA_APPS_MOBILE_RN.md
```

> O `Docs/DESIGN_SYSTEM.md` que já existe no `defesaERP` é outro documento (design system do ERP) — **não** o sobrescreva com o design system do template.

**3. Atualizar os links no README do Defesa Mobile** (`frontend/defesa-mobile/README.md`, linhas 251–252):

Antes:

```markdown
- [Template oficial de apps mobile](../../templates/rn-app/README.md)
- [Guia — Apps Mobile React Native + Expo](../../Docs/GUIA_APPS_MOBILE_RN.md)
```

Depois:

```markdown
- [Template oficial de apps mobile — rn-app-template](https://github.com/consultorluisdev/rn-app-template)
- [Guia — Apps Mobile React Native + Expo](https://github.com/consultorluisdev/rn-app-template/blob/main/docs/GUIA_APPS_MOBILE_RN.md)
```

**4. Conferir se sobrou alguma referência antiga** (ignorando este próprio documento):

```powershell
git grep -n "templates/rn-app" -- . ":(exclude)Docs/PUBLICACAO_REPOS_STANDALONE.md"
git grep -n "frontend/modalink-mobile" -- . ":(exclude)Docs/PUBLICACAO_REPOS_STANDALONE.md"
```

Os dois comandos devem voltar vazios.

**5. Commitar e fazer push no `defesaERP`:**

```powershell
git add -A
git commit -m "chore: publica rn-app-template e modalink-mobile em repositórios próprios"
git push
```

**6. Apagar as branches temporárias** (locais e no `origin`) depois de confirmar que os repos novos têm todo o conteúdo:

```powershell
git push origin --delete template-standalone modalink-mobile-split
git branch -D template-standalone modalink-mobile-split
```

Este documento pode ser mantido como registro ou apagado depois da migração concluída.

### 4.6 Atualizar o Notion

Atualizações manuais sugeridas (links das páginas):

- **[Guia — Apps Mobile React Native + Expo](https://app.notion.com/p/43ffa00cbef0811db7e1d7bd0da3df7c):** atualizar o template para o repositório [`rn-app-template`](https://github.com/consultorluisdev/rn-app-template), citar a arquitetura monorepo (`apps/mobile`, `apps/web`, `packages/design-system`), o novo guia (`docs/GUIA_APPS_MOBILE_RN.md`) e o design system (`docs/DESIGN_SYSTEM.md`). Registrar que o `Docs/GUIA_APPS_MOBILE_RN.md` do `defesaERP` virou um ponteiro para o template.
- **[ModaLink Mobile — Progresso](https://app.notion.com/p/440fa00cbef081699708c67185613bbc):** registrar o repositório [`consultorluisdev/modalink-mobile`](https://github.com/consultorluisdev/modalink-mobile) (commit `f1535d7`), status de base standalone criada e que o design system próprio do ModaLink continua pendente. Remover referências a `frontend/modalink-mobile`.
- **[ModaLink Mobile — Arquitetura e Plano (MVP)](https://app.notion.com/p/440fa00cbef081bda25fd31d50e6c97a):** trocar caminhos `frontend/modalink-mobile` pelo repositório `modalink-mobile` e atualizar URLs do GitHub.
- **[Defesa Mobile — Progresso](https://app.notion.com/p/43ffa00cbef0817186f4dba737b09f09):** opcional — registrar que o template virou repositório próprio (`rn-app-template`) e que o README do `defesa-mobile` aponta para ele.
- **[ModaLink ERP](https://app.notion.com/p/3e1fa00cbef081549d0aeb2e04727eb6):** opcional — incluir o link do app mobile, se houver menção ao mobile na página.

---

## 5. Decisões adotadas e pendências

- **Visibilidade:** repositórios públicos (padrão dos demais repositórios da conta `consultorluisdev`).
- **Idioma:** README e documentação do template em PT-BR.
- **Marca do template:** placeholder `Meu Mobile` / `MEU` + `APP` / `Sua empresa - Cidade/UF`; pacotes `@rn-app-template/*`; o README traz o checklist de rebrand.
- **Licença:** MIT adicionada ao template (`Copyright (c) 2026 Luis Fernando Lopes`). Se não quiser licença aberta, remova o `LICENSE` e o badge antes de publicar.
- **Design system:** `packages/design-system` é a fonte única de tokens/temas; o mobile reexporta e o web aplica variáveis CSS `--app-*` com Tailwind CSS 4. Teste de paridade no Jest garante a sincronia.
- **ModaLink — pendência principal:** o design system próprio do ModaLink (paleta, ícones, assets oficiais e tagline oficial) ainda não foi criado; o app usa provisoriamente os tokens/ícones do template (paleta laranja). O README do `modalink-mobile` já registra isso.
- **ModaLink — telas e API:** as telas de domínio (produtos, clientes, vendas, catálogo, CRM) e a integração real com a API do ModaLink continuam pendentes; o app está com as telas de exemplo do template e Login demonstrativo.
- **Repositório `consultorluisdev/modalink`:** já existe (SaaS ModaLink) e não foi alterado. O `modalink-mobile` novo é independente; integração futura é opcional.
- **Template — telas do mobile:** as telas “Item de exemplo”, “Novo Item” e “Mapa” são placeholders descritos na documentação.
- **Notion:** as páginas acima foram criadas/atualizadas nas sessões anteriores; a atualização final dos links depende da publicação dos repositórios.

---

## 6. Checklist final

- [ ] `rn-app-template` criado público, com **Template repository** ligado
- [ ] Descrição e topics do `rn-app-template` aplicados
- [ ] `main` + tag `v1.0.0` enviados para `consultorluisdev/rn-app-template`
- [ ] `modalink-mobile` criado público, com descrição e topics aplicados
- [ ] `main` enviada para `consultorluisdev/modalink-mobile`
- [ ] `git ls-remote` OK nos dois repositórios novos
- [ ] `npm run verify` + `npm run doctor` OK no `rn-app-template`
- [ ] `typecheck` + Jest 2/2 + `expo-doctor` OK no `modalink-mobile`
- [ ] `templates/rn-app` e `frontend/modalink-mobile` removidos do `defesaERP`
- [ ] `Docs/GUIA_APPS_MOBILE_RN.md` atualizado para apontar para o `rn-app-template`
- [ ] Links do `frontend/defesa-mobile/README.md` atualizados
- [ ] Commit + push da limpeza no `defesaERP`
- [ ] Branches `template-standalone` e `modalink-mobile-split` apagadas do `origin` e locais
- [ ] Notion atualizado
- [ ] (Próxima etapa) Design system próprio do ModaLink

---

## 7. Histórico da preparação (para rastrear no Git)

- `5150cdd` (`defesaERP` `main`) — `feat(mobile): base do app ModaLink a partir do template` (cópia antiga em `frontend/modalink-mobile`).
- Branch `template-standalone`:
  - `a81fcfb` — template antigo extraído de `templates/rn-app`;
  - `e74e835` — `feat: template monorepo React Native + Expo + Web com design system compartilhado` (versão final; 106 arquivos; tag local `v1.0.0` no repo temporário — recriar a tag ao publicar, como na seção 4.2).
- Branch `modalink-mobile-split`:
  - `e6ee821` — `feat(mobile): base do app ModaLink a partir do template`;
  - `f1535d7` — `docs: README standalone do ModaLink Mobile`.
- Repos temporários desta máquina (podem ser apagados com segurança após o push dos repos novos):
  - `C:\Users\98868837072\AppData\Local\Temp\opencode\rn-app-template`
  - `C:\Users\98868837072\AppData\Local\Temp\opencode\modalink-mobile`
