# Guia — Apps Mobile com React Native + Expo

> Playbook para criar novos apps mobile com a estrutura, o design system e a qualidade do **RN App Template**.
> Base: **Expo SDK 58 / React Native 0.88 / React 19 / TypeScript 6**, dentro de um monorepo com web (React + Vite + Tailwind CSS 4) e design system compartilhado.
> Template pronto: **este repositório** — app mobile em [`apps/mobile`](../apps/mobile), pacote de tokens em [`packages/design-system`](../packages/design-system) e web em [`apps/web`](../apps/web).

---

## 1. Filosofia

- **Um app por sistema**, com identidade própria (nome, marca, package/bundle id e paleta) — o ERP/web fica separado e o app consome a API dele.
- **Design system primeiro**: tokens canônicos + tema claro/escuro + componentes reutilizáveis. Nada de cor/tamanho solto no meio da tela.
- **Multiplataforma de verdade**: Android, iOS e Web com o mesmo código (React Native + Expo).
- **Entregas pequenas e commitadas**: typecheck + testes OK → commit → push. Sempre.
- **Seguro por padrão**: token de sessão em `expo-secure-store` (nunca AsyncStorage), URL da API em variável de ambiente e nenhum segredo versionado.

---

## 2. Stack oficial

| Camada | Tecnologia | Versão de referência |
|---|---|---|
| Framework mobile | Expo (managed) | `~58.1.4` (SDK 58) |
| Runtime | React Native | `0.88.2` (New Architecture) |
| UI | React | `19.3.0` |
| Linguagem | TypeScript | `~6.0.3` |
| Navegação | React Navigation (native-stack + bottom-tabs) | `^7.x` |
| Estado global | Zustand | `^5.1.0` |
| Persistência local | `@react-native-async-storage/async-storage` | `2.2.0` |
| Token seguro | `expo-secure-store` | `~58.0.4` |
| Ícones | `lucide-react-native` + `react-native-svg` | `^1.94.0` / `15.16.0` |
| Fonte | Plus Jakarta Sans (`@expo-google-fonts/plus-jakarta-sans` + `expo-font`) | `^0.4.2` |
| Safe area | `react-native-safe-area-context` | `~5.11.1` |
| Web do Expo | `react-dom` + `react-native-web` + `@expo/metro-runtime` | — |
| Testes mobile | Jest + `jest-expo` + `@types/jest` | `~30.5.2` / `~58.0.17` |
| Status bar | `expo-status-bar` | `~58.0.6` |
| Web (do monorepo) | React 19 + Vite 8 + Tailwind CSS 4 + Vitest 5 | `19.3.0` / `^8.4.6` / `^4.3.5` / `^5.1.2` |
| Monorepo | npm workspaces (`apps/*`, `packages/*`) | Node `>= 20.19` |

Para adicionar pacotes nativos, rode dentro de `apps/mobile` (ou via workspace) e prefira `npx expo install`, que casa a versão com o SDK:

```bash
cd apps/mobile
npx expo install expo-font expo-status-bar react-native-safe-area-context react-native-screens react-native-svg
npx expo install @react-native-async-storage/async-storage expo-secure-store
npx expo install react-dom react-native-web @expo/metro-runtime
npx expo install jest-expo jest @types/jest -- --save-dev
npm install @expo-google-fonts/plus-jakarta-sans lucide-react-native zustand
npm install @react-navigation/native @react-navigation/native-stack @react-navigation/bottom-tabs
```

Para dependências de web/design system a partir da raiz: `npm install <pacote> -w @rn-app-template/web` (ou `-w @rn-app-template/mobile`).

---

## 3. Estrutura do monorepo

```text
rn-app-template/
├── package.json                     # workspaces + scripts raiz (dev:web, dev:mobile, typecheck, test, ...)
├── apps/
│   ├── mobile/
│   │   ├── app.json                 # nome, slug, package/bundle id, plugins (expo-font)
│   │   ├── package.json             # @rn-app-template/mobile — scripts: start, web, typecheck, test, doctor
│   │   ├── tsconfig.json            # extends expo/tsconfig.base, strict, resolveJsonModule, types: ["jest"]
│   │   ├── .env.example             # EXPO_PUBLIC_API_URL
│   │   ├── assets/                  # ícone, splash, adaptive icon
│   │   └── src/
│   │       ├── App.tsx              # carrega fontes (useFonts) + SafeAreaProvider + RootNavigator
│   │       ├── config/app.ts        # APP_NAME, APP_BRAND, APP_TAGLINE, APP_VERSION
│   │       ├── design-system/
│   │       │   ├── index.ts         # reexporta tokens/theme
│   │       │   ├── tokens.ts        # reexporta @rn-app-template/design-system
│   │       │   ├── theme.ts         # adapta useAppTheme/useColorScheme + reexporta tipos
│   │       │   └── __tests__/parity.test.ts
│   │       ├── components/ui/       # kit de componentes reutilizáveis (ver seção 5)
│   │       ├── navigation/
│   │       │   ├── types.ts         # RootStackParamList / MainTabParamList
│   │       │   ├── RootNavigation.tsx # Stack: Login → Main → ItemDetails (+ StatusBar por tema)
│   │       │   └── MainTabs.tsx     # Bottom Tabs com BottomNavigation custom
│   │       ├── screens/             # uma tela por arquivo: *Screen.tsx
│   │       ├── store/               # Zustand stores (themeStore.ts)
│   │       └── services/            # api.ts (cliente HTTP + SecureStore)
│   └── web/                         # React + Vite + Tailwind (ver docs/DESIGN_SYSTEM.md)
├── packages/
│   └── design-system/               # @rn-app-template/design-system — fonte única dos tokens e temas
├── docs/
│   ├── GUIA_APPS_MOBILE_RN.md       # este guia
│   └── DESIGN_SYSTEM.md             # tokens, temas, CSS vars, componentes, rebrand
└── assets/                          # banner e screenshots do README
```

**Regras de nomenclatura**
- Pastas em minúsculo (`navigation/`, `screens/`, `store/`).
- Componentes e telas em PascalCase (`Button.tsx`, `HomeScreen.tsx`).
- Telas terminam com `Screen`; navegadores com `Navigation`/`Tabs`.
- Um componente por arquivo, export nomeado (`export function Button`).

---

## 4. Design system

Os tokens vivem em **`packages/design-system`** e são consumidos por mobile e web — detalhes completos (paleta, temas, variáveis CSS, componentes e checklist de rebrand) em **[DESIGN_SYSTEM.md](DESIGN_SYSTEM.md)**.

Resumo para o mobile:

- **Cores principais:** `primary.500 #FF8000`, `primaryDark #0B1F3B`, `dark.background #07172D`, `dark.surface #06152A`, `dark.card #102744`, `success #22C55E`, `warning #FACC15`, `error #EF4444`, `info #3B82F6`.
- **Tipografia:** Plus Jakarta Sans (pesos 400–800). **Nunca use `fontWeight` no RN com fonte customizada** — use `fontFamily: t.typography.fontFamily.bold` etc.
- **Espaçamento:** `xs` 4, `sm` 8, `md` 12, `lg`/`base` 16, `xl` 24, `2xl` 32, `3xl` 48 (+ escala numérica 0–24).
- **Raios:** `sm` 4, `md` 8, `lg` 12, `xl` 16, `full` 999.
- **Sombras:** `sm`, `md`, `lg`, `xl` (com `elevation` para Android, conforme `t.shadows.*`).
- **Tema claro/escuro/sistema:** `theme.ts` usa `lightThemeColors`/`darkThemeColors` do pacote; `useAppTheme(mode)` resolve `system` via `useColorScheme`. Acesso nas telas: `const t = useTheme();`.
- **Persistência:** `store/themeStore.ts` (Zustand `persist` + AsyncStorage, chave `app-theme`). Modo inicial: `dark`.
- **Teste de paridade:** `src/design-system/__tests__/parity.test.ts` garante que o pacote compartilhado, `token.json` e os temas continuam iguais à referência. **Todo app novo deve manter esse teste passando.**

---

## 5. Componentes UI (`apps/mobile/src/components/ui`)

Kit base (16 componentes):
`Avatar`, `Badge`, `BottomNavigation`, `Button`, `Card`, `EmptyState` (e `ErrorState`), `FilterButton`, `Header`, `Input`, `Loading`, `Modal`, `ProgressSteps`, `SearchInput`, `StatusIndicator`, `ThemeProvider` (com `useTheme`), `ThemeSelector`.

**Regras de ouro dos componentes**
- Sempre estilizar com `useTheme()` (tokens), salvo cores de status específicas.
- **Safe area sempre**: barras/rodapés usam `useSafeAreaInsets()` — `height: base + insets.bottom` e `paddingBottom: insets.bottom`. Nunca deixar botão clicável embaixo da barra de gestos ou dos 3 botões do Android.
- **Alvo de toque confortável**: mínimo ~44–52dp (`minHeight: 52` nas abas da `BottomNavigation`).
- **Acessibilidade**: `accessibilityLabel` e `accessibilityRole="button"` em `Pressable`/botões icônicos.
- Fonte sempre via `fontFamily` tokens, nunca `fontWeight`.
- Evitar estilos hardcoded: cor → `t.colors.*`, tamanho → `t.typography.fontSize.*` (ou número consistente com a escala).

---

## 6. Navegação

```text
RootNavigator (Stack)
├── Login          (tela inicial — demo com nav.replace('Main'))
├── Main           (MainTabs)
│   ├── Home       (cards de resumo + lista de exemplo)
│   ├── Items      (lista de itens)
│   ├── NewItem    (placeholder com ProgressSteps)
│   ├── Map        (placeholder com EmptyState)
│   └── Profile    (perfil + ThemeSelector)
└── ItemDetails    (params: { id: string })
```

- `RootNavigation.tsx`: `NavigationContainer` com tema do React Navigation derivado do `useTheme()`; `Stack.Navigator` com `headerShown: false` e `initialRouteName="Login"`; envolve tudo no `ThemeProvider`.
- `MainTabs.tsx`: `createBottomTabNavigator` usando `tabBar` customizado (`BottomNavigation`) mapeando rota → chave visual (`home | items | new | map | profile`).
- `types.ts`: tipar `RootStackParamList` e `MainTabParamList` e usar `NativeStackNavigationProp<RootStackParamList>` nas telas.
- Login demo usa `nav.replace('Main')` (remove o Login da pilha); na integração real, troque pelo login na API com `setToken(res.token)`.

> As telas atuais são **exemplos genéricos** (“Item de exemplo”, “Novo Item”, “Mapa”). Substitua-as pelo domínio do seu app mantendo os padrões de tema, safe area e estados de tela.

---

## 7. Criando um app novo — passo a passo

### 7.1 Base do projeto

**Jeito oficial (recomendado):** no GitHub, use **Use this template → Create a new repository** (ou clone o repositório e troque o remoto). Depois:

```bash
npm install
npm run verify   # typecheck + testes + build web
npm run doctor   # expo-doctor
```

Ajustes de identidade (checklist completo em [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md#-checklist-de-rebrand)):

- `packages/design-system/src/tokens.ts` (+ `token.json` + `CANON` do teste + fallbacks CSS do web) — paleta da marca;
- `apps/mobile/src/config/app.ts` e `apps/web/src/config/app.ts` → `APP_NAME`, `APP_BRAND`, `APP_TAGLINE`, `APP_VERSION`;
- `apps/mobile/app.json` → `name`, `slug`, `android.package`, `ios.bundleIdentifier`, ícones;
- `package.json` da raiz e dos workspaces → nome do projeto e escopo dos pacotes (`@rn-app-template/*`);
- `src/store/themeStore.ts` → chave de persistência `app-theme` (opcional: `<seu-app>-theme`, ajustando também o web);
- dados de demonstração do web (`apps/web/src/data/demo.ts`) e mocks das telas mobile.

O template já vem com design system compartilhado, kit UI, navegação, telas de exemplo, `services/api.ts` (com token no `expo-secure-store`), suporte web e testes.

**Do zero (para entender/refazer):** crie um app com `npx create-expo-app@latest meu-app --template blank-typescript`, instale as dependências da seção 2 e traga `src/design-system/` (vindo de `packages/design-system`), `src/components/ui/`, `src/navigation/`, `src/store/themeStore.ts`, `src/config/app.ts` e `src/App.tsx` deste template.

### 7.2 Configurar `app.json` (`apps/mobile/app.json`)

```jsonc
{
  "expo": {
    "name": "Meu Mobile",
    "slug": "meu-mobile",
    "version": "1.0.0",
    "orientation": "portrait",
    "userInterfaceStyle": "automatic",
    "android": { "package": "com.suaempresa.meumobile" },
    "ios": { "bundleIdentifier": "com.suaempresa.meumobile", "supportsTablet": true },
    "web": { "favicon": "./assets/favicon.png" },
    "plugins": ["expo-font"]
  }
}
```

> O package/bundle id deve ser único e estável — mudar depois faz o Android/iOS tratar como app novo.

### 7.3 Fontes no `App.tsx`

```tsx
const [fontsLoaded, fontError] = useFonts({
  PlusJakartaSans_400Regular,
  PlusJakartaSans_500Medium,
  PlusJakartaSans_600SemiBold,
  PlusJakartaSans_700Bold,
  PlusJakartaSans_800ExtraBold,
});
if (!fontsLoaded && !fontError) return null;
return (
  <SafeAreaProvider>
    <RootNavigator />
  </SafeAreaProvider>
);
```

### 7.4 Scripts e `tsconfig.json`

Na raiz do monorepo os scripts já orquestram os workspaces (`dev:web`, `dev:mobile`, `mobile:web`, `build:web`, `build:mobile:web`, `typecheck`, `test`, `doctor`, `verify`). No workspace mobile (`apps/mobile/package.json`):

```jsonc
"scripts": {
  "start": "expo start",
  "start:tunnel": "expo start --tunnel",
  "android": "expo start --android",
  "ios": "expo start --ios",
  "web": "expo start --web",
  "build:web": "expo export --platform web",
  "typecheck": "tsc --noEmit",
  "test": "jest --runInBand",
  "doctor": "npx expo-doctor"
},
"jest": { "preset": "jest-expo" }
```

E em `apps/mobile/tsconfig.json`: `extends: "expo/tsconfig.base"`, `strict: true`, `resolveJsonModule: true` e `types: ["jest"]` (o `resolveJsonModule` é necessário para importar `@rn-app-template/design-system/token.json` no teste de paridade).

### 7.5 Telas iniciais recomendadas

1. `LoginScreen` — marca `NOME` + acento na cor primária, card com `Input` usuário/senha (mostrar/ocultar), “Lembrar-me”, `Button` com loading, “Esqueci minha senha”.
2. `HomeScreen` — header com marca + avatar, saudação, cards de resumo, seção com lista de cards (badge de prioridade/status + endereço + horário).
3. Abas do domínio: lista, novo item (formulário com `ProgressSteps`), mapa, perfil (com `ThemeSelector`).
4. Tela de detalhes tipada por `id`.

---

## 8. Rodar e testar

### Web do app mobile (Expo)

```powershell
npm run mobile:web
# ou: cd apps/mobile && npx expo start --web --localhost
# http://localhost:8081
```

### Web do monorepo (React + Vite)

```powershell
npm run dev:web
# http://localhost:5173 — login demo: demo@meuapp.com / 123456
```

### Android via USB (Expo Go)

```powershell
adb reverse tcp:8081 tcp:8081
cd apps/mobile
npx expo start --localhost
adb shell am start -a android.intent.action.VIEW -d "exp://127.0.0.1:8081" host.exp.exponent
```

Checklist do celular:
- Opções do desenvolvedor → **Depuração USB** ligada
- **Bloqueio automático (Auto Blocker)** desligado
- Tela desbloqueada + popup **“Permitir depuração USB”** → *Sempre permitir deste computador*
- Se `adb devices` vier vazio mesmo com o aparelho no MTP: provavelmente a interface ADB não subiu (debug desligado/bloqueado) — reativar e reconectar o cabo.

### Wi-Fi / iPhone / outro dispositivo

- Mesma rede: `npm run dev:mobile` (ou `npm run start:tunnel` dentro de `apps/mobile`) e escanear o QR no Expo Go.
- Rede bloqueada: `npm run start:tunnel -w @rn-app-template/mobile`.
- iPhone: Expo Go da App Store + câmera lendo o QR (via USB exige Mac/iTunes).

### Validação antes de commitar

```powershell
npm run typecheck   # design-system + mobile + web
npm test            # Jest (mobile) + Vitest (web)
npm run doctor      # expo-doctor
npm run verify      # typecheck + test + build:web
```

E confirmar no aparelho (ou web) que a tela mudou de verdade. Se o Metro estiver rodando, o Fast Refresh aplica na hora — só olhar o celular.

---

## 9. Integração com API

O template já traz `apps/mobile/src/services/api.ts` (e o espelho `apps/web/src/services/api.ts`):

- `const BASE_URL = process.env.EXPO_PUBLIC_API_URL ?? '';` — defina `EXPO_PUBLIC_API_URL` em `apps/mobile/.env` (veja `.env.example`; nunca versione segredos). No web, `VITE_API_URL` em `apps/web/.env`.
- `api.get<T>(path)`, `api.post<T>(path, body)`, `api.put<T>(path, body)` e `api.delete<T>(path)` — wrapper de `fetch` com `Content-Type: application/json`, `Authorization: Bearer <token>` automático e tratamento de erro padronizado com `ApiError` (`status`, `data`, `message`).
- Em rotas públicas (login), passe `{ auth: false }` nas opções.
- Token salvo com `setToken` / lido com `getToken` / removido com `clearToken` via **`expo-secure-store`** — nunca em AsyncStorage.
- Estados de tela: `loading` (usar `Loading` ou skeleton), `error` (usar `ErrorState`) e vazio (`EmptyState`).
- Troque os mocks das telas por chamadas reais gradualmente: Login → Home → listas → detalhes. No web, substitua `apps/web/src/data/demo.ts` pelos services.
- (Opcional depois) TanStack Query para cache/refetch e `expo-image-picker` para fotos.

Exemplo de login real:

```ts
import { api, setToken } from '../services/api';

const res = await api.post<{ token: string }>(
  '/auth/login',
  { usuario: user, senha: pass },
  { auth: false },
);
await setToken(res.token);
nav.replace('Main');
```

---

## 10. Polimento (fase 2)

- `expo-blur` na bottom bar (efeito vidro) e `expo-haptics` nos toques.
- Animações com `react-native-reanimated` (rodam na thread nativa): escala no press, fade/slide em cards, transições.
- Skeleton loading nas listas, splash screen e ícone caprichados.
- Botões de ação rápida no header: `Pressable` com animação de press + haptic, abrir modal/tela com transição nativa, carregar conteúdo pesado de forma lazy.
- `FlatList` nunca dentro de `ScrollView` com mesmo eixo (usar `ListHeaderComponent` ou trocar por `.map()` em listas curtas).
- No web: trocar a navegação por estado por `react-router` se precisar de URLs/deep links; adicionar testes de componentes com Testing Library.

---

## 11. Convenções e higiene

- **Typecheck + testes antes de qualquer commit.**
- Commits pequenos e descritivos (`feat(mobile): ...`, `fix(mobile): ...`, `feat(web): ...`), push no fim de cada sessão.
- Não commitar arquivos locais/segredos (`.env`, docs pessoais, `node_modules`, builds, `apps/mobile/ios`, `apps/mobile/android`).
- README curto com: pré-requisitos, como rodar no celular/web, problemas comuns e próximos passos.
- Atualizar este guia e o [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md) quando uma decisão nova virar padrão.

---

## 12. Checklist — novo app “pronto pra mostrar”

- [ ] Repositório criado a partir do template e `npm install` OK
- [ ] Identidade aplicada: `config/app.ts`, `app.json` (nome, slug, package/bundle id) e ícones
- [ ] Paleta/rebrand no design system + `token.json` + teste de paridade atualizados
- [ ] Tokens + tema claro/escuro/sistema + `ThemeProvider` + `themeStore` funcionando
- [ ] Teste de paridade passando (`npm test`)
- [ ] Fontes Plus Jakarta Sans carregando (pesos 400–800)
- [ ] Navegação Stack + Bottom Tabs tipada, bottom bar com safe area
- [ ] Login (real ou demo), Home com dados e estados vazios/erro
- [ ] `npm run typecheck` OK
- [ ] Rodou no aparelho (Android e/ou iOS) e na web (`npm run mobile:web`)
- [ ] Web do monorepo com `npm run build:web` OK
- [ ] `npm run doctor` sem issues
- [ ] Commit + push no GitHub
- [ ] README atualizado
