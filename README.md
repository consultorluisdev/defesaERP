<p align="center">
  <img src="assets/banner.svg" alt="RN App Template — mobile Expo + web React/Vite com design system compartilhado" width="100%" />
</p>

<p align="center">
  <a href="https://docs.expo.dev"><img src="https://img.shields.io/badge/Expo-SDK%2058-000000?logo=expo&logoColor=white" alt="Expo SDK 58" /></a>
  <a href="https://reactnative.dev"><img src="https://img.shields.io/badge/React%20Native-0.88-61DAFB?logo=react&logoColor=0B1F3B" alt="React Native 0.88" /></a>
  <a href="https://react.dev"><img src="https://img.shields.io/badge/React-19.3-61DAFB?logo=react&logoColor=0B1F3B" alt="React 19" /></a>
  <a href="https://vite.dev"><img src="https://img.shields.io/badge/Vite-8.4-646CFF?logo=vite&logoColor=white" alt="Vite 8" /></a>
  <a href="https://tailwindcss.com"><img src="https://img.shields.io/badge/Tailwind%20CSS-4.3-06B6D4?logo=tailwindcss&logoColor=white" alt="Tailwind CSS 4" /></a>
  <a href="https://www.typescriptlang.org"><img src="https://img.shields.io/badge/TypeScript-6.0-3178C6?logo=typescript&logoColor=white" alt="TypeScript 6" /></a>
  <a href="https://nodejs.org"><img src="https://img.shields.io/badge/Node.js-%E2%89%A520.19-5FA04E?logo=nodedotjs&logoColor=white" alt="Node.js >= 20.19" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/licen%C3%A7a-MIT-22C55E" alt="Licença MIT" /></a>
</p>

<h1 align="center">RN App Template</h1>

<p align="center">
  <strong>Um código, todas as plataformas.</strong><br />
  Template monorepo para criar apps <strong>mobile (React Native + Expo)</strong> e <strong>web (React + Vite + Tailwind CSS)</strong><br />
  com um <strong>design system compartilhado de verdade</strong> — tokens, temas e componentes na mesma fonte.
</p>

<p align="center">
  <a href="#-destaques">Destaques</a> ·
  <a href="#-screenshots">Screenshots</a> ·
  <a href="#-arquitetura">Arquitetura</a> ·
  <a href="#-começando">Começando</a> ·
  <a href="#-design-system-em-30-segundos">Design system</a> ·
  <a href="#-criando-seu-app-a-partir-do-template">Criar app</a> ·
  <a href="#-build-e-deploy">Deploy</a> ·
  <a href="#-documentação">Documentação</a>
</p>

---

## ✨ Destaques

- **Monorepo com npm workspaces** — `apps/mobile`, `apps/web` e `packages/design-system` no mesmo repositório, com scripts únicos na raiz.
- **Design system fonte única** — cores, tipografia, espaçamento, raios e sombras definidos uma vez em `packages/design-system` e consumidos pelo mobile (React Native) e pelo web (variáveis CSS + Tailwind CSS 4).
- **Tema claro, escuro e sistema** — persistido na chave `app-theme`, sem flash de tema errado no carregamento do web.
- **Mobile pronto para evoluir** — Expo SDK 58, React Native 0.88, React Navigation 7 (Stack + Bottom Tabs), kit com 16 componentes, safe area na barra inferior, `expo-secure-store` para o token e cliente HTTP com `ApiError`.
- **Web moderna** — React 19, Vite 8, Tailwind CSS 4, login demo, dashboard com gráficos, tabela com busca, exportação CSV, relatórios e configurações.
- **Qualidade automatizada** — TypeScript estrito nos 3 workspaces, teste de paridade dos tokens, testes de tema e formatadores, `expo-doctor` 20/20 e builds de produção validados.
- **Deploy facilitado** — `vercel.json`, `Dockerfile` multi-stage + `nginx.conf` para o web e export web do Expo para o mobile.

---

## 📸 Screenshots

> Capturas reais do app de demonstração rodando (dados fictícios).

<p align="center">
  <img src="assets/screenshots/web-dashboard-light.png" alt="Dashboard web no tema claro" width="900" />
  <br />
  <sub>Web · dashboard no tema claro</sub>
</p>

<table>
  <tr>
    <td width="33.33%"><img src="assets/screenshots/web-login.png" alt="Tela de login do web" /></td>
    <td width="33.33%"><img src="assets/screenshots/web-dashboard-dark.png" alt="Dashboard web no tema escuro" /></td>
    <td width="33.33%"><img src="assets/screenshots/web-items.png" alt="Página de itens do web" /></td>
  </tr>
  <tr>
    <td align="center"><sub>Login demo</sub></td>
    <td align="center"><sub>Dashboard · tema escuro</sub></td>
    <td align="center"><sub>Itens · busca e status</sub></td>
  </tr>
</table>

<p align="center">
  <img src="assets/screenshots/mobile-login.png" alt="Login do app mobile" width="260" />
  &nbsp;&nbsp;&nbsp;
  <img src="assets/screenshots/mobile-home.png" alt="Home do app mobile" width="260" />
  <br />
  <sub>Mobile · login e home (Expo Web em viewport de celular, tema escuro)</sub>
</p>

---

## 🧱 Arquitetura

```text
rn-app-template/
├── apps/
│   ├── mobile/                 # Expo SDK 58 + React Native 0.88 (Android, iOS e Web)
│   │   ├── src/
│   │   │   ├── components/ui/  # kit de componentes (Avatar, Button, Card, ...)
│   │   │   ├── config/app.ts   # nome, marca, tagline e versão
│   │   │   ├── design-system/  # reexporta tokens/tema do pacote + teste de paridade
│   │   │   ├── navigation/     # Stack (Login → Main → ItemDetails) + Bottom Tabs
│   │   │   ├── screens/        # Login, Home, Items, NewItem, Map, Profile, ItemDetails
│   │   │   ├── services/api.ts # cliente HTTP + token no SecureStore
│   │   │   └── store/          # themeStore (Zustand + AsyncStorage)
│   │   ├── app.json            # nome, slug, package Android, bundle iOS, ícones
│   │   └── package.json
│   └── web/                    # React 19 + Vite 8 + Tailwind CSS 4
│       ├── src/
│       │   ├── components/     # Brand, Sidebar, Topbar, StatCard, RevenueChart, ...
│       │   ├── pages/          # Login, Dashboard, Items, Reports, Settings
│       │   ├── theme/          # ThemeProvider + applyTheme (variáveis CSS)
│       │   ├── services/api.ts # cliente HTTP com Bearer token
│       │   ├── store/auth.ts   # sessão demo
│       │   └── data/demo.ts    # dados de demonstração
│       ├── Dockerfile          # build multi-stage a partir da raiz do monorepo
│       ├── nginx.conf
│       └── vercel.json
├── packages/
│   └── design-system/          # @rn-app-template/design-system (fonte única)
│       ├── src/tokens.ts       # cores, tipografia, spacing, radius, shadows
│       ├── src/theme.ts        # temas semânticos light/dark + resolveThemeMode
│       ├── src/css.ts          # cssVariablesFor() → --app-*
│       └── token.json          # espelho dos tokens principais (paridade)
├── docs/                       # guia do mobile + documentação do design system
├── assets/                     # banner e screenshots usados no README
└── package.json                # workspaces + scripts da raiz
```

**Como o design system flui:**

```text
packages/design-system  (tokens.ts + token.json + theme.ts + css.ts)
        │
        ├──► apps/mobile  →  useAppTheme() → useTheme() → componentes React Native
        │
        └──► apps/web     →  cssVariablesFor() → --app-* → @theme inline (Tailwind CSS 4)
```

Nenhuma cor, raio ou sombra é duplicada: mobile e web leem a mesma fonte, e o teste de paridade garante que `token.json` e a paleta continuem sincronizados.

---

## 🚀 Começando

**Pré-requisitos:** Node.js `>= 20.19`, npm `>= 10` e, para testar no celular, o **Expo Go** instalado.

```bash
# 1. Clone o template (ou use o botão "Use this template" no GitHub)
git clone https://github.com/consultorluisdev/rn-app-template meu-app
cd meu-app

# 2. Instale todas as dependências do monorepo
npm install

# 3. Rode o web (React + Vite) → http://localhost:5173
npm run dev:web

# 4. Rode o mobile (Expo) → QR code; teclas: w (web), a (Android), i (iOS)
npm run dev:mobile
```

**Login demo do web:** e-mail `demo@meuapp.com` · senha `123456`.  
Qualquer e-mail válido com senha de 4+ caracteres também entra no modo demonstração.

**Login demo do mobile:** preencha qualquer usuário/senha (ou deixe em branco) e toque em **Entrar**.

### Variáveis de ambiente

| App | Arquivo | Variável | Exemplo |
|---|---|---|---|
| Web | `apps/web/.env` | `VITE_API_URL` | `http://localhost:5000/api` |
| Mobile | `apps/mobile/.env` | `EXPO_PUBLIC_API_URL` | `http://192.168.0.10:5000/api` |

Os modelos ficam versionados em `.env.example`. Para testar no celular físico, use o IP da sua máquina (não `localhost`). Reinicie o servidor após alterar o `.env`.

### Scripts da raiz

| Comando | O que faz |
|---|---|
| `npm run dev:web` | Sobe o app web em modo desenvolvimento (`http://localhost:5173`) |
| `npm run dev:mobile` | Sobe o Expo Dev Server (QR code, Android, iOS, web) |
| `npm run mobile:web` | Abre o app mobile no navegador via Expo (`http://localhost:8081`) |
| `npm run build:web` | Typecheck + build de produção do web em `apps/web/dist` |
| `npm run build:mobile:web` | Export web do app Expo em `apps/mobile/dist` |
| `npm run typecheck` | Typecheck dos 3 workspaces (design system, mobile e web) |
| `npm test` | Testes do mobile (Jest) e do web (Vitest) |
| `npm run doctor` | Roda o `expo-doctor` no app mobile |
| `npm run verify` | `typecheck` + `test` + `build:web` (validação completa) |

Cada workspace também tem scripts próprios (ex.: `npm run start -w @rn-app-template/mobile` ou `npm run test -w @rn-app-template/web`).

---

## 🎨 Design system em 30 segundos

**Mobile** — tokens semânticos via `useTheme()`:

```tsx
import { useTheme } from '../components/ui/ThemeProvider';

const t = useTheme();

<View style={{ backgroundColor: t.colors.card, borderRadius: t.radius.lg, ...t.shadows.md }}>
  <Text style={{ color: t.colors.text, fontFamily: t.typography.fontFamily.bold }}>Olá</Text>
</View>
```

**Web** — as variáveis `--app-*` viram utilitários do Tailwind CSS 4:

```css
/* apps/web/src/index.css */
@theme inline {
  --color-canvas: var(--app-bg);
  --color-ink: var(--app-text);
  --color-brand: var(--app-primary);
  --font-sans: "Plus Jakarta Sans", ui-sans-serif, system-ui, sans-serif;
}
```

```tsx
<h1 className="text-ink font-extrabold">Visão geral</h1>
<button className="bg-brand text-white hover:bg-brand-dark">Novo item</button>
```

> Tokens, tabela de cores, variáveis CSS, componentes e checklist de rebrand: **[docs/DESIGN_SYSTEM.md](docs/DESIGN_SYSTEM.md)**.

---

## 📱 Mobile — o que vem pronto

- **Navegação tipada:**
  ```text
  RootNavigator (Stack)
  ├── Login              (demo — nav.replace('Main'))
  ├── Main               (MainTabs)
  │   ├── Home           (cards de resumo + lista de exemplo)
  │   ├── Items          (lista de itens)
  │   ├── NewItem        (placeholder com ProgressSteps)
  │   ├── Map            (placeholder com EmptyState)
  │   └── Profile        (perfil + ThemeSelector)
  └── ItemDetails        (params: { id: string })
  ```
- **Kit de UI (16 componentes):** `Avatar`, `Badge`, `BottomNavigation`, `Button`, `Card`, `EmptyState`/`ErrorState`, `FilterButton`, `Header`, `Input`, `Loading`, `Modal`, `ProgressSteps`, `SearchInput`, `StatusIndicator`, `ThemeProvider`, `ThemeSelector`.
- **Tema:** claro, escuro e sistema com `ThemeProvider`, `ThemeSelector` e persistência em `app-theme` (Zustand + AsyncStorage). O padrão inicial é `dark` — ajuste em `apps/mobile/src/store/themeStore.ts`.
- **API:** `apps/mobile/src/services/api.ts` exporta `api.get/post/put/delete`, `ApiError`, `getToken`, `setToken` e `clearToken` (token em `expo-secure-store`).
- **Multiplataforma:** Android, iOS e Web com o mesmo código (`npm run mobile:web`).
- **As telas são placeholders de exemplo** — troque os mocks pelo domínio do seu app.

Detalhes de arquitetura, boas práticas e passo a passo: **[docs/GUIA_APPS_MOBILE_RN.md](docs/GUIA_APPS_MOBILE_RN.md)**.

---

## 💻 Web — o que vem pronto

- **Páginas:** Login demo, Dashboard (indicadores, gráfico de receita, meta, pedidos recentes, checklist), Itens (busca, status e barras de estoque/vendas), Relatórios (gráfico, canais e top itens) e Configurações (aparência, conta, API e stack).
- **Layout responsivo:** sidebar fixa no desktop e drawer no mobile, topbar com busca, notificações, seletor de tema e avatar.
- **Tema:** claro, escuro e sistema; `ThemeProvider` aplica `cssVariablesFor()` e salva a preferência em `localStorage` (`app-theme`). Um script inline no `index.html` evita flash de tema.
- **Exportação CSV** dos pedidos recentes direto no navegador.
- **API:** `apps/web/src/services/api.ts` espelha o cliente do mobile (Bearer token, `ApiError`, `tokenStorage`).
- **Dados demo:** `apps/web/src/data/demo.ts` e `apps/web/src/store/auth.ts` — substitua pelos seus endpoints.

---

## 🏗️ Criando seu app a partir do template

1. No GitHub, clique em **Use this template → Create a new repository** (ou clone e apague o histórico remoto).
2. Rode `npm install` na raiz.
3. Faça o rebrand (enquanto o app ainda é pequeno, dói menos):
   - [ ] Paleta em `packages/design-system/src/tokens.ts` + `token.json` + `CANON` do teste de paridade (e fallbacks em `apps/web/src/index.css`);
   - [ ] Identidade em `apps/mobile/src/config/app.ts`, `apps/web/src/config/app.ts` e `apps/web/index.html`;
   - [ ] `apps/mobile/app.json` (`name`, `slug`, `android.package`, `ios.bundleIdentifier` e ícones);
   - [ ] Ícones/splash em `apps/mobile/assets/`, favicon e marca em `apps/web/public/favicon.svg` e `apps/web/src/components/Brand.tsx`;
   - [ ] Nomes dos pacotes `@rn-app-template/*` → `@seu-app/*` (busca e substituição no monorepo) e títulos dos READMEs;
   - [ ] Dados e telas de demonstração (`apps/web/src/data/demo.ts`, `apps/web/src/pages/*`, `apps/mobile/src/screens/*`).
4. Rode `npm run verify` e `npm run doctor`.
5. Comece pelo domínio: Login real → Home → listas → detalhes, trocando os mocks por chamadas à sua API.

Checklist completo de rebrand: **[docs/DESIGN_SYSTEM.md#-checklist-de-rebrand](docs/DESIGN_SYSTEM.md#-checklist-de-rebrand)**.

---

## 🚢 Build e deploy

### Web — Vercel

1. Importe o repositório na Vercel.
2. **Root Directory:** `apps/web` (o `vercel.json` já define build, saída `dist` e rewrites de SPA).
3. Variável de ambiente: `VITE_API_URL` (ex.: `https://api.suaempresa.com`).

### Web — Docker

O `Dockerfile` builda a partir da raiz do monorepo (para acessar o workspace do design system):

```bash
docker build -f apps/web/Dockerfile -t meu-app-web .
docker run -p 8080:80 meu-app-web
```

`VITE_API_URL` é embutida em tempo de build (`--build-arg VITE_API_URL=/api`). O `nginx.conf` faz fallback de SPA e encaminha `/api/` para `http://backend:8080/api/` — ajuste o upstream conforme o seu compose.

### Mobile

- **Web do Expo:** `npm run build:mobile:web` gera os arquivos estáticos em `apps/mobile/dist`.
- **Nativo (Android/iOS):** configure o EAS Build no workspace `apps/mobile` (`cd apps/mobile && npx eas-cli build:configure` e depois `npx eas-cli build`) ou gere os projetos nativos localmente com `npx expo prebuild`. Antes de publicar, atualize `app.json` com o package/bundle id definitivo.

---

## ✅ Qualidade

| Verificação | Comando | Resultado de referência |
|---|---|---|
| Typecheck (design system + mobile + web) | `npm run typecheck` | OK |
| Testes | `npm test` | Jest 4/4 (paridade dos tokens) + Vitest 6/6 (tema e formatadores) |
| Saúde do projeto Expo | `npm run doctor` | 20/20 checks |
| Build de produção do web | `npm run build:web` | `dist` com ~290 kB de JS (~87 kB gzip) |
| Export web do mobile | `npm run build:mobile:web` | OK |
| Validação completa | `npm run verify` | typecheck + testes + build web |

---

## 📚 Documentação

- **[Guia — Apps Mobile com React Native + Expo](docs/GUIA_APPS_MOBILE_RN.md)** — filosofia, estrutura, navegação, API, testes, builds e checklist para novos apps.
- **[Design System](docs/DESIGN_SYSTEM.md)** — tokens, temas, variáveis CSS, componentes, regras e checklist de rebrand.
- **[README do app mobile](apps/mobile/README.md)** — comandos rápidos do workspace Expo.

---

## 🤝 Créditos e licença

Feito para poupar semanas de setup — use como base para os seus projetos, adapte a identidade e evolua o design system conforme a sua marca. Se este template te ajudar, deixa uma ⭐!

Distribuído sob a licença **[MIT](LICENSE)**.
