# Design System — DefesaERP

> **Levantamento:** 20/12/2026
> **Escopo:** `frontend/defesa-web` (React 19 + Vite + Tailwind v4) e `frontend/defesa-mobile` (React Native/Expo)
> **Tipo:** documento de diagnóstico e plano de correção. **Nenhum código-fonte foi alterado nesta etapa.**
> **Relação com outros docs:** o erro de compilação dos tokens já aparece como bloqueador **P2-14** em [AUDITORIA.md](./AUDITORIA.md). Este documento detalha apenas o design system.

---

## Resumo executivo

O design system **existe como definição de tokens**, mas hoje está **incompleto, quebrado e não utilizado**:

- Os tokens web não compilam (`npx tsc --noEmit` falha em `design-system/index.ts` e `spacing/tokens.ts`).
- O Tailwind do projeto é v4 e **não carrega** o `tailwind.config.js` v3 onde as cores foram registradas — nenhuma classe `primary-*` é gerada.
- Nenhum componente web importa o design system; as telas usam a paleta padrão do Tailwind e cores hex fixas.
- Os tokens do mobile dizem ser "mapeados do web", mas **divergiram** em cores, raios, tipografia e sombras.
- Não há biblioteca de componentes base (Button, Card, Input etc.) nem documentação de uso.

**Decisão pendente antes de corrigir:** qual paleta é a oficial — a do web (`primary.500 = #FF8000`) ou a do mobile (`primary.500 = #F59E0B`). O restante do roteiro assume o web como fonte de verdade até decisão contrária.

---

## 1. Inventário atual

### 1.1 Web — `frontend/defesa-web/src/design-system/`

| Arquivo | Linhas | Conteúdo |
|---|---|---|
| `index.ts` | 31 | Reexporta tokens e tipos; comentários de uso Web/RN |
| `colors/tokens.ts` | 132 | `primary`, `amber`, `orange`, `zinc`, `slate`, `success`, `info`, `warning`, `error`, `background`, `dark`, `border`, `divider` |
| `typography/tokens.ts` | 65 | `fontFamily`, `fontSize` (`web` em rem + `rn` em sp), `fontWeight`, `lineHeight`, `letterSpacing` |
| `spacing/tokens.ts` | 45 | Escala nomeada (`xs`…`3xl`, inclui `base`) + escala numérica Tailwind (`0`…`24`) |
| `radius/tokens.ts` | 23 | `none`, `sm`, `small`, `medium`, `large`, `xlarge`, `full` |
| `shadows/tokens.ts` | 64 | `none`, `sm`, `md`, `lg`, `xl` com variantes `web` (CSS) e `rn` (React Native) |

Integração pretendida: `frontend/defesa-web/tailwind.config.js` importa `colors` de `./src/design-system` e tenta registrá-las em `theme.extend.colors`.

### 1.2 Mobile — `frontend/defesa-mobile/src/design-system.ts`

| Bloco | Linhas | Conteúdo |
|---|---|---|
| `colors` | 7–116 | Mesmas famílias do web, porém com valores diferentes (ver seção 3) |
| `typography` | 120–160 | `fontFamily`, `fontSize` (números), `fontWeight` (strings `"100"`…`"900"`), `lineHeight` |
| `spacing` | 164–174 | `xs` 4 … `4xl` 64 (pixels) |
| `radius` | 178–185 | `none`, `sm`, `md`, `lg`, `xl`, `full` |
| `shadows` | 189–212 | `none`, `sm`, `md`, `lg` (objetos React Native, sem `xl`) |

Usado em: `src/App.tsx`, `src/components/Header.tsx`, `src/components/SampleScreen.tsx`.

### 1.3 O que **não** existe

- Componentes compartilhados de UI (botões, inputs, cards, badges, modais etc.). O único item em `components/Shared/` é `OperationalPageHeader.tsx`, específico de página.
- Página de documentação, Storybook ou catálogo visual dos tokens/componentes.
- Script/automação que mantenha web e mobile sincronizados.
- Script `typecheck` no `package.json` do web (`build` é apenas `vite build`, que não valida tipos — ver P2-14).

---

## 2. Achados

| ID | Severidade | Tema | Status |
|---|---|---|---|
| DS-01 | Alta | Erros de sintaxe TypeScript nos tokens web | 🔴 Bloqueador (P2-14) |
| DS-02 | Alta | Tailwind v4 não carrega `tailwind.config.js` | 🔴 Aberto |
| DS-03 | Média | Design system não é usado pelo frontend web | 🔴 Aberto |
| DS-04 | Média | Tokens web e mobile divergiram | 🔴 Aberto |
| DS-05 | Baixa | Sem componentes base e sem documentação de uso | 🟡 Parcial (este doc) |

---

### DS-01 — Erros de sintaxe TypeScript nos tokens web

**Arquivos**
- `frontend/defesa-web/src/design-system/index.ts:31`
- `frontend/defesa-web/src/design-system/spacing/tokens.ts:23-24`

**Problema**
1. `index.ts:31` fecha o `export type { ... }` com `as designSystem`, que é sintaxe inválida:
   ```ts
   export type {
     ColorToken,
     // ...
   } as designSystem
   ```
2. `spacing/tokens.ts:23-24` usa chaves não identificadoras sem aspas:
   ```ts
   2xl: { web: "2rem", rn: 32 },
   3xl: { web: "3rem", rn: 48 },
   ```

**Evidência (20/12/2026)**
```text
$ npx tsc --noEmit -p tsconfig.app.json
src/design-system/index.ts(31,3): error TS1005: ';' expected.
src/design-system/spacing/tokens.ts(23,4): error TS1351: An identifier or keyword cannot immediately follow a numeric literal.
... (erros em cascata até a linha 42)
Exit code: 1
```
O `npm run build` (`vite build`) passa porque não faz type-check e nada do app importa esses arquivos. O `tsconfig.app.json` também está órfão/divergente (P2-14); validar com `tsconfig.json` e `tsconfig.app.json`.

**Correção esperada**
1. Corrigir a sintaxe de `index.ts` (provavelmente remover `as designSystem`; se a intenção era agrupar exports, usar namespace válido ou apenas os exports nomeados).
2. Colocar aspas nas chaves `"2xl"` e `"3xl"` (avaliar também padronizar as chaves numéricas `"0"`…`"24"`).
3. Rodar `npx tsc --noEmit`, `npm run lint` e `npm run build` até os três passarem.

**Critérios de aceite**
- [ ] `npx tsc --noEmit` passa sem erros nos arquivos de `design-system`.
- [ ] `npm run lint` passa.
- [ ] `npm run build` continua passando.
- [ ] `import { colors, typography, spacing, radius, shadows } from "@/design-system"` tipa corretamente.

---

### DS-02 — Tailwind v4 não carrega `tailwind.config.js`

**Arquivos**
- `frontend/defesa-web/package.json` (`tailwindcss ^4.3.0`, `@tailwindcss/vite ^4.3.0`)
- `frontend/defesa-web/vite.config.js` (plugin `tailwindcss()`)
- `frontend/defesa-web/src/index.css:1` (`@import "tailwindcss";`)
- `frontend/defesa-web/tailwind.config.js` (formato v3: `content`, `theme.extend`, `export default`)

**Problema**
No Tailwind v4 o config JS **não é carregado automaticamente**; `src/index.css` não tem `@config` nem `@theme`. Logo o `tailwind.config.js` é ignorado e as cores customizadas registradas nele não geram utilitários:

- `primary-*`
- `success-*`, `info-*`, `warning-*`, `error-*`
- `background`, `dark-*`, `border`, `divider`

Os componentes só funcionam com a paleta padrão do Tailwind (`gray`, `slate`, `rose`, `cyan`, `amber`, `orange`, `zinc` etc.), que já vem embutida no v4.

**Correção esperada (escolher uma)**
- **Opção A (recomendada — CSS-first v4):** declarar os tokens em `@theme` dentro de `src/index.css` (ex.: `--color-primary-500: #FF8000;`, `--color-success-500: ...`). Avaliar gerar esse bloco a partir de `colors/tokens.ts` para não duplicar a fonte de verdade.
- **Opção B (compatibilidade):** adicionar `@config "../tailwind.config.js";` no topo de `src/index.css` e validar que o config ESM é aceito pelo Tailwind v4.

**Atenção**
- `border`, `dark` e `background` colidem com nomes/utilitários existentes do Tailwind; revisar o mapeamento antes de expor.
- Só remover `tailwind.config.js` depois de migrar as cores; conferir no CSS gerado (`dist/assets/*.css`) que classes como `bg-primary-500` existem.

**Critérios de aceite**
- [ ] Uma classe de teste (ou componente real) usando `bg-primary-500`/`text-primary-600` é renderizada com a cor correta.
- [ ] `npm run build` gera utilitários das cores customizadas.
- [ ] Existe uma única fonte de verdade para as cores (tokens TS e tema Tailwind sem divergência).
- [ ] `tailwind.config.js` está carregado via `@config` ou removido após migração para `@theme`.

---

### DS-03 — Design system não é usado pelo frontend web

**Evidências (20/12/2026)**
- Busca por `design-system` em `frontend/defesa-web/src` não retorna imports de app (apenas o próprio `index.ts` e o `tailwind.config.js`).
- Nenhuma ocorrência de classes `primary-*` nos componentes.
- Nos 147 arquivos `.ts/.tsx/.css` fora de `design-system`: **85 hex literais** e **13 classes Tailwind arbitrárias com hex** (ex.: `bg-[#071421]` em `components/Dashboard/RiskRadar.tsx:118`).
- `src/index.css:65-120` contém "gambiarras" de compatibilidade para o tema claro sobrescrevendo utilitários legados dark-only: `bg-[#0b1222]`, `bg-[#0b1220]`, `bg-[#111a2c]`, `bg-[#111827]`, `bg-[#1a2332]`, `border-[#1e293b]`, `hover:bg-[#0f1729]`, `hover:bg-[#151f33]` etc.
- `src/contexts/ThemeContext.tsx` alterna a classe `.dark` em `<html>`, salva preferência em `localStorage` (`defesa-theme`) e usa **dark como padrão**.

**Impacto**
Os tokens existem, mas não influenciam a interface. Há duplicação de cores e manutenção em dois lugares (classes Tailwind + blocos de override no CSS), com risco de inconsistência entre telas e temas.

**Correção esperada (evolutiva)**
1. Conectar tokens ao Tailwind (DS-02) e definir semântica de tema (claro/escuro) usando os tokens `background`, `dark`, `border`, `divider`.
2. Migrar as telas aos poucos para utilitários do design system; começar pelos componentes com mais hex literais e depois remover os overrides de `index.css`.
3. Não misturar esta migração com correções funcionais — fazer por módulo/tela.

**Critérios de aceite**
- [ ] Pelo menos um módulo/tela de referência 100% com tokens do design system (sem hex literal).
- [ ] `index.css` sem overrides `html:not(.dark) [class~="bg-[#..."]` para as telas migradas.
- [ ] Tema claro e escuro validados visualmente na tela de referência.

---

### DS-04 — Tokens web e mobile divergiram

O comentário do arquivo mobile diz `"Mapped from the web design system (DefesaERP colors/typography)"`, mas os valores atuais não batem.

| Token | Web (`src/design-system/colors/tokens.ts`) | Mobile (`src/design-system.ts`) |
|---|---|---|
| `primary.300` | `#FDBA74` | `#FDCD96` |
| `primary.400` | `#FB923C` | `#FAB23B` |
| `primary.500` | `#FF8000` | `#F59E0B` |
| `amber.50` | `#FFFBEB` | `#FFFEFE` |
| `amber.300` | `#FCD34D` | `#FCD3E7` (rosa) |
| `amber.400` | `#FBBF24` | `#F8BBD0` (rosa) |
| `amber.500` | `#F59E0B` | `#F48FB1` (rosa) |
| `amber.600` | `#D97706` | `#F06529` |
| `orange.300` | `#FDBA74` | `#FFD6E7` |
| `orange.500` | `#F97316` | `#FF8800` |
| `dark.background` | `#07172D` | `#0F172A` |
| `dark.paper` / `dark.card` | `#102744` | `#1E293B` |
| `dark.surface` | `#06152A` | `#0D1321` |
| `success.950` | `#051210` | não existe |
| `border` / `divider` | `#E2E8F0` / `#F1F5F9` | `#E2E8F0` / `#F1F5F9` (iguais) |

Outras diferenças estruturais:

| Aspecto | Web | Mobile |
|---|---|---|
| `typography.fontSize` | `{ web: "0.75rem", rn: 12 }` | números diretos (`12`, `14`, …) |
| `typography.fontWeight` | números (`100`…`900`) | strings (`"100"`…`"900"`) |
| `typography.fontFamily` | `base`, `monospace`, `baseRN`, `monospaceRN` | `base`, `baseRN`, `monospace` |
| `spacing` | `xs`…`3xl` + `base` + escala numérica `0`…`24` | `xs`…`4xl` (sem escala numérica) |
| `radius` | `none`, `sm` 2, `small` 4, `medium` 6, `large` 8, `xlarge` 12, `full` | `none`, `sm` 4, `md` 6, `lg` 8, `xl` 12, `full` |
| `shadows` | `none`, `sm`, `md`, `lg`, `xl` com `web` + `rn` | `none`, `sm`, `md`, `lg` só RN |
| `shadows.*.rn` | inclui `shadowSpread: 0` | sem `shadowSpread` |

**Pontos de atenção**
- `sm` de `radius` tem valor diferente (web `2`, mobile `4`) e os nomes das demais chaves não coincidem (`small/medium/large/xlarge` vs `md/lg/xl`).
- `shadowSpread` não faz parte da API de sombra do React Native (pode gerar erro de tipo ou ser ignorado); revisar ao alinhar.
- Como são dois projetos separados (`defesa-web` e `defesa-mobile`, sem workspace compartilhado), alinhar exige decidir: cópia sincronizada manualmente com teste de paridade, script de geração a partir de um JSON/fonte única, ou pacote compartilhado.

**Correção esperada**
1. Decidir a paleta oficial (sugestão: manter os valores do web como canônicos).
2. Atualizar `defesa-mobile/src/design-system.ts` para refletir a fonte canônica, mantendo a forma adequada ao RN (números para fontSize, objetos de sombra RN, etc.).
3. Padronizar nomes de `radius` (ou documentar o mapeamento explícito entre web e mobile).
4. Se possível, criar uma fonte única (ex.: `design-system/tokens.json` ou script de sincronização) e um teste simples de paridade.

**Critérios de aceite**
- [ ] Valores de cores web e mobile idênticos para os mesmos tokens.
- [ ] Escalas de `radius` e `spacing` documentadas e sem conflito de significado (`sm` ≠ `sm`).
- [ ] Sombras RN válidas para o TypeScript do projeto mobile.
- [ ] Mobile compila (`expo`/tsc, se configurado) usando os tokens atualizados.

---

### DS-05 — Sem componentes base e sem documentação de uso

**Problema**
Só há tokens. Não há componentes reutilizáveis (Button, Input, Select, Card, Badge, Modal, Table etc.), variações de estado (hover/focus/disabled/loading) ou catálogo visual. Também não havia documentação de como usar os tokens — este arquivo cobre o diagnóstico e a referência mínima.

**Correção esperada (fase 2, depois de DS-01/DS-02/DS-04)**
1. Definir uma lista mínima de componentes base usados em várias telas (ex.: `Button`, `Input`, `Select`, `Card`, `Badge`, `Modal`, `EmptyState`).
2. Implementar em `src/components/ui/` (ou similar) usando Tailwind + tokens.
3. Documentar props e exemplos neste MD ou criar `Docs/DESIGN_SYSTEM_COMPONENTES.md`.
4. Opcional: Storybook ou página interna de demonstração (`/design-system`) — só se houver tempo no plantão.

**Critérios de aceite**
- [ ] Pelo menos `Button`, `Input`, `Card` e `Badge` disponíveis e documentados.
- [ ] Um componente real migrado para usar os componentes base sem regressão visual.

---

## 3. Referência rápida dos tokens web (fonte atual)

> Valores conforme `frontend/defesa-web/src/design-system/`. Corrigir DS-01 antes de importar via TS; até lá servem como referência.

### Cores

| Família | Escala |
|---|---|
| `primary` | 50 `#FFF7ED` · 100 `#FFEDD5` · 200 `#FED7AA` · 300 `#FDBA74` · 400 `#FB923C` · 500 `#FF8000` · 600 `#EA580C` · 700 `#C2410C` · 800 `#9A3412` · 900 `#7C3A17` · 950 `#431407` |
| `amber` | 50 `#FFFBEB` · 100 `#FEF3C7` · 200 `#FDE68A` · 300 `#FCD34D` · 400 `#FBBF24` · 500 `#F59E0B` · 600 `#D97706` · 700 `#B45309` · 800 `#92400E` · 900 `#78350F` · 950 `#451A03` |
| `orange` | 300 `#FDBA74` · 400 `#FB923C` · 500 `#F97316` · 600 `#EA580C` · 700 `#C2410C` · 800 `#9A3412` · 900 `#7C2D12` · 950 `#431407` |
| `zinc` | 50 `#FAFAFA` · 100 `#F4F4F5` · 200 `#E4E4E7` · 300 `#D4D4D8` · 400 `#A3A3A7` · 500 `#737373` · 600 `#52525B` · 700 `#3F3F46` · 800 `#27272A` · 900 `#18181B` · 950 `#0F0F0F` |
| `slate` | 50 `#F8FAFC` · 100 `#F1F5F9` · 200 `#E2E8F0` · 300 `#CBD5E1` · 400 `#94A3B8` · 500 `#64748B` · 600 `#475569` · 700 `#1E293B` · 800 `#0F172A` · 900 `#020617` · 950 `#010409` |
| `success` | 50 `#ECFDF5` · 100 `#D1FAE5` · 500 `#10B981` · 600 `#059669` · 950 `#051210` |
| `info` | 50 `#E0F2FE` · 100 `#BAE6FD` · 500 `#3B82F6` · 600 `#2563EB` |
| `warning` | 50 `#FFFBEB` · 100 `#FEF3C7` · 500 `#F59E0B` · 600 `#EAB308` |
| `error` | 50 `#FEF2F2` · 100 `#FECACA` · 500 `#EF4444` · 600 `#DC2626` · 950 `#1F1F23` |
| `background` | `default` `#F8FAFC` · `paper` `#FFFFFF` · `muted` `#F1F5F9` |
| `dark` | `background` `#07172D` · `paper` `#102744` · `surface` `#06152A` · `card` `#102744` |
| `border` / `divider` | `#E2E8F0` / `#F1F5F9` |

### Tipografia

| Token | Web (rem) | RN (sp) |
|---|---|---|
| `xs` | 0.75rem | 12 |
| `sm` | 0.875rem | 14 |
| `md` | 1rem | 16 |
| `lg` | 1.125rem | 18 |
| `xl` | 1.25rem | 20 |
| `2xl` | 1.5rem | 24 |
| `3xl` | 1.875rem | 30 |
| `4xl` | 2.25rem | 36 |
| `5xl` | 3rem | 40 |
| `6xl` | 3.75rem | 48 |

- `fontFamily.base`: `"Segoe UI", "Helvetica Neue", Arial, sans-serif`
- `fontFamily.monospace`: `"SF Mono", "Fira Mono", "Droid Sans Mono", monospace`
- Peso: 100 a 900 (thin … black)
- `lineHeight`: `none` 1 · `tight` 1.25 · `snug` 1.375 · `normal` 1.5 · `relaxed` 1.625 · `loose` 2
- `letterSpacing`: `tighter` -0.05em · `tight` -0.025em · `normal` 0em · `wide` 0.025em · `wider` 0.05em · `widest` 0.1em

### Espaçamento

| Token | Web | RN (px) |
|---|---|---|
| `xs` | 0.25rem | 4 |
| `sm` | 0.5rem | 8 |
| `md` | 0.75rem | 12 |
| `lg` | 1rem | 16 |
| `base` | 1rem | 16 |
| `xl` | 1.5rem | 24 |
| `2xl` | 2rem | 32 |
| `3xl` | 3rem | 48 |

Escala numérica (estilo Tailwind): `0` 0 · `1` 0.25rem · `2` 0.5rem · `3` 0.75rem · `4` 1rem · `5` 1.25rem · `6` 1.5rem · `8` 2rem · `10` 2.5rem · `12` 3rem · `16` 4rem · `20` 5rem · `24` 6rem (RN: ×16 em px).

### Raio e sombra

- `radius`: `none` 0 · `sm` 2 · `small` 4 · `medium` 6 · `large` 8 · `xlarge` 12 · `full` 9999 (px)
- `shadows`:
  - `none`: `"none"`
  - `sm.web`: `0 1px 2px 0 rgba(0, 0, 0, 0.05)`
  - `md.web`: `0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px 0 rgba(0, 0, 0, 0.06)`
  - `lg.web`: `0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)`
  - `xl.web`: `0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)`
  - variantes `rn` com `elevation` 1/4/8/16, `shadowColor #000`, `shadowRadius` 2/6/15/25.

---

## 4. Roteiro do próximo plantão

### Ordem sugerida

1. **DS-01 (rápido, desbloqueia P2-14):** corrigir sintaxe de `index.ts` e `spacing/tokens.ts`; validar `npx tsc --noEmit`, `npm run lint` e `npm run build`.
2. **Decisão de produto:** confirmar paleta oficial e se o web é fonte de verdade.
3. **DS-02:** registrar tokens no Tailwind v4 via `@theme` (ou `@config`); provar que `bg-primary-500` é gerado.
4. **DS-04:** alinhar `defesa-mobile/src/design-system.ts` à fonte canônica; validar tipos/uso no mobile.
5. **DS-03:** escolher 1 tela piloto e migrar para tokens; remover overrides correspondentes de `index.css`.
6. **DS-05 (se sobrar tempo):** componentes base mínimos (`Button`, `Input`, `Card`, `Badge`) e exemplos.

### Comandos de verificação (web)

```powershell
cd frontend/defesa-web
npx tsc --noEmit
npm run lint
npm run build
```

Validar no CSS gerado que as classes customizadas existem:

```powershell
Select-String -Path dist/assets/*.css -Pattern "primary-500|bg-primary"
```

### Critérios de aceite do design system (fechamento)

- [ ] `npx tsc --noEmit`, `npm run lint` e `npm run build` passam no `defesa-web`.
- [ ] Tokens web importáveis via `@/design-system` com tipos corretos.
- [ ] Cores customizadas geradas pelo Tailwind v4 (`primary-*`, status, superfícies de tema).
- [ ] Paleta oficial decidida e documentada neste arquivo.
- [ ] Tokens mobile alinhados aos do web (ou mapeamento documentado).
- [ ] Pelo menos 1 tela web migrada usando tokens, sem hex literal.
- [ ] `Docs/DESIGN_SYSTEM.md` atualizado com o status de cada DS ao final do plantão.

---

## 5. Prompt para o próximo plantão

```text
Contexto: DefesaERP — frontend/defesa-web (React 19 + Vite + Tailwind v4) e frontend/defesa-mobile.
Leia Docs/DESIGN_SYSTEM.md (achados DS-01 a DS-05) e Docs/AUDITORIA.md (P2-14).

Objetivo: corrigir o design system começando por DS-01.

Regras:
- Fazer uma etapa por vez e mostrar diff + comandos executados.
- Não alterar contratos de API nem outras telas fora do escopo.
- Manter web como fonte de verdade das cores até eu confirmar.
- Ao final, rodar npx tsc --noEmit, npm run lint e npm run build em frontend/defesa-web e atualizar o status em Docs/DESIGN_SYSTEM.md.
```

---

## 6. Arquivos de referência

| Arquivo | Papel |
|---|---|
| `frontend/defesa-web/src/design-system/index.ts` | Barrel de exports dos tokens web (DS-01) |
| `frontend/defesa-web/src/design-system/colors/tokens.ts` | Paleta web |
| `frontend/defesa-web/src/design-system/typography/tokens.ts` | Tipografia web |
| `frontend/defesa-web/src/design-system/spacing/tokens.ts` | Espaçamento web (DS-01) |
| `frontend/defesa-web/src/design-system/radius/tokens.ts` | Raios web |
| `frontend/defesa-web/src/design-system/shadows/tokens.ts` | Sombras web |
| `frontend/defesa-web/tailwind.config.js` | Config v3 que hoje não é carregado (DS-02) |
| `frontend/defesa-web/src/index.css` | Entrada Tailwind v4 + overrides manuais de tema (DS-02/DS-03) |
| `frontend/defesa-web/src/contexts/ThemeContext.tsx` | Alternância claro/escuro via classe `.dark` |
| `frontend/defesa-mobile/src/design-system.ts` | Tokens mobile divergentes (DS-04) |
| `frontend/defesa-mobile/src/App.tsx` | Consumidor dos tokens mobile |
| `frontend/defesa-mobile/src/components/Header.tsx` | Consumidor dos tokens mobile |
| `frontend/defesa-mobile/src/components/SampleScreen.tsx` | Consumidor dos tokens mobile |
