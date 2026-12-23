# Template Oficial — App Mobile React Native + Expo (Padrão Defesa Mobile)

Base pronta para iniciar um app novo com a mesma estrutura, design system e qualidade do **Defesa Mobile**.
Guia completo: [`Docs/GUIA_APPS_MOBILE_RN.md`](../../Docs/GUIA_APPS_MOBILE_RN.md).

## O que vem pronto

- **Stack:** Expo SDK 58, React Native 0.88, React 19, TypeScript 6, React Navigation 7, Zustand 5
- **Design system:** tokens (cores, tipografia Plus Jakarta Sans, spacing, radius, shadows), tema claro/escuro/sistema persistido, teste de paridade
- **Kit UI:** `Avatar`, `Badge`, `BottomNavigation` (com safe area), `Button`, `Card`, `EmptyState`/`ErrorState`, `FilterButton`, `Header`, `Input`, `Loading`, `Modal`, `ProgressSteps`, `SearchInput`, `StatusIndicator`, `ThemeProvider`, `ThemeSelector`
- **Navegação:** Stack (`Login → Main → ItemDetails`) + Bottom Tabs (`Home`, `Items`, `NewItem`, `Map`, `Profile`)
- **Telas de exemplo:** Login (demo), Home com cards/lista, Itens, Novo Item, Mapa, Perfil (seletor de tema), Detalhes
- **API:** `src/services/api.ts` com `EXPO_PUBLIC_API_URL`, `Authorization: Bearer`, `ApiError` e token em `expo-secure-store`
- **Web + mobile:** suporte web já habilitado (`react-dom`, `react-native-web`, `@expo/metro-runtime`)
- **Qualidade:** `npm run typecheck`, `npm test` (paridade de tokens)

## Como criar um app novo a partir do template

1. Copie a pasta `templates/rn-app` para o novo projeto (ex.: `frontend/meu-mobile`) — ou clone o repositório e renomeie a pasta.
2. Ajuste a identidade:
   - `src/config/app.ts` → `APP_NAME`, `APP_BRAND`, `APP_TAGLINE`, `APP_VERSION`
   - `app.json` → `name`, `slug`, `android.package`, `ios.bundleIdentifier`
   - `package.json` → `name`
   - `src/store/themeStore.ts` → chave `app-theme` pode virar `<seu-app>-theme`
3. (Opcional) Personalize os tokens em `src/design-system/tokens.ts`, `token.json` e no teste `parity.test.ts` — e troque os ícones em `assets/`.
4. Instale e rode:

```powershell
cd frontend/meu-mobile
npm install
cp .env.example .env   # e ajuste EXPO_PUBLIC_API_URL
npm run typecheck
npm test
npm start
```

5. No celular (Android via USB + Expo Go):

```powershell
adb reverse tcp:8081 tcp:8081
npx expo start --localhost
```

6. Evolua as telas: troque `MOCK_ITEMS` da Home por dados da API, implemente o formulário de `NewItemScreen`, o mapa e o login real (`api.post('/auth/login', ...)` + `setToken`).

## Estrutura

```
src/
├── App.tsx               # fontes (Plus Jakarta Sans) + SafeAreaProvider + RootNavigator
├── config/app.ts         # identidade do app
├── design-system/        # tokens, theme (light/dark), token.json, teste de paridade
├── components/ui/        # kit de componentes
├── navigation/           # RootNavigation (stack) + MainTabs (bottom tabs) + types
├── screens/              # Login, Home, Items, NewItem, Map, Profile, ItemDetails
├── services/api.ts       # cliente HTTP + token seguro
└── store/themeStore.ts   # tema persistido (Zustand + AsyncStorage)
```

## Regras de ouro

- Estilo sempre via `useTheme()` / tokens — sem cor ou tamanho hardcoded.
- Fonte sempre via `fontFamily` (nunca `fontWeight`).
- Barras/rodapés com `useSafeAreaInsets()` (o `BottomNavigation` já faz isso).
- Alvo de toque ≥ 44–52dp e `accessibilityLabel` em botões icônicos.
- `npm run typecheck` + `npm test` antes de todo commit; commit e push sempre.
