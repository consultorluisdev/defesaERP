# Guia — Apps Mobile com React Native + Expo (Padrão Defesa Mobile)

> Playbook para criar novos apps mobile no mesmo estilo, estrutura e qualidade do **Defesa Mobile**.
> Base: `frontend/defesa-mobile` (commit `889a0e6`, 23/12/2026) — Expo SDK 58 / React Native 0.88 / React 19 / TypeScript 6.
> Template pronto para copiar: **`templates/rn-app/`**.

---

## 1. Filosofia

- **Um app por sistema**, com identidade própria (ex.: `Defesa Mobile`, `Licita Mobile`) — o ERP/web fica separado e o app consome a API dele.
- **Design system primeiro**: tokens canônicos + tema claro/escuro + componentes reutilizáveis. Nada de cor/tamanho solto no meio da tela.
- **Multiplataforma de verdade**: Android, iOS e Web com o mesmo código (React Native + Expo).
- **Entregas pequenas e commitadas**: typecheck + testes OK → commit → push. Sempre.
- **Seguro por padrão**: token de sessão em `expo-secure-store` (nunca AsyncStorage), URL da API em variável de ambiente.

---

## 2. Stack oficial

| Camada | Tecnologia | Versão de referência |
|---|---|---|
| Framework | Expo (managed) | `~58.1.4` (SDK 58) |
| Runtime | React Native | `0.88.2` (New Architecture) |
| UI | React | `19.3.0` |
| Linguagem | TypeScript | `~6.0.3` |
| Navegação | React Navigation (native-stack + bottom-tabs) | `^7.x` |
| Estado global | Zustand | `^5.1.0` |
| Persistência local | `@react-native-async-storage/async-storage` | `2.2.0` |
| Ícones | `lucide-react-native` + `react-native-svg` | `^1.94.0` / `15.16.0` |
| Fonte | Plus Jakarta Sans (`@expo-google-fonts/plus-jakarta-sans` + `expo-font`) | `^0.4.2` |
| Safe area | `react-native-safe-area-context` | `~5.11.1` |
| Web | `react-dom` + `react-native-web` + `@expo/metro-runtime` | — |
| Testes | Jest + `jest-expo` + `@types/jest` | `~30.5.2` / `~58.0.17` |
| Status bar | `expo-status-bar` | `~58.0.6` |

Instalação (sempre preferir `npx expo install` para pacotes nativos, que já casa a versão com o SDK):

```powershell
npx expo install expo-font expo-status-bar react-native-safe-area-context react-native-screens react-native-svg
npx expo install @react-native-async-storage/async-storage
npx expo install react-dom react-native-web @expo/metro-runtime
npx expo install jest-expo jest @types/jest -- --save-dev
npm install @expo-google-fonts/plus-jakarta-sans lucide-react-native zustand
npm install @react-navigation/native @react-navigation/native-stack @react-navigation/bottom-tabs
```

---

## 3. Estrutura de pastas

```
meu-app/
├── app.json                  # nome, slug, package/bundle id, plugins (expo-font)
├── package.json              # scripts: start, web, typecheck, test
├── src/
│   ├── App.tsx               # carrega fontes (useFonts) + SafeAreaProvider + RootNavigator
│   ├── design-system/
│   │   ├── tokens.ts         # cores, tipografia, spacing, radius, shadows
│   │   ├── theme.ts          # monta temas light e dark a partir dos tokens
│   │   ├── index.ts          # reexporta tokens/theme/types
│   │   ├── token.json        # espelho dos tokens (paridade com o web)
│   │   └── __tests__/parity.test.ts
│   ├── components/ui/        # kit de componentes reutilizáveis (ver seção 5)
│   ├── navigation/
│   │   ├── types.ts          # RootStackParamList / MainTabParamList
│   │   ├── RootNavigation.tsx# Stack: Login → Main → Detalhes (+ StatusBar por tema)
│   │   └── MainTabs.tsx      # Bottom Tabs com BottomNavigation custom
│   ├── screens/              # uma tela por arquivo: *Screen.tsx
│   ├── store/                # Zustand stores (ex.: themeStore.ts)
│   └── services/             # (próximo passo) api.ts, auth.ts...
└── assets/                   # ícone, splash, adaptive icon
```

**Regras de nomenclatura**
- Pastas em minúsculo (`navigation/`, `screens/`, `store/`).
- Componentes e telas em PascalCase (`Button.tsx`, `HomeScreen.tsx`).
- Telas terminam com `Screen`; navegadores com `Navigation`/`Tabs`.
- Um componente por arquivo, export nomeado (`export function Button`).

---

## 4. Design System

### 4.1 Tokens (`src/design-system/tokens.ts`)

**Cores principais**
| Token | Valor | Uso |
|---|---|---|
| `colors.primary.500` | `#FF8000` | acento principal, botões, aba ativa |
| `colors.primaryDark.DEFAULT` | `#0B1F3B` | navy da marca |
| `colors.primaryDark.soft` | `#102744` | card/superfície no dark |
| `colors.primaryDark.deep` | `#07172D` | background no dark |
| `colors.dark.background` | `#07172D` | fundo dark |
| `colors.dark.surface` | `#06152A` | superfície dark (barra inferior etc.) |
| `colors.dark.card` / `paper` | `#102744` | cards no dark |
| `colors.success.500` | `#22C55E` | sucesso |
| `colors.warning.500` | `#FACC15` | atenção |
| `colors.error.500` | `#EF4444` | erro/urgente |
| `colors.info.500` | `#3B82F6` | informação |
| `colors.slate.700` | `#334155` | cinza forte |
| `colors.zinc.200` | `#E5E7EB` | cinza claro |

Também há escalas completas de `primary` (50–950), `amber`, `success`, `info`, `warning`, `error`, `slate`, `zinc`, além de `background.*`.

**Tipografia — Plus Jakarta Sans**
| Token | Família | Uso |
|---|---|---|
| `fontFamily.base` | `PlusJakartaSans_400Regular` | textos corridos |
| `fontFamily.medium` | `PlusJakartaSans_500Medium` | labels, abas inativas |
| `fontFamily.semibold` | `PlusJakartaSans_600SemiBold` | destaques leves, cards |
| `fontFamily.bold` | `PlusJakartaSans_700Bold` | títulos pequenos, botões |
| `fontFamily.extrabold` | `PlusJakartaSans_800ExtraBold` | títulos grandes, números |

> **Importante:** nunca usar `fontWeight` (no RN com fonte customizada ele é ignorado). Trocar sempre por `fontFamily: t.typography.fontFamily.bold` etc.
> Tamanhos em `fontSize` (`xs` 12 até `6xl` 48).

**Espaçamento:** `xs` 4, `sm` 8, `md` 12, `lg`/`base` 16, `xl` 24, `2xl` 32, `3xl` 48 (+ escala numérica 0–24).

**Raios:** `none` 0, `sm` 4, `md` 8, `lg` 12, `xl` 16, `full` 999.
> Em cards e botões grandes usamos cantos generosos (14–24) para o visual moderno.

**Sombras:** `sm`, `md`, `lg`, `xl` (com `elevation` para Android, conforme `t.shadows.*`).

### 4.2 Tema claro/escuro

- `theme.ts` monta `lightTheme` e `darkTheme` a partir dos tokens, com interface `AppTheme` (`mode`, `colors`, `typography`, `spacing`, `radius`, `shadows`).
- Modo padrão: **dark**. Modos suportados: `light | dark | system`.
- Persistência: `store/themeStore.ts` (Zustand `persist` + AsyncStorage, chave `defesa-theme` ou `<app>-theme`).
- Acesso nas telas/componentes: `const t = useTheme();` (via `components/ui/ThemeProvider.tsx` — já resolve `system` pelo `useColorScheme`).
- `RootNavigation` ajusta o `StatusBar` (`light`/`dark`) conforme o tema.

### 4.3 Teste de paridade

`src/design-system/__tests__/parity.test.ts` garante que os tokens do app continuam iguais ao `token.json` e à referência do web (cores e raios). **Todo app novo deve manter esse teste.**

---

## 5. Componentes UI (`src/components/ui`)

Kit base (16 componentes):
`Avatar`, `Badge`, `BottomNavigation`, `Button`, `Card`, `EmptyState` (e `ErrorState`), `FilterButton`, `Header`, `Input`, `Loading`, `Modal`, `ProgressSteps`, `SearchInput`, `StatusIndicator`, `ThemeProvider`, `ThemeSelector`.

**Regras de ouro dos componentes**
- Sempre estilizar com `useTheme()` (tokens), salvo cores de status específicas.
- **Safe area sempre**: barras/rodapés usam `useSafeAreaInsets()` — `height: base + insets.bottom` e `paddingBottom: insets.bottom`. Nunca deixar botão clicável embaixo da barra de gestos ou dos 3 botões do Android.
- **Alvo de toque confortável**: mínimo ~44–52dp (`minHeight: 52` nas abas da `BottomNavigation`).
- **Acessibilidade**: `accessibilityLabel`, `accessibilityRole="button"` em `Pressable`/botões icônicos.
- Fonte sempre via `fontFamily` tokens, nunca `fontWeight`.
- Evitar estilos hardcoded: cor → `t.colors.*`, tamanho → `t.typography.fontSize.*` (ou número consistente com a escala).

---

## 6. Navegação

```
RootNavigator (Stack)
├── Login          (tela inicial)
├── Main           (MainTabs)
│   ├── Home
│   ├── Inspections
│   ├── NewInspection
│   ├── Map
│   └── Profile
└── InspectionDetails  (params: { id: string })
```

- `RootNavigation.tsx`: `NavigationContainer` com tema do React Navigation derivado do `useTheme()`; `Stack.Navigator` com `headerShown: false` e `initialRouteName="Login"`; envolve tudo no `ThemeProvider`.
- `MainTabs.tsx`: `createBottomTabNavigator` usando `tabBar` customizado (`BottomNavigation`) mapeando rota → chave visual (`home | inspections | new | map | profile`).
- `types.ts`: tipar `RootStackParamList` e `MainTabParamList` e usar `NativeStackNavigationProp<RootStackParamList>` nas telas.
- Login demo usa `nav.replace('Main')` (remove o Login da pilha); na integração real, trocar por login na API.

---

## 7. Criando um app novo — passo a passo

### 7.1 Base do projeto

**Jeito oficial (recomendado):** copie o template **[`templates/rn-app/`](../templates/rn-app/README.md)** para `frontend/<seu-app>/` e ajuste:
- `src/config/app.ts` → `APP_NAME`, `APP_BRAND`, `APP_TAGLINE`, `APP_VERSION`
- `app.json` → `name`, `slug`, `android.package`, `ios.bundleIdentifier`
- `package.json` → `name`
- `src/store/themeStore.ts` → chave `app-theme` (opcional: `<seu-app>-theme`)

O template já vem com design system, kit UI, navegação, telas de exemplo, `services/api.ts` (com token no `expo-secure-store`), suporte web e testes. Depois é só `npm install`, `npm run typecheck` e `npm test`.

**Do zero (para entender/refazer):**

```powershell
npx create-expo-app@latest meu-app --template blank-typescript
cd meu-app
```

Depois instale as dependências da seção 2 e copie do `defesa-mobile`:
- `src/design-system/` (tokens, theme, index, token.json, teste de paridade — ajustando a paleta/paridade se o sistema tiver outra marca)
- `src/components/ui/` (kit completo)
- `src/store/themeStore.ts` (trocar a chave `defesa-theme` para `<app>-theme`)
- `src/navigation/` (adaptar rotas/telas ao domínio do sistema)
- `src/App.tsx` (carregando as fontes Plus Jakarta Sans)

### 7.2 Configurar `app.json`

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

### 7.4 `package.json`

```jsonc
"scripts": {
  "start": "expo start",
  "start:tunnel": "expo start --tunnel",
  "android": "expo start --android",
  "ios": "expo start --ios",
  "web": "expo start --web",
  "typecheck": "tsc --noEmit",
  "test": "jest"
},
"jest": { "preset": "jest-expo" }
```
E no `tsconfig.json`: `"types": ["jest"]` (além do `extends: "expo/tsconfig.base"` e `strict: true`).

### 7.5 Telas iniciais recomendadas

1. `LoginScreen` — logo `NOME` + acento na cor primária, card com `Input` usuário/senha (mostrar/ocultar), "Lembrar-me", `Button` com loading, "Esqueci minha senha".
2. `HomeScreen` — header com marca + avatar, saudação, 3 cards de resumo, seção "Minhas ..." com lista de cards (badge de prioridade/status + endereço + horário).
3. Placeholders evoluídos para cada aba: lista, novo item (formulário), mapa, perfil (com `ThemeSelector`).
4. Tela de detalhes tipada por `id`.

---

## 8. Rodar e testar

### Web
```powershell
npx expo start --web --localhost
# http://localhost:8081
```

### Android via USB (Expo Go) — Samsung Galaxy
```powershell
adb reverse tcp:8081 tcp:8081
npx expo start --localhost
adb shell am start -a android.intent.action.VIEW -d "exp://127.0.0.1:8081" host.exp.exponent
```
Checklist do celular:
- Opções do desenvolvedor → **Depuração USB** ligada
- **Bloqueio automático (Auto Blocker)** desligado
- Tela desbloqueada + popup **"Permitir depuração USB"** → *Sempre permitir deste computador*
- Se `adb devices` vier vazio mesmo com o aparelho no MTP: provavelmente a interface ADB não subiu (debug desligado/bloqueado) — reativar e reconectar o cabo.

### Wi-Fi / iPhone / outro dispositivo
- Mesma rede: `npx expo start` e escanear o QR no Expo Go.
- Rede bloqueada: `npm run start:tunnel`.
- iPhone: Expo Go da App Store + câmera lendo o QR (via USB exige Mac/iTunes).

### Validação antes de commitar
```powershell
npm run typecheck
npm test
```
E confirmar no aparelho (ou web) que a tela mudou de verdade. Se o Metro estiver rodando, o Fast Refresh aplica na hora — só olhar o celular.

---

## 9. Integração com API (padrão dos próximos apps)

- Criar `src/services/api.ts`:
  - `const BASE_URL = process.env.EXPO_PUBLIC_API_URL;` (definir em `.env` local e nas variáveis do EAS; nunca versionar segredos)
  - wrapper de `fetch` com `Content-Type: application/json`, timeout e tratamento de erro padronizado
  - injetar `Authorization: Bearer <token>` automaticamente
- Guardar o token em **`expo-secure-store`** (`expo-secure-store`), não em AsyncStorage.
- Estados de tela: `loading` (usar `Loading`/skeleton), `error` (usar `ErrorState`) e vazio (`EmptyState`).
- Trocar mocks das telas por chamadas reais gradualmente: Login → Home → listas → detalhes.
- (Opcional depois) TanStack Query para cache/refetch e `expo-image-picker` para fotos.

---

## 10. Polimento (fase 2)

- `expo-blur` na bottom bar (efeito vidro) e `expo-haptics` nos toques.
- Animações com `react-native-reanimated` (rodam na thread nativa): escala no press, fade/slide em cards, transições.
- Skeleton loading nas listas, splash screen e ícone caprichados.
- Botões de ação rápida no header (ex.: Assistente IA): `Pressable` com animação de press + haptic, abrir modal/tela com transição nativa, carregar conteúdo pesado de forma lazy.
- `FlatList` nunca dentro de `ScrollView` com mesmo eixo (usar `ListHeaderComponent` ou trocar por `.map()` em listas curtas).

---

## 11. Convenções e higiene

- **Typecheck + testes antes de qualquer commit.**
- Commits pequenos e descritivos (`feat(mobile): ...`, `fix(mobile): ...`), push no fim de cada sessão.
- Não commitar arquivos locais/segredos (`.env`, docs pessoais, `node_modules`, builds).
- README curto com: pré-requisitos, como rodar no celular/web, problemas comuns e próximos passos.
- Atualizar o guia/Notion quando uma decisão nova virar padrão.

---

## 12. Checklist — novo app "pronto pra mostrar"

- [ ] `app.json` com nome, slug e package/bundle id do app
- [ ] Tokens + tema claro/escuro + `ThemeProvider` + `themeStore` funcionando
- [ ] Teste de paridade passando (`npm test`)
- [ ] Fontes Plus Jakarta Sans carregando (pesos 400–800)
- [ ] Navegação Stack + Bottom Tabs tipada, bottom bar com safe area
- [ ] Login (real ou demo), Home com dados e estados vazios/erro
- [ ] `npm run typecheck` OK
- [ ] Rodou no aparelho (Android e/ou iOS) e na web
- [ ] Commit + push no GitHub
- [ ] README atualizado
