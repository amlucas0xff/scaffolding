# ts-cli

Modelo de programa de terminal em TypeScript, publicável no npm.

```bash
cp -r ~/dev/scaffolding/templates/ts-cli meu-cli
cd meu-cli
# troque "name" e "bin" no package.json
pnpm install
pnpm dev greet mundo
```

## Comandos

| Comando | O que faz |
|---|---|
| `pnpm dev ARGS` | Executa direto do fonte com `tsx`, sem compilar |
| `pnpm build` | Compila para `dist/cli.js`, já com shebang e permissão de execução |
| `pnpm test` | Testes com `vitest` |
| `pnpm typecheck` | `tsc --noEmit` |
| `pnpm check` | Lint e formato com `biome` |
| `pnpm lint:package` | `publint` |
| `pnpm release` | `bumpp` sobe a versão e publica |

## Este modelo é derivado, não adotado

A varredura de **942 repositórios** não encontrou **nenhum** modelo de CLI em
TypeScript que passasse no D6. Todo resultado era boilerplate de aplicação
React, Next.js ou React Native.

Então este modelo foi construído lendo dois produtos reais: `opencode`
(197.061 ⭐) e `pi` (89.535 ⭐). Não há um modelo de origem.

## Proveniência (D15)

| Escolha | Referência | SHA |
|---|---|---|
| `biome` para lint e formato | `earendil-works/pi` | `9d2ec7f` |
| Bundler simples, sem framework de build | `earendil-works/pi` (usa esbuild direto) | `9d2ec7f` |
| ESM | `anomalyco/opencode`, `earendil-works/pi` | `8a55ba7`, `9d2ec7f` |
| `tsdown` como bundler | `antfu/eslint-config` | `56bf756` |
| `pnpm` | `antfu/eslint-config`, `unjs/unbuild` | `56bf756`, `cf1c303` |
| `vitest` | `antfu/eslint-config`, `unjs/unbuild` | `56bf756`, `cf1c303` |
| `bumpp` para release | `antfu/eslint-config` | `56bf756` |
| `publint` | nenhuma — decisão nº 8 do portão (D16) | — |

## Por que a lógica não fica em `cli.ts`

O `src/cli.ts` só lê `process.argv`, escreve na saída e define o código de
saída. Toda a lógica está em `args.ts` e `commands.ts`, e a função `run()`
**devolve** o texto em vez de imprimi-lo.

Isso é o que torna os 8 testes possíveis sem abrir um processo. É a mesma
razão pela qual o modelo `go-cli` separa `cmd/app/main.go` de `internal/cli`.

## Sem dependências de execução

O `package.json` não tem `dependencies`, só `devDependencies`. A análise de
argumentos é feita à mão, em 20 linhas.

Se o seu CLI crescer a ponto de precisar de subcomandos aninhados,
autocompletar ou ajuda gerada, troque por uma biblioteca. Até lá, uma
dependência a menos é uma dependência a menos para atualizar.

## Distribuição

Este modelo publica no npm e roda com Node. **Binário único não está aqui** —
pelo D3, esse caso é do modelo `bun-cli`, que fica para a fase 2
(`bun build --compile`). O `deno compile` faz o mesmo e o deno já está
instalado nesta máquina.

## Verificado em 2026-08-13

- `tsc --noEmit` — limpo
- `vitest` — 8 testes passam
- `biome check` — limpo
- `tsdown` — gera `dist/cli.js` de 1,67 kB, com shebang e bit de execução
- Binário testado: `greet`, `--loud`, `--version`, comando desconhecido,
  argumento faltando, e saída 1 sem argumentos
- `publint` — "All good!"
- `npm publish --dry-run` — tarball com 2 arquivos, 1,3 kB
