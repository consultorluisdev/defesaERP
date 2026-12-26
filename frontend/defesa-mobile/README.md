<div align="center">

# 📱 Defesa Mobile

**App de campo da Defesa Civil de Brusque - SC**

[![Expo](https://img.shields.io/badge/Expo-SDK%2058-000020?logo=expo&logoColor=white)](https://expo.dev)
[![React Native](https://img.shields.io/badge/React%20Native-0.88-61DAFB?logo=react&logoColor=black)](https://reactnative.dev)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-6.0-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Status](https://img.shields.io/badge/status-P1%20conclu%C3%ADdo-22C55E)]()

</div>

---

## 📋 Sobre

O **Defesa Mobile** é o aplicativo de campo da **Defesa Civil de Brusque - SC**, parte do ecossistema **DefesaERP**. O ERP e o painel web ficam separados; o app mobile consome a API do DefesaERP e é focado no trabalho do **vistoriador** em campo.

> **Estado atual:** fluxo demonstrativo navegável (P0 concluído e testado em Galaxy S24 FE via Expo Go). A integração real com a API entra nas próximas etapas — os dados exibidos hoje são **dados de demonstração** e estão identificados na interface.

---

## 🚦 Status do projeto

| Etapa | Status | Descrição |
|---|---|---|
| **P0 — Base navegável** | ✅ Concluído | Design system, navegação, telas demo de Login, Home, Vistorias, Detalhes, Nova Vistoria, Mapa e Perfil |
| **P1 — Configuração e base de API** | ✅ Concluído | Identidade do app, cliente HTTP com token seguro, `.env.example`, README e validação |
| **Integração real com a API** | ⏳ Próxima | Login real, vistorias da API, envio de formulário e fotos |
| **Build / APK** | ⏳ Futuro | Distribuição via EAS Build (ver [Build e APK](#-build-e-apk)) |

**Última validação:** `typecheck` OK, Jest 10/10 (paridade + cliente API), `expo-doctor` 20/20 e fluxo completo + módulos operacionais revalidados no Galaxy S24 FE.

---

## ✨ Funcionalidades (fase demo)

- **Login** — usuário/senha, mostrar/ocultar senha, "Lembrar-me", loading simulado, "Esqueci minha senha" com alerta e entrada no app. Botões visuais **Entrar com Google** (logo oficial em SVG) e **Entrar com gov.br** (azul gov.br + silhueta de usuário) — por enquanto exibem alerta "Em breve"; a integração OAuth fica para a etapa da API.
- **Home** — marca DEFESA MOBILE, saudação, aviso de notificações, cards de resumo (Pendentes, Em execução, Concluídas), **Módulos operacionais** (Ocorrências, Alertas, Relatórios, Checklist e Equipes), seção "Minhas Vistorias" com atalho "Ver todas" e lista "Próximas Vistorias".
- **Módulos operacionais** — fileira compacta de atalhos com ícone + rótulo na Home; abrem 5 telas de Stack com cabeçalho e botão voltar (placeholders "Em breve" para Ocorrências, Alertas, Relatórios, Checklist e Equipes). Ícones e metadados centralizados em `src/design-system/icons.ts`.
- **Vistorias** — lista de vistorias demo com prioridade e endereço; estado vazio preparado; a aba é preservada ao voltar dos detalhes.
- **Detalhes da Vistoria** — protocolo, prioridade, título, endereço, horário e aviso de dados de demonstração.
- **Nova Vistoria** — tela inicial com indicador de etapas (Dados, Endereço, Fotos, Revisão) e formulário em construção.
- **Mapa** — placeholder da futura visualização de ocorrências na região.
- **Perfil** — dados do vistoriador, seletor de tema **Claro / Escuro / Sistema** (persistido) e botão **Sair**.
- **Tema** — claro, escuro e sistema com persistência via Zustand + AsyncStorage.

Os dados demo ficam em `src/data/demo.ts` e usam os tipos de prioridade `URGENTE`, `ALAGAMENTO` e `DOENÇA`.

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

## 📂 Estrutura

```text
frontend/defesa-mobile/
├── index.ts                         # Entry point (registerRootComponent)
├── app.json                         # Configuração Expo (nome, package, ícones)
├── package.json                     # Dependências e scripts
├── assets/                          # Ícone, splash, adaptive icons e favicon
└── src/
    ├── App.tsx                      # Fontes + SafeAreaProvider + RootNavigator
    ├── config/
    │   └── app.ts                   # Identidade do app
    ├── components/
    │   ├── InspectionCard.tsx       # Card de vistoria + PRIORITY_META
    │   └── ui/                      # Design system (Button, Input, Card, Header, ModuleCard, ModulePlaceholder...)
    ├── data/
    │   └── demo.ts                  # Vistorias de demonstração
    ├── design-system/               # Tokens, tema claro/escuro, ícones de módulos (icons.ts), token.json e teste de paridade
    ├── navigation/
    │   ├── RootNavigation.tsx       # Stack: Login → Main → Detalhes e módulos operacionais
    │   ├── MainTabs.tsx             # Tabs: Home, Vistorias, Nova, Mapa, Perfil
    │   └── types.ts                 # Tipos dos parâmetros de navegação
    ├── screens/
    │   ├── LoginScreen.tsx
    │   ├── HomeScreen.tsx
    │   ├── InspectionsScreen.tsx
    │   ├── InspectionDetailsScreen.tsx
    │   ├── NewInspectionScreen.tsx
    │   ├── MapScreen.tsx
    │   ├── ProfileScreen.tsx
    │   ├── OccurrencesScreen.tsx
    │   ├── AlertsScreen.tsx
    │   ├── ReportsScreen.tsx
    │   ├── ChecklistScreen.tsx
    │   └── TeamScreen.tsx
    ├── services/
    │   ├── api.ts                   # Cliente HTTP + token seguro
    │   └── __tests__/
    │       └── api.test.ts          # Testes do cliente HTTP e do token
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

```powershell
cd frontend/defesa-mobile
npm install
```

### No celular (Wi-Fi)

```powershell
npm start
```

Abra o **Expo Go** no celular e escaneie o QR code (no Android, use **Scan QR code**). Na primeira execução, permita o Node.js em **redes privadas** no firewall do Windows.

Se a rede Wi-Fi bloquear a conexão entre dispositivos (isolamento de clientes), use o túnel:

```powershell
npm run start:tunnel
```

### No celular via USB (recomendado para testes)

Com o celular conectado e autorizado no ADB:

```powershell
adb reverse tcp:8081 tcp:8081
npx expo start --localhost
# abra o Expo Go apontando para exp://127.0.0.1:8081
```

> Se usar outra porta (ex.: `--port 8083`), faça o reverse da mesma porta: `adb reverse tcp:8083 tcp:8083`.
> Em caso de cache antigo: `npx expo start --clear`.

### Na web

```powershell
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

## 🔌 Configuração da API

O app tem um modelo de ambiente em `.env.example`. Copie para `.env` e ajuste a URL:

```env
# URL base da API do DefesaERP (sem barra no final)
EXPO_PUBLIC_API_URL=http://localhost:5105/api
```

- **API local:** a API .NET sobe em `http://localhost:5105` (rotas em `/api/...`).
- **Celular via USB:** rode `adb reverse tcp:5105 tcp:5105` para que o `localhost` do aparelho aponte para o PC.
- **Celular via Wi-Fi:** use o IP do PC na rede, por exemplo `http://192.168.0.10:5105/api` (não use `localhost` no aparelho).
- **Produção:** defina a URL pública da API no `.env` do build.
- O token de sessão é guardado em `expo-secure-store` (nunca em AsyncStorage), e o cliente HTTP envia `Authorization: Bearer <token>` quando há token salvo.

> A integração real com a API ainda não está ligada nesta fase; o Login continua demonstrativo.

---

## ✅ Validação e qualidade

Antes de cada commit:

```powershell
npm run typecheck
npx jest --runInBand
npx expo-doctor
```

Resultado da última rodada (P1):

- `npm run typecheck` → OK
- `npx jest --runInBand` → 10/10 testes (paridade de tokens/raios + cliente HTTP/token)
- `npx expo-doctor` → 20/20 checks
- **Galaxy S24 FE (Expo Go 58):** Login/Esqueci senha, Home, sino de notificações, Vistorias → Detalhes → voltar (botão do cabeçalho) preservando a aba, Módulos operacionais (5 cards → tela respectiva → Voltar), Nova Vistoria, Mapa, Perfil → temas Claro/Escuro/Sistema → Sair e login demo — sem erros RN/FATAL.

### Regras de ouro

- Estilo sempre via `useTheme()` e tokens — evitar cores/tamanhos hardcoded.
- Fonte sempre via `fontFamily` (nunca `fontWeight`).
- Barras e rodapés com `useSafeAreaInsets()` (o `BottomNavigation` já resolve).
- Alvos de toque confortáveis (44–52dp) e `accessibilityLabel` em botões icônicos.
- Texto em português, com dados demo sempre rotulados como **Dados de demonstração**.

---

## 🗺️ Roadmap

### P1 — Configuração e base de API (6 itens)

- [x] **1. `src/config/app.ts`** — identidade do app (`APP_NAME = 'Defesa Mobile'`, marca `DEFESA`/`MOBILE`, tagline `Defesa Civil de Brusque - SC`, versão `1.0.0`).
- [x] **2. `src/services/api.ts`** — cliente HTTP com `EXPO_PUBLIC_API_URL`, `Authorization: Bearer`, `ApiError` e token no `expo-secure-store`.
- [x] **3. `expo-secure-store`** — instalar com `npx expo install expo-secure-store`.
- [x] **4. `.env.example`** — modelo de variáveis de ambiente com `EXPO_PUBLIC_API_URL`.
- [x] **5. `README.md`** — este documento (visão geral, status, funcionalidades demo, stack, estrutura, como rodar, env/API, roadmap e APK).
- [x] **6. Validação e entrega** — `typecheck`, Jest, `expo-doctor`, teste no S24 FE e commit/push.

### Próximas etapas

1. Integrar Login e telas com a API real do DefesaERP.
2. Substituir `src/data/demo.ts` pelas respostas da API.
3. Evoluir Nova Vistoria (formulário, fotos, checklist e assinatura), Mapa e Detalhes.
4. Testes de componentes/store (Testing Library) e ESLint/Prettier.
5. Migrar estilos hardcoded restantes para tokens do design system.
6. Build EAS e apresentação ao diretor.

---

## 📦 Build e APK

Ainda **não existe APK gerado**. Hoje o app roda no Galaxy S24 FE via **Expo Go + Metro**.

O caminho recomendado para gerar o APK é o **EAS Build** com um perfil `preview` usando `buildType: "apk"` (o `eas.json` será criado na etapa de build). Build local exigiria JDK 17 + Android SDK configurados na máquina.

---

## 🔗 Links úteis

- [README do DefesaERP](../../README.md)
- [Template oficial de apps mobile](../../templates/rn-app/README.md)
- [Guia — Apps Mobile React Native + Expo](../../Docs/GUIA_APPS_MOBILE_RN.md)
- [Progresso no Notion — Defesa Mobile](https://app.notion.com/p/43ffa00cbef0817186f4dba737b09f09)

---

<p align="center">Feito com 🧡 para a Defesa Civil de Brusque - SC</p>
