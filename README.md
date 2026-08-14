# scaffolding

Modelos de projeto verificados, e os projetos de referência de onde eles vieram.

Para começar um projeto novo:

```bash
cp -r ~/dev/scaffolding/templates/py-cli meu-projeto
```

## Modelos

| Pasta | O que é | Pilha |
|---|---|---|
| [`templates/py-cli`](templates/py-cli) | Programa de terminal em Python | uv, hatchling, typer, ruff, mypy --strict, pytest |
| [`templates/py-api`](templates/py-api) | API em Python | uv, hatchling, FastAPI, ruff, mypy --strict, pytest |
| [`templates/ts-lib`](templates/ts-lib) | Biblioteca em TypeScript | pnpm, tsdown, biome, vitest, bumpp, publint |
| [`templates/ts-cli`](templates/ts-cli) | Programa de terminal em TypeScript | pnpm, tsdown, biome, vitest, bumpp, publint |
| [`templates/go-cli`](templates/go-cli) | Programa de terminal em Go | cobra, golangci-lint, goreleaser |
| [`templates/ts-web-next`](templates/ts-web-next) | Aplicação web com Módulos profundos | pnpm, Next 16, React 19, TS 7, biome, vitest, zod |

Fase 2, ainda não escritos: `ts-spa-vite`, `rust-cli`, `bun-cli`.

## Como isto foi decidido

Não por popularidade. A ordem de autoridade (D6) é:

1. Padrão oficial da linguagem — falhar aqui é rejeição
2. Ferramentas de auditoria executadas de verdade
3. Pessoas que mantêm ferramentas que outros usam
4. Estrelas, só para desempatar

A regra que mais cortou: **se uma configuração existe, ela precisa se
justificar**. Modelos com husky, commitlint, devcontainer e semantic-release
foram rejeitados por padrão.

| Arquivo | O quê |
|---|---|
| [`DECISIONS.md`](DECISIONS.md) | As 16 decisões, com o motivo de cada uma |
| [`STACK-DECISIONS.md`](STACK-DECISIONS.md) | A evidência lida das referências, escolha por escolha |
| [`REJECTED.md`](REJECTED.md) | O que foi rejeitado, e por quê |
| [`GENERATORS.md`](GENERATORS.md) | Onde um gerador vence um modelo |

## O que a busca encontrou

Varredura de **1.663 resultados, 942 repositórios únicos**, com filtros de
licença, atividade e estrelas aplicados no servidor.

O resultado mais útil foi negativo: **para quatro dos cinco modelos, não
existe scaffold bom no GitHub.**

- `ts-cli` — zero candidatos em 942 repositórios
- `ts-lib` — um só, e resolve monorepo, não publicação
- `go-cli` — nada acima de 145 estrelas; tudo é serviço web
- `py-cli` — três candidatos, todos abaixo de 400 estrelas
- `py-api` — única exceção, com concorrência real

Por isso os modelos foram **escritos**, extraindo convenções de produtos
reais, e não adotados de repositórios-modelo.

Segunda varredura, para o modelo de web: **636 resultados, 448 repositórios
únicos**. Mesmo resultado negativo, por um caminho diferente.

Os dois mundos não se tocam. Nenhum repositório aparece nos dois blocos da
busca. O mundo de modelos de Next.js é produto SaaS pronto. O mundo de
disciplina de arquitetura é back-end, e nem é de TypeScript — 68 dos
resultados são C#.

Um único repositório em 448 combina Next.js com arquitetura declarada:
`0xkuze/next-hexagonal-architecture`, 66 estrelas, sem nada que cubra a
fronteira.

## Referências

Os projetos de referência não entram no controle de versão. Para trazê-los:

```bash
./scripts/sync-references.sh
```

Isso clona 20 projetos (`--depth 1`) em `references/`, entre eles `opencode`,
`pi`, `uv`, `ruff`, `ripgrep`, `cobra`, `goreleaser`, `attrs` e `structlog`.
Eles são material de leitura: respondem **por quê**. Nunca copie deles.

Cada modelo tem, no seu README, uma tabela de proveniência: cada escolha, a
referência de onde veio, e o commit exato que foi lido.

## Verificação contínua

Todo modelo foi executado de verdade, não conferido de olho: instalação,
build, testes e ferramentas de auditoria (`ruff`, `mypy --strict`,
`staticcheck`, `publint`, `shellcheck`). Os que publicam pacote também
passaram por publicação simulada.

O fluxo [`verify-templates.yml`](.github/workflows/verify-templates.yml)
repete tudo isso **toda segunda-feira**. Sem ele, a verificação seria uma
foto de 2026-08-13 que envelhece em silêncio.
