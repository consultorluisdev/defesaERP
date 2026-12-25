# App Mobile (Expo)

App mobile do monorepo template: **Expo SDK 58**, **React Native 0.88**, **React 19** e **TypeScript 6**, com suporte a Android, iOS e Web.

Os tokens de design vêm do pacote compartilhado [`@rn-app-template/design-system`](../../packages/design-system) e são reexportados em `src/design-system/`.

## Rodar

Na raiz do monorepo:

```bash
npm install
npm run dev:mobile
```

Ou dentro desta pasta:

```bash
npm start
npm run web
adb reverse tcp:8081 tcp:8081 && npx expo start --localhost
npm run typecheck
npm test
npm run doctor
```

## Identidade e configuração

- `src/config/app.ts` — nome, marca, tagline e versão
- `app.json` — nome, slug, package Android, bundle iOS e ícones
- `package.json` — nome do pacote
- `src/store/themeStore.ts` — chave de persistência do tema (`app-theme`)
- `.env.example` — `EXPO_PUBLIC_API_URL`

> Documentação completa: [README do repositório](../../README.md) e [guia de apps mobile](../../docs/GUIA_APPS_MOBILE_RN.md).
