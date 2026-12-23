# Defesa Mobile

App mobile de campo da Defesa Civil (React Native + Expo SDK 58). Ele consome a API do DefesaERP — o ERP fica no back/web.

## Pré-requisitos

- Node.js 20+ e npm
- **Expo Go** instalado no celular (Play Store / App Store)
- Celular e PC na **mesma rede Wi-Fi**

## Rodar no seu celular (alvo: Galaxy S24 FE)

1. Instale as dependências:

   ```powershell
   cd frontend/defesa-mobile
   npm install
   ```

2. Suba o servidor de desenvolvimento:

   ```powershell
   npm start
   ```

3. Abra o **Expo Go** no celular e escaneie o QR code exibido no terminal (no Android, use a opção **Scan QR code** do Expo Go).

4. Na primeira execução o Windows pode pedir para liberar o Node.js no firewall — permita em **redes privadas**.

### Se o celular não conectar

Algumas redes Wi-Fi bloqueiam a comunicação entre dispositivos (isolamento de clientes). Nesse caso use o túnel:

```powershell
npm run start:tunnel
```

### Problemas comuns

- **QR code não abre:** confirme que celular e PC estão no mesmo Wi-Fi; se persistir, use `npm run start:tunnel`.
- **Cache antigo:** rode `npx expo start --clear`.
- **Versão do Expo Go:** o app da Play Store acompanha o SDK mais recente (58). Se o Expo Go pedir atualização, atualize-o.

## Scripts

| Script | Descrição |
|---|---|
| `npm start` | Inicia o Expo em modo desenvolvimento (QR code) |
| `npm run start:tunnel` | Inicia o Expo via túnel (redes restritas) |
| `npm run android` | Abre no emulador Android conectado |
| `npm run typecheck` | Valida os tipos com TypeScript |
| `npx expo-doctor` | Diagnostica dependências e configuração |

## Estrutura

```text
defesa-mobile/
├── index.ts                 # Entry point (registerRootComponent)
├── app.json                 # Configuração do Expo
├── assets/                  # Ícone, splash e favicon
└── src/
    ├── App.tsx              # Carrega as fontes e o RootNavigator
    ├── navigation/          # RootNavigation (Stack) e MainTabs (Bottom Tabs)
    ├── screens/             # Login, Home, Vistorias, Nova, Mapa, Perfil, Detalhes
    ├── components/ui/       # Design system (Button, Input, Card, Header, ...)
    ├── design-system/       # Tokens e temas alinhados ao web (+ teste de paridade)
    └── store/               # themeStore (Zustand + AsyncStorage)
```

## Próximos passos

1. Integrar Login e telas com a API do DefesaERP.
2. Substituir dados mockados (Home, Vistorias) pelas respostas reais.
3. Testar no S24 FE via USB (`adb reverse tcp:8081 tcp:8081` + `npx expo start --localhost`) e depois build com EAS.

> Para consumir a API no celular físico depois, crie um `.env` com
> `EXPO_PUBLIC_API_URL=http://<IP-DO-PC>:5105/api` (não use `localhost` no aparelho).
