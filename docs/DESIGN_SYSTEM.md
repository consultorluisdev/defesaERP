# Design System — RN App Template

> Fonte única de verdade para o visual do monorepo: **mobile (React Native + Expo)** e **web (React + Vite + Tailwind CSS 4)** consomem os mesmos tokens, temas e regras.

---

## 1. Princípios

1. **Token primeiro** — nenhuma cor, raio, sombra ou tamanho de fonte solto no meio da tela. Tudo vem de `@rn-app-template/design-system` (ou dos utilitários gerados a partir dele).
2. **Semântica acima de paleta crua** — componentes usam cores semânticas (`t.colors.card`, `t.colors.text`, `bg-card`, `text-ink`) para que claro/escuro funcionem sem `if` espalhado pelo código.
3. **Uma fonte para duas plataformas** — mobile e web não têm cópias da paleta; o pacote `packages/design-system` é a única fonte.
4. **Paridade testada** — um teste automatizado garante que tokens, `token.json` e temas não saiam de sincronia.
5. **Acessibilidade e toque confortável** — contraste adequado nos dois temas, alvos de toque de 44–52dp+ e `accessibilityLabel` em ações icônicas.

---

## 2. Onde tudo vive

```text
packages/design-system/
├── package.json          # @rn-app-template/design-system (exports)
├── token.json            # espelho dos tokens principais (paridade)
└── src/
    ├── tokens.ts         # paleta crua, tipografia, spacing, radius, shadows, boxShadows
    ├── theme.ts          # cores semânticas light/dark + resolveThemeMode()
    ├── css.ts            # CSS_VAR_BY_KEY + cssVariablesFor()
    └── index.ts          # reexporta tudo
```

| Import | Conteúdo |
|---|---|
| `@rn-app-template/design-system` | Tudo (tokens, temas, helpers CSS e tipos) |
| `@rn-app-template/design-system/tokens` | `colors`, `typography`, `spacing`, `radius`, `shadows`, `boxShadows` e tipos |
| `@rn-app-template/design-system/theme` | `lightThemeColors`, `darkThemeColors`, `semanticThemes`, `resolveThemeMode`, tipos `ThemeMode`, `ResolvedTheme`, `ThemeColors` |
| `@rn-app-template/design-system/css` | `CSS_VAR_BY_KEY`, `cssVariablesFor(theme)` |
| `@rn-app-template/design-system/token.json` | `token.json` (espelho dos tokens canônicos) |

No mobile, `apps/mobile/src/design-system/` reexporta o pacote e adapta o hook `useAppTheme` ao React Native. No web, `apps/web/src/index.css` mapeia as variáveis `--app-*` para utilitários do Tailwind CSS 4.

---

## 3. Tokens

Arquivo: `packages/design-system/src/tokens.ts`.

### 3.1 Cores

**Paleta principal e superfícies**

| Token | Valor | Uso |
|---|---|---|
| `colors.primary.50` → `950` | `#FFF7ED` … `#431407` | Escala laranja da marca (principal em `500`) |
| `colors.primary.500` | `#FF8000` | Ação primária, aba ativa, destaques |
| `colors.primary.600` | `#EA580C` | Hover/estado pressionado, fim dos gradientes |
| `colors.primary.700` | `#C2410C` | `primaryDark` no tema claro |
| `colors.primaryDark.DEFAULT` | `#0B1F3B` | Navy da marca |
| `colors.primaryDark.soft` | `#102744` | Cards/superfícies no escuro |
| `colors.primaryDark.deep` | `#07172D` | Fundo no escuro |
| `colors.background.default` | `#F8FAFC` | Fundo no claro |
| `colors.background.paper` | `#FFFFFF` | Superfície/cards no claro |
| `colors.background.muted` | `#F1F5F9` | Áreas suaves no claro |
| `colors.dark.background` | `#07172D` | Fundo no escuro |
| `colors.dark.surface` | `#06152A` | Barra inferior/superfície no escuro |
| `colors.dark.card` / `paper` | `#102744` | Cards no escuro |
| `colors.border` | `#E2E8F0` | Bordas no claro |
| `colors.divider` | `#F1F5F9` | Divisores no claro |

**Cores de status**

| Token | Valor | Uso |
|---|---|---|
| `colors.success.500` | `#22C55E` | Sucesso, confirmação, positivo |
| `colors.warning.500` | `#FACC15` | Atenção, pendência |
| `colors.info.500` | `#3B82F6` | Informação, em andamento |
| `colors.error.500` | `#EF4444` | Erro, urgente, destrutivo |

Também existem escalas completas para `amber`, `success`, `info`, `warning`, `error`, `slate` (50–950) e `zinc` (50–950). Cores canônicas usadas no teste de paridade: `slate.700 #334155`, `zinc.200 #E5E7EB`, `primary.500 #FF8000`, `primaryDark #0B1F3B`, `success.500 #22C55E`, `info.500 #3B82F6`, `warning.500 #FACC15`, `error.500 #EF4444`.

### 3.2 Tipografia — Plus Jakarta Sans

| Token | Família (mobile) | Uso |
|---|---|---|
| `typography.fontFamily.base` | `PlusJakartaSans_400Regular` | Textos corridos |
| `typography.fontFamily.medium` | `PlusJakartaSans_500Medium` | Labels, abas inativas |
| `typography.fontFamily.semibold` | `PlusJakartaSans_600SemiBold` | Destaques leves |
| `typography.fontFamily.bold` | `PlusJakartaSans_700Bold` | Títulos pequenos, botões |
| `typography.fontFamily.extrabold` | `PlusJakartaSans_800ExtraBold` | Títulos grandes, números |
| `typography.fontFamily.monospace` | `monospace` | Código/valores técnicos |

Tamanhos (`typography.fontSize`): `xs` 12, `sm` 14, `md` 16, `lg` 18, `xl` 20, `2xl` 24, `3xl` 30, `4xl` 36, `5xl` 40, `6xl` 48.  
Pesos (`typography.fontWeight`): `100` a `900`.  
Altura de linha (`lineHeight`): `none` 1, `tight` 1.25, `snug` 1.375, `normal` 1.5, `relaxed` 1.625, `loose` 2.  
Espaçamento entre letras (`letterSpacing`): `-0.05` a `0.1`.

> **Regra no mobile:** nunca use `fontWeight` do React Native com fonte customizada — ele é ignorado. Use sempre `fontFamily: t.typography.fontFamily.bold` (ou `semibold`, `extrabold`, …). No web, a fonte é carregada via Google Fonts e aplicada por `--font-sans`; use as classes `font-medium`, `font-bold`, `font-extrabold` normalmente.

### 3.3 Espaçamento

| Token semântico | Valor (dp/px) | | Escala numérica | Valores |
|---|---|---|---|---|
| `spacing.xs` | 4 | | `0`, `1`, `2` | 0, 4, 8 |
| `spacing.sm` | 8 | | `3`, `4`, `5` | 12, 16, 20 |
| `spacing.md` | 12 | | `6`, `8`, `10` | 24, 32, 40 |
| `spacing.lg` / `base` | 16 | | `12`, `16` | 48, 64 |
| `spacing.xl` | 24 | | `20`, `24` | 80, 96 |
| `spacing.2xl` | 32 | | | |
| `spacing.3xl` | 48 | | | |

### 3.4 Raios

`radius`: `none` 0 · `sm` 4 · `md` 8 · `lg` 12 · `xl` 16 · `full` 999.

Cards e botões grandes usam cantos generosos (16–24 no mobile via `borderRadius` / `rounded-2xl` no web) para o visual moderno da marca.

### 3.5 Sombras

| Token mobile (`shadows.*`) | Equivalente CSS (`boxShadows.*`) |
|---|---|
| `sm` — offset 0/1, opacity 0.06, radius 2, elevation 1 | `0 1px 2px rgba(0, 0, 0, 0.06)` |
| `md` — offset 0/4, opacity 0.10, radius 8, elevation 4 | `0 4px 8px rgba(0, 0, 0, 0.10)` |
| `lg` — offset 0/10, opacity 0.12, radius 16, elevation 8 | `0 10px 16px rgba(0, 0, 0, 0.12)` |
| `xl` — offset 0/20, opacity 0.14, radius 28, elevation 16 | `0 20px 28px rgba(0, 0, 0, 0.14)` |

No web, `cssVariablesFor()` gera `--app-shadow-sm|md|lg|xl` e o Tailwind expõe `shadow-soft` (sm), `shadow-card` (md) e `shadow-float` (lg).

---

## 4. Temas semânticos

Arquivo: `packages/design-system/src/theme.ts`.

- `ThemeMode = 'light' | 'dark' | 'system'`
- `ResolvedTheme = 'light' | 'dark'`
- `resolveThemeMode(mode, systemScheme)` resolve `system` conforme a preferência do sistema operacional/navegador.

### 4.1 Cores semânticas

| Chave (`ThemeColors`) | Variável CSS | Tema claro | Tema escuro |
|---|---|---|---|
| `background` | `--app-bg` | `#F8FAFC` | `#07172D` |
| `surface` | `--app-surface` | `#FFFFFF` | `#06152A` |
| `card` | `--app-card` | `#FFFFFF` | `#102744` |
| `paper` | `--app-paper` | `#FFFFFF` | `#102744` |
| `muted` | `--app-muted` | `#F1F5F9` | `#06152A` |
| `text` | `--app-text` | `#020617` | `#F8FAFC` |
| `textMuted` | `--app-text-muted` | `#64748B` | `#94A3B8` |
| `textInverse` | `--app-text-inverse` | `#FFFFFF` | `#020617` |
| `primary` | `--app-primary` | `#FF8000` | `#FF8000` |
| `primaryDark` | `--app-primary-dark` | `#C2410C` | `#0B1F3B` |
| `primarySoft` | `--app-primary-soft` | `#FFF7ED` | `#431407` |
| `success` | `--app-success` | `#22C55E` | `#22C55E` |
| `info` | `--app-info` | `#3B82F6` | `#3B82F6` |
| `warning` | `--app-warning` | `#FACC15` | `#FACC15` |
| `error` | `--app-error` | `#EF4444` | `#EF4444` |
| `border` | `--app-border` | `#E2E8F0` | `#1E293B` |
| `divider` | `--app-divider` | `#F1F5F9` | `#102744` |

Sombras geradas: `--app-shadow-sm`, `--app-shadow-md`, `--app-shadow-lg`, `--app-shadow-xl`.

### 4.2 Persistência e padrões

| Plataforma | Armazenamento | Chave | Modo inicial (sem preferência salva) |
|---|---|---|---|
| Mobile | AsyncStorage (Zustand `persist`) | `app-theme` | `dark` |
| Web | `localStorage` | `app-theme` | `system` |

A chave é a mesma nas duas plataformas (dentro de cada app). Para trocar o padrão do mobile, ajuste `mode: "dark"` em `apps/mobile/src/store/themeStore.ts`; para o web, o fallback de `readStoredTheme()` em `apps/web/src/theme/theme.ts`.

---

## 5. Consumo no mobile (React Native)

```tsx
import { useTheme } from '../components/ui/ThemeProvider';

export function Exemplo() {
  const t = useTheme();
  return (
    <View style={{ backgroundColor: t.colors.card, borderRadius: t.radius.lg, ...t.shadows.md }}>
      <Text style={{ color: t.colors.text, fontFamily: t.typography.fontFamily.bold }}>
        Título
      </Text>
      <Text style={{ color: t.colors.textMuted, fontFamily: t.typography.fontFamily.base, fontSize: t.typography.fontSize.sm }}>
        Descrição
      </Text>
    </View>
  );
}
```

- `ThemeProvider` (`src/components/ui/ThemeProvider.tsx`) lê `useThemeStore().mode`, resolve o tema com `useAppTheme(mode)` e entrega `AppTheme` (`mode`, `colors`, `typography`, `spacing`, `radius`, `shadows`) via contexto.
- `useAppTheme` (em `src/design-system/theme.ts`) usa `useColorScheme()` do React Native para resolver `system`.
- `RootNavigation` aplica o tema ao `NavigationContainer` e ajusta o `StatusBar` (`light`/`dark`).
- `ThemeSelector` renderiza os três botões (Claro / Escuro / Sistema) e chama `setMode`.
- `apps/mobile/src/design-system/tokens.ts` e `theme.ts` são finas camadas de reexportação/adaptação do pacote compartilhado — **não duplique tokens ali**.

---

## 6. Consumo no web (React + Vite + Tailwind CSS 4)

Fluxo:

1. `apps/web/src/main.tsx` chama `applyTheme(resolveTheme(readStoredTheme(), getSystemTheme()))` antes do primeiro render.
2. `applyTheme()` (`src/theme/theme.ts`) usa `cssVariablesFor(theme)` do pacote e injeta cada variável `--app-*` em `document.documentElement`, além de atualizar `data-theme`, `color-scheme` e a meta `theme-color`.
3. `ThemeProvider` mantém `mode` (`light | dark | system`), escuta `prefers-color-scheme: dark` e persiste a escolha em `localStorage` (`app-theme`).
4. `src/index.css` importa o Tailwind e declara `@theme inline` ligando variáveis a utilitários:

| Utilitário Tailwind | Variável | Utilitário Tailwind | Variável |
|---|---|---|---|
| `bg-canvas` / `text-canvas` | `--app-bg` | `text-ink` | `--app-text` |
| `bg-surface` | `--app-surface` | `text-ink-muted` | `--app-text-muted` |
| `bg-card` | `--app-card` | `text-ink-inverse` | `--app-text-inverse` |
| `bg-paper` | `--app-paper` | `bg-brand` / `text-brand` | `--app-primary` |
| `bg-muted` | `--app-muted` | `bg-brand-dark` / `text-brand-dark` | `--app-primary-dark` |
| `border-line` | `--app-border` | `bg-brand-soft` | `--app-primary-soft` |
| `divide-line-soft` | `--app-divider` | `text-success` / `bg-success` | `--app-success` |
| `text-info` / `bg-info` | `--app-info` | `text-danger` / `bg-danger` | `--app-error` |
| `text-warning` / `bg-warning` | `--app-warning` | `shadow-soft` / `shadow-card` / `shadow-float` | `--app-shadow-sm` / `md` / `lg` |

Exemplo de componente:

```tsx
<section className="rounded-2xl border border-line bg-card p-6 shadow-soft">
  <h2 className="text-lg font-bold text-ink">Receita mensal</h2>
  <p className="mt-0.5 text-sm text-ink-muted">Evolução ao longo do ano.</p>
  <button className="bg-brand text-white hover:bg-brand-dark">Novo item</button>
</section>
```

Recursos extras em `apps/web/src/index.css`: animações `animate-fade-up`, `animate-fade-in`, `animate-scale-in` (com `delay-1`…`delay-4`), `.bg-grid` e `.scrollbar-thin`, além de `prefers-reduced-motion`.

> O `index.html` tem um script inline que lê `localStorage['app-theme']` antes do React montar para evitar flash de tema. Os fallbacks de `--app-*` em `:root` também ficam nesse CSS — atualize-os ao trocar a paleta.

---

## 7. Testes e paridade

- **Mobile:** `apps/mobile/src/design-system/__tests__/parity.test.ts` (Jest) valida:
  1. A paleta principal (`CANON`) contra `colors`;
  2. Que `packages/design-system/token.json` espelha os tokens do pacote;
  3. Os raios canônicos (4 / 8 / 12 / 16 / 999);
  4. Que os temas semânticos e `themes.light/dark` usam a paleta compartilhada.
- **Web:** `apps/web/src/theme/theme.test.ts` valida reconhecimento de modos e resolução de `system`; `apps/web/src/lib/format.test.ts` cobre formatadores.
- **Typecheck:** os três workspaces são checados com `npm run typecheck` na raiz.

**Ao alterar tokens:**

1. Atualize `packages/design-system/src/tokens.ts`.
2. Se o token for canônico, atualize `packages/design-system/token.json` e o `CANON` de `parity.test.ts`.
3. Se afetar cores semânticas, atualize `packages/design-system/src/theme.ts` (e `apps/web/src/index.css` como fallback).
4. Rode `npm test` e `npm run typecheck`.

---

## 8. Componentes

### 8.1 Kit mobile (`apps/mobile/src/components/ui`)

| Componente | Para que serve |
|---|---|
| `Avatar` | Iniciais do usuário em círculo, com tamanho configurável |
| `Badge` | Selo de status com tons (`label`, `tone`) |
| `BottomNavigation` | Barra de abas customizada com safe area (`useSafeAreaInsets`) |
| `Button` | Botão com variantes (`primary`, `secondary`, `ghost`, `danger`), tamanhos, loading e ícones |
| `Card` | Superfície elevada com borda e raio do tema |
| `EmptyState` / `ErrorState` | Estados vazios e de erro padronizados |
| `FilterButton` | Chip de filtro selecionável |
| `Header` | Cabeçalho de tela com título/subtítulo e ações |
| `Input` | Campo com label, ícones e suporte a senha |
| `Loading` | Indicador de carregamento centralizado |
| `Modal` | Overlay modal com cartão e fechamento |
| `ProgressSteps` | Indicador de etapas (ex.: formulário em 4 passos) |
| `SearchInput` | Campo de busca com ícone e limpeza |
| `StatusIndicator` | Ponto/indicador de status colorido |
| `ThemeProvider` / `useTheme` | Contexto do tema resolvido |
| `ThemeSelector` | Alternador Claro / Escuro / Sistema |

### 8.2 Componentes web (`apps/web/src/components`)

| Componente | Para que serve |
|---|---|
| `Brand` / `BrandMark` | Marca textual (`MEU` + `APP` na cor primária) e símbolo SVG |
| `Sidebar` | Navegação lateral fixa no desktop / drawer no mobile, cartão e menu do usuário |
| `Topbar` | Cabeçalho sticky com busca, `ThemeSelector`, notificações e avatar |
| `ThemeSelector` | Variantes `compact` (ícones) e `cards` (Configurações) |
| `Badge` | Selo com tons `success`, `warning`, `info`, `danger`, `neutral`, `brand` |
| `StatCard` | Card de indicador com variação, ícone e sparkline |
| `Sparkline` | Mini gráfico SVG de linha/área |
| `RevenueChart` | Gráfico de barras de receita com destaque no último mês e tooltip |
| `GoalCard` | Card de meta com anel de progresso (donut) |

Páginas: `LoginPage`, `DashboardPage`, `ItemsPage`, `ReportsPage`, `SettingsPage`. O roteamento é feito por estado em `App.tsx` (`PageId` em `src/types/nav.ts`) — troque por `react-router` se precisar de URLs próprias.

### 8.3 Regras de ouro

- Sempre estilize com tokens semânticos (`useTheme()` no mobile, utilitários `--app-*` no web).
- **Safe area sempre:** barras/rodapés usam `useSafeAreaInsets()` — nunca deixe botões clicáveis embaixo da barra de gestos.
- **Alvo de toque confortável:** mínimo ~44–52dp (`minHeight: 52` nas abas).
- **Acessibilidade:** `accessibilityLabel`, `accessibilityRole="button"` e `aria-label`/`:focus-visible` no web.
- **Fontes:** mobile via `fontFamily` (nunca `fontWeight`); web via `--font-sans` (Plus Jakarta Sans).
- **Estados de tela:** todo dado remoto deve prever `loading`, `error` e `empty`.
- **Sem números mágicos:** reutilize `spacing`, `radius`, `fontSize` e os componentes do kit.

---

## 9. Checklist de rebrand

> Faça isso no começo do projeto. Leva minutos e evita dívida visual.

- [ ] **Paleta** — atualize `packages/design-system/src/tokens.ts`. Se mudar tokens canônicos, atualize `packages/design-system/token.json` e `CANON` em `apps/mobile/src/design-system/__tests__/parity.test.ts`.
- [ ] **Fallbacks CSS** — ajuste os valores em `:root` de `apps/web/src/index.css` e a meta `theme-color` em `apps/web/index.html` e em `applyTheme()` (`apps/web/src/theme/theme.ts`).
- [ ] **Identidade** — `apps/mobile/src/config/app.ts` (`APP_NAME`, `APP_BRAND`, `APP_TAGLINE`, `APP_VERSION`) e `apps/web/src/config/app.ts`.
- [ ] **HTML do web** — `<title>` e `meta description` em `apps/web/index.html`.
- [ ] **Expo** — `apps/mobile/app.json`: `name`, `slug`, `android.package`, `ios.bundleIdentifier`, ícones e splash em `apps/mobile/assets/`.
- [ ] **Marca visual** — `apps/web/public/favicon.svg`, `BrandMark` em `apps/web/src/components/Brand.tsx`, cores de gradiente fixas (ex.: login, `GoalCard`) e o banner em `assets/banner.svg`.
- [ ] **Pacotes** — renomeie `rn-app-template` e `@rn-app-template/*` em todos os `package.json` e imports; rode `npm install` para atualizar o lockfile.
- [ ] **Chave de tema (opcional)** — se quiser uma chave por app, troque `app-theme` em `apps/mobile/src/store/themeStore.ts`, `apps/web/src/theme/theme.ts` e no script inline de `apps/web/index.html`.
- [ ] **Modo inicial (opcional)** — mobile: `themeStore.ts`; web: fallback de `readStoredTheme()`.
- [ ] **Dados demo** — `apps/web/src/data/demo.ts`, `apps/web/src/store/auth.ts` e mocks das telas mobile.
- [ ] **README/banner** — atualize nome, links e screenshots.
- [ ] **Validação** — `npm run verify` e `npm run doctor` sem erros.

---

## 10. Adicionando um token novo

1. Defina o valor em `packages/design-system/src/tokens.ts` (e exporte o tipo se necessário).
2. Se for um token canônico, espelhe em `token.json` e cubra no teste de paridade.
3. Se for uma cor semântica:
   - adicione a chave em `ThemeColors` e nos dois temas (`lightThemeColors` / `darkThemeColors`) em `src/theme.ts`;
   - mapeie a variável CSS em `CSS_VAR_BY_KEY` (`src/css.ts`) e nos fallbacks de `apps/web/src/index.css`;
   - exponha o utilitário em `@theme inline` (`apps/web/src/index.css`).
4. Use o token nos componentes (nunca o valor cru).
5. Rode `npm run typecheck` e `npm test`.

---

## 11. Referências

- [Guia — Apps Mobile com React Native + Expo](GUIA_APPS_MOBILE_RN.md)
- [README do repositório](../README.md)
- [README do app mobile](../apps/mobile/README.md)
