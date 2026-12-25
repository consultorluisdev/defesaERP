<div align="center">

# 🛍️ ModaLink Mobile

**App mobile do ModaLink ERP**

[![Expo](https://img.shields.io/badge/Expo-SDK%2058-000020?logo=expo&logoColor=white)](https://expo.dev)
[![React Native](https://img.shields.io/badge/React%20Native-0.88-61DAFB?logo=react&logoColor=black)](https://reactnative.dev)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-6.0-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Status](https://img.shields.io/badge/status-base%20criada%20·%20design%20system%20pendente-F59E0B)]()

</div>

---

## 📋 Sobre

O **ModaLink Mobile** é o app mobile do **ModaLink ERP** — ERP/CRM para operação real da loja, com foco em vendas, catálogo, clientes e gestão. Ele foi criado a partir do template oficial [`rn-app-template`](https://github.com/consultorluisdev/rn-app-template) e já nasce com design system base, kit UI, navegação, cliente HTTP com token seguro e testes.

> **Status:** base criada com a identidade e as configurações do ModaLink. **O design system próprio do ModaLink ainda será criado** — por enquanto o app usa provisoriamente os tokens, cores e ícones do template (paleta laranja). A tagline em `src/config/app.ts` também é provisória.

---

## 🚦 Status do projeto

| Item | Status |
|---|---|
| Base do template (`rn-app-template`) | ✅ Copiada e configurada |
| Identidade e configurações do app | ✅ ModaLink / `com.modalink.app` |
| **Design system próprio do ModaLink** | ⏳ **Pendente** (tokens do template em uso provisório) |
| Ícones e assets oficiais | ⏳ Pendente (placeholders do template) |
| Telas do domínio (Produtos, Clientes, Vendas, Catálogo, CRM) | ⏳ Pendente (telas de exemplo do template) |
| Integração com a API do ModaLink | ⏳ Pendente (`src/services/api.ts` pronto) |
| Validação (`typecheck`, Jest, `expo-doctor`) | ✅ OK |

---

## ⚙️ Configuração do app

| Config | Valor |
|---|---|
| Nome do app | `ModaLink` |
| Marca (`APP_BRAND`) | `MODA` + `LINK` |
| Tagline (provisória) | `Gestão de moda, vendas e clientes` |
| Versão | `1.0.0` |
| Slug Expo | `modalink-mobile` |
| Package Android | `com.modalink.app` |
| Bundle iOS | `com.modalink.app` |
| Pacote npm | `modalink-mobile` |
| Chave do tema | `modalink-theme` |
| Template base | [`rn-app-template`](https://github.com/consultorluisdev/rn-app-template) |
| Repositório | [`consultorluisdev/modalink-mobile`](https://github.com/consultorluisdev/modalink-mobile) |

> O package/bundle id `com.modalink.app` é único e estável — mudar depois faz Android/iOS tratar o app como um app novo.

---

## 🧰 Stack

| Camada | Tecnologia |
|---|---|
| Framework | Expo SDK 58 (managed workflow) |
| Runtime | React Native 0.88 (New Architecture) |
| UI | React 19 |
| Linguagem | TypeScript 6 (strict) |
| Navegação | React Navigation 7 (native-stack + bottom-tabs) |
| Estado global | Zustand 5 |
| Persistência | AsyncStorage (tema) · `expo-secure-store` (token) |
| Ícones | `lucide-react-native` + `react-native-svg` |
| Fonte | Plus Jakarta Sans (400/500/600/700/800) |
| Testes | Jest + `jest-expo` |
| Web | `react-dom`, `react-native-web`, `@expo/metro-runtime` |

---

## ✨ O que já vem do template

- **Design system base (provisório):** tokens de cores, tipografia, spacing, radius e shadows; tema claro/escuro/sistema persistido; teste de paridade.
- **Kit UI (16 componentes):** Avatar, Badge, BottomNavigation (com safe area), Button, Card, EmptyState/ErrorState, FilterButton, Header, Input, Loading, Modal, ProgressSteps, SearchInput, StatusIndicator, ThemeProvider, ThemeSelector.
- **Navegação:** Stack (`Login → Main → ItemDetails`) + Bottom Tabs (`Home`, `Itens`, `Novo Item`, `Mapa`, `Perfil`).
- **Telas de exemplo:** Login (demo), Home com cards e lista, Itens, Novo Item, Mapa, Perfil (seletor de tema) e Detalhes.
- **API:** `src/services/api.ts` com `EXPO_PUBLIC_API_URL`, `Authorization: Bearer`, `ApiError` e token no `expo-secure-store`.
- **Web + mobile:** suporte web já habilitado.
- **Qualidade:** `npm run typecheck`, `npm test` (paridade de tokens) e `npx expo-doctor`.

---

## 📂 Estrutura

```text
modalink-mobile/
├── index.ts                         # Entry point (registerRootComponent)
├── app.json                         # Configuração Expo (nome, slug, package, ícones)
├── package.json                     # Dependências e scripts
├── .env.example                     # Modelo de variável de ambiente da API
├── assets/                          # Ícone, splash, adaptive icons e favicon (placeholders)
└── src/
    ├── App.tsx                      # Fontes + SafeAreaProvider + RootNavigator
    ├── config/
    │   └── app.ts                   # Identidade do app (ModaLink)
    ├── components/ui/               # Design system (Button, Input, Card, Header...)
    ├── design-system/               # Tokens, tema claro/escuro, token.json e teste de paridade
    ├── navigation/
    │   ├── RootNavigation.tsx       # Stack: Login → Main → ItemDetails
    │   ├── MainTabs.tsx             # Tabs: Home, Itens, Novo Item, Mapa, Perfil
    │   └── types.ts                 # Tipos dos parâmetros de navegação
    ├── screens/
    │   ├── LoginScreen.tsx
    │   ├── HomeScreen.tsx
    │   ├── ItemsScreen.tsx
    │   ├── ItemDetailsScreen.tsx
    │   ├── NewItemScreen.tsx
    │   ├── MapScreen.tsx
    │   └── ProfileScreen.tsx
    ├── services/
    │   └── api.ts                   # Cliente HTTP + token seguro
    └── store/
        └── themeStore.ts            # Tema persistido (Zustand + AsyncStorage)
```

---

## 🚀 Como rodar

### Pré-requisitos

- Node.js 20+ e npm
- **Expo Go** no celular (Play Store / App Store)
- Para rodar via USB: Android com **Depuração USB** ativada, **Auto Blocker** desligado e autorização RSA aceita

### Instalação

```bash
git clone https://github.com/consultorluisdev/modalink-mobile.git
cd modalink-mobile
npm install
```

### No celular (Wi-Fi)

```bash
npm start
```

Abra o **Expo Go** no celular e escaneie o QR code (no Android, use **Scan QR code**).

Se a rede bloquear a conexão entre dispositivos, use o túnel:

```bash
npm run start:tunnel
```

### No celular via USB

Com o celular conectado e autorizado no ADB:

```bash
adb reverse tcp:8081 tcp:8081
npx expo start --localhost
# abra o Expo Go apontando para exp://127.0.0.1:8081
```

> Se usar outra porta (ex.: `--port 8083`), faça o reverse da mesma porta: `adb reverse tcp:8083 tcp:8083`.
> Em caso de cache antigo: `npx expo start --clear`.

### Na web

```bash
npx expo start --web --localhost
```

### Scripts

| Script | Descrição |
|---|---|
| `npm start` | Inicia o Expo em modo desenvolvimento (QR code / LAN) |
| `npm run start:tunnel` | Inicia o Expo via túnel (redes restritas) |
| `npm run android` | Abre no emulador/dispositivo Android conectado |
| `npm run ios` | Abre no simulador iOS (macOS) |
| `npm run web` | Inicia a versão web |
| `npm run typecheck` | Valida os tipos com `tsc --noEmit` |
| `npm test` | Executa os testes Jest (use `npx jest --runInBand` para rodar em série) |
| `npx expo-doctor` | Diagnostica dependências e configuração do projeto |

---

## 🔌 API e ambiente

O cliente HTTP já está pronto em `src/services/api.ts`. Crie um `.env` local a partir do modelo:

```bash
cp .env.example .env
```

```env
# URL base da API do ModaLink (sem barra no final)
EXPO_PUBLIC_API_URL=http://localhost:5000/api
```

- O valor `http://localhost:5000/api` é **placeholder** — ajuste a porta/URL conforme o backend do ModaLink.
- **Celular via USB:** rode `adb reverse tcp:5000 tcp:5000` (ou a porta da API) para o `localhost` do aparelho apontar para o PC.
- **Celular via Wi-Fi:** use o IP do PC na rede, por exemplo `http://192.168.0.10:5000/api`.
- O token de sessão é guardado em `expo-secure-store` (nunca em AsyncStorage) e enviado como `Authorization: Bearer <token>`.
- O `.env` é local e está no `.gitignore` — não versionar.

> A integração real com a API do ModaLink ainda não está ligada; o Login segue demonstrativo.

---

## ✅ Validação e qualidade

Antes de cada commit:

```bash
npm run typecheck
npx jest --runInBand
npx expo-doctor
```

### Regras de ouro

- Estilo sempre via `useTheme()` e tokens — evitar cores/tamanhos hardcoded.
- Fonte sempre via `fontFamily` (nunca `fontWeight`).
- Barras e rodapés com `useSafeAreaInsets()` (o `BottomNavigation` já resolve).
- Alvos de toque confortáveis (44–52dp) e `accessibilityLabel` em botões icônicos.
- `npm run typecheck` + testes OK antes de todo commit; commit e push sempre.

---

## 🗺️ Próximos passos

1. [ ] **Criar o design system do ModaLink** — paleta, tokens (cores, tipografia, spacing, radius, shadows), tema claro/escuro, ícones e assets oficiais; atualizar `src/design-system/tokens.ts`, `token.json` e o teste de paridade.
2. [ ] Aplicar a identidade visual no app (ícone, splash, adaptive icons, tagline oficial e cor primária).
3. [ ] Adaptar as telas de exemplo para o domínio do ModaLink: **Produtos, Clientes, Vendas, Catálogo e CRM**; substituir dados mockados.
4. [ ] Integrar Login e telas com a API real do ModaLink (definir URL/porta no `.env` e endpoints).
5. [ ] Testar no Galaxy S24 FE via Expo Go e preparar build EAS/APK.

---

## 📦 Build e APK

Ainda **não existe APK gerado**. Quando o app estiver pronto para teste externo, o caminho recomendado é o **EAS Build** com perfil `preview` e `buildType: "apk"` (o `eas.json` será criado na etapa de build).

---

## 🔗 Links úteis

- [ModaLink ERP — Notion](https://app.notion.com/p/3e1fa00cbef081549d0aeb2e04727eb6)
- [ModaLink Mobile — Progresso no Notion](https://app.notion.com/p/440fa00cbef081699708c67185613bbc)
- [Template oficial de apps mobile — `rn-app-template`](https://github.com/consultorluisdev/rn-app-template)
- [Guia — Apps Mobile React Native + Expo](https://github.com/consultorluisdev/rn-app-template/blob/main/docs/GUIA_APPS_MOBILE_RN.md)
- [Design System do template](https://github.com/consultorluisdev/rn-app-template/blob/main/docs/DESIGN_SYSTEM.md)

---

<p align="center">Feito com 🛍️ para o ModaLink ERP</p>
