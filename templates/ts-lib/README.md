# ts-lib

Modelo de biblioteca em TypeScript, publicável no npm.

```bash
cp -r ~/dev/scaffolding/templates/ts-lib minha-lib
cd minha-lib
# troque "name" no package.json
pnpm install
pnpm run check && pnpm typecheck && pnpm test && pnpm build
```

## Comandos

| Comando | O que faz |
|---|---|
| `pnpm build` | Compila com `tsdown` para `dist/`, com tipos |
| `pnpm test` | Testes com `vitest` |
| `pnpm typecheck` | `tsc --noEmit` |
| `pnpm check` | Lint e formato com `biome` |
| `pnpm check:fix` | Corrige o que der |
| `pnpm lint:package` | `publint` — audita o empacotamento |
| `pnpm release` | `bumpp` sobe a versão, cria a tag e publica |

## Proveniência (D15)

| Escolha | Referência | SHA |
|---|---|---|
| `tsdown` como bundler | `antfu/eslint-config` (`tsdown.config.ts`) | `56bf756` |
| `pnpm` | `antfu/eslint-config`, `unjs/unbuild`, `mattpocock/ts-reset` | `56bf756`, `cf1c303`, `81b3b26` |
| ESM (`"type": "module"`) | `execa`, `unbuild`, `opencode`, `pi` | `8017b27`, `cf1c303`, `8a55ba7`, `9d2ec7f` |
| `vitest` | `antfu/eslint-config`, `unjs/unbuild` | `56bf756`, `cf1c303` |
| `tsc --noEmit` para tipos | `antfu/eslint-config` | `56bf756` |
| `bumpp` para release | `antfu/eslint-config` | `56bf756` |
| `prepack` chamando o build | `antfu/eslint-config`, `unjs/unbuild` | `56bf756`, `cf1c303` |
| `exports` incluindo `./package.json` | `antfu/eslint-config` | `56bf756` |
| `biome` | `earendil-works/pi` | `9d2ec7f` |
| `publint` | **nenhuma referência** — ver abaixo | — |

## Uma escolha que contraria a evidência, de propósito

O `publint` **não é usado por nenhuma das 19 referências**. O `ts-reset` usa
`check-export-map`; o resto não audita empacotamento.

Ele entrou mesmo assim (decisão nº 8 do portão, D16). O argumento: as
referências são de gente que domina empacotamento npm de cor. Um modelo serve
para quem não domina. A auditoria substitui a perícia que falta. Custa uma
dependência de desenvolvimento e uma linha de CI.

O `arethetypeswrong` ficou de fora por ser mais nichado.

## Por que `biome` e não `eslint`

O lint em TypeScript não tem consenso entre as referências: o opencode usa
`oxlint` com prettier, o pi usa `biome`, o antfu e o unbuild usam `eslint`, e
o sindresorhus usa `xo`. Quatro respostas diferentes.

O desempate foi a regra anti-inchaço do D6: o `biome` faz lint **e** formato
num binário só. As outras opções exigem duas ferramentas.

## Verificado em 2026-08-13

- `tsc --noEmit` — limpo
- `vitest` — 3 testes passam
- `tsdown` — gera `dist/index.js` e `dist/index.d.ts` (rolldown v1.0.0-beta.45)
- `biome check` — limpo
- `publint` — "All good!"
- `npm publish --dry-run` — tarball com 3 arquivos, 872 B

## O que remover se não precisar

- `publint` — se você não publica no npm.
- `"engines"` — se não quiser exigir uma versão mínima do Node.
