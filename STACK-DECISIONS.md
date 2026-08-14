# Portão de decisão (D14) — proposta, aguardando aprovação

**Data:** 2026-08-13
**Estado:** NADA foi escrito ainda. Este arquivo é o portão do D14.

Toda linha abaixo tem evidência lida dos arquivos de configuração reais das
referências clonadas em `references/`, com o SHA registrado. Nenhuma linha é
preferência minha.

SHAs lidos: ver `.refs-shas.tsv`.

---

## Evidência transversal

### O que é unânime entre as referências

| Convenção | Onde aparece |
|---|---|
| `ruff` para lint e formatação em Python | attrs, structlog, template oficial FastAPI |
| `pytest` | attrs, structlog, simonw, template oficial FastAPI |
| `golangci-lint` | gum, bubbletea, cobra, goreleaser |
| `goreleaser` para distribuir binário Go | gum, bubbletea, goreleaser |
| `pnpm` como gerenciador em projetos TS de biblioteca | antfu, unbuild, ts-reset |
| `vitest` como executor de testes | antfu, unbuild |

### O que está genuinamente dividido

**Lint em TypeScript — quatro respostas diferentes, sem vencedor:**

| Referência | Escolha |
|---|---|
| opencode | `oxlint` + prettier |
| pi (Mario Zechner) | `biome` |
| antfu, unbuild | `eslint` |
| sindresorhus (np, execa) | `xo` |

**Verificador de tipos nativo em ascensão:** `@typescript/native-preview`
(`tsgo`) aparece em **opencode e pi**, os dois projetos mais recentes e mais
ativos da lista. Nenhum dos projetos de biblioteca o usa ainda.

### Uma evidência contra a minha própria proposta

O D10 propôs auditar pacotes npm com `publint` e `arethetypeswrong`.
**Nenhuma das referências TS usa essas ferramentas.** O `ts-reset` usa
`check-export-map`; o resto não audita empacotamento.

Isto não invalida as ferramentas — elas pegam erros reais. Mas eu prometi
decidir por evidência, e a evidência aqui não sustenta a minha proposta.
A decisão é sua (contestada nº 8).

---

## `py-cli`

| Item | Proposta | Evidência |
|---|---|---|
| Gerenciador | `uv` | D3. Astral define o padrão atual |
| Build backend | `hatchling` | attrs, structlog e o template oficial do FastAPI, todos |
| Lint + formato | `ruff` | Unânime |
| Testes | `pytest` | Unânime |
| Tipos | `mypy --strict` | structlog e template oficial do FastAPI |
| Layout | `src/` | attrs e structlog usam `src/`; simonw não |
| CI | GitHub Actions, matriz de versões do Python | simonw (3.10 → 3.14) |
| Publicação | PyPI trusted publishing | template do simonw |
| Biblioteca de CLI | **contestada** | ver nº 4 |

**Divergência importante.** O Simon Willison é o outlier: `setuptools`, sem
`ruff`, sem `mypy`, dependências mínimas. Ele otimiza para "funciona em
qualquer lugar". Hynek e a equipe do FastAPI otimizam para rigor. A proposta
acima segue o segundo grupo, mas o primeiro é uma escolha defensável.

## `py-api`

Igual a `py-cli`, mais:

| Item | Proposta | Evidência |
|---|---|---|
| Framework | `fastapi[standard]` | `fastapi/full-stack-fastapi-template` @ `c350936` |
| Tipos | `mypy` com `strict = true` | mesmo template, literal |
| Python mínimo | `>=3.14` | mesmo template |
| `ruff target-version` | `py314` | mesmo template |

**Corte deliberado.** O template oficial é *full-stack*: traz frontend React,
Postgres, Docker Compose, Traefik e migrações. Isso é muito mais do que uma
API. A proposta é extrair **apenas `backend/`** e descartar o resto.

Observação: aquele template também traz `.claude/` e `.agents/`. Pela Q5 isso
é só critério de desempate, não requisito.

## `ts-lib`

| Item | Proposta | Evidência |
|---|---|---|
| Gerenciador | `pnpm` | antfu, unbuild, ts-reset |
| Módulos | ESM (`"type": "module"`) | opencode, pi, execa, unbuild, antfu |
| Build | **contestado** | ver nº 1 |
| Lint | **contestado** | ver nº 2 |
| Testes | `vitest` | antfu, unbuild |
| Typecheck | `tsc --noEmit` | antfu |
| Release | **contestado** | ver nº 7 |
| Auditoria de pacote | **contestada** | ver nº 8 |

## `ts-cli`

Não existe referência-modelo. Derivado de dois produtos reais:

| Item | Proposta | Evidência |
|---|---|---|
| Base | igual a `ts-lib` | coerência entre os modelos |
| Bundler | `esbuild` | pi usa esbuild direto, sem bundler pesado |
| Distribuição | npm, executável via `bin` | fase 1. Binário único fica para `bun-cli`, fase 2 |

A varredura de 942 repositórios encontrou **zero** modelos de CLI em
TypeScript. Este modelo é inteiramente derivado, não adotado.

## `go-cli`

| Item | Proposta | Evidência |
|---|---|---|
| Lint | `golangci-lint` | gum, bubbletea, cobra, goreleaser — unânime |
| Distribuição | `goreleaser` | gum, bubbletea, goreleaser — unânime |
| Testes | `testing` da biblioteca padrão | todos |
| Executor de tarefas | **contestado** | Taskfile (charm, goreleaser) vs Makefile (cobra) |
| Framework de CLI | **contestado** | ver nº 6 |

---

## As oito decisões contestadas

Nenhuma tem resposta única na evidência. Preciso da sua escolha.

1. **Build de TS:** `tsdown` (antfu; org Rolldown; 3,5 M downloads/semana)
   contra `tsup` (8,0 M/semana, mais maduro) contra `unbuild` (unjs).
2. **Lint de TS:** `eslint` + config do antfu (mais completo) contra `oxlint`
   (opencode; muito mais rápido) contra `biome` (pi; lint + formato juntos).
3. **Build backend Python:** `hatchling` (Hynek, FastAPI oficial) contra
   `setuptools` (simonw; menos dependências).
4. **Biblioteca de CLI em Python:** `click` (usado pelo simonw) contra
   `typer` (do autor do FastAPI; tipado).
5. **Tipos em Python:** `mypy --strict` (maduro) contra `ty` da Astral
   (19.456 ⭐; já presente no `pyproject.toml` do template oficial do FastAPI,
   ao lado do mypy).
6. **CLI em Go:** `cobra` (padrão de fato) contra `flag` da biblioteca padrão
   (sem dependência; suficiente para CLIs simples).
7. **Release em TS:** `changesets` (ts-reset) contra `bumpp` (antfu) contra
   `np` (sindresorhus).
8. **Auditoria de pacote npm:** incluir `publint` + `arethetypeswrong` mesmo
   sem nenhuma referência usá-los, ou seguir a evidência e deixar de fora?

---

# Fase 2

## `ts-web-next`

A varredura de web (448 repositórios, ver `REJECTED.md`) encontrou **zero**
modelos que cobrem fronteira de Módulo numa aplicação Next.js. Este modelo é
derivado, não adotado.

| Item | Proposta | Evidência |
|---|---|---|
| Gerenciador | `pnpm` | coerência com `ts-lib` e `ts-cli` |
| Framework | Next 16.3.1, App Router | padrão oficial; `create-next-app` semeia |
| Build | Turbopack, padrão do Next 16 | probe local: compila em 1,8 s, 6 rotas |
| Compilador | TypeScript 7.0.2 | é o `latest` no npm; probe: `next build` passa |
| Lint | `biome` 2.5.8 | herdado do `ts-lib`. `create-next-app@16.3.1` já aceita `--biome` |
| Testes | `vitest` 4.1.10 | herdado do `ts-lib` |
| Análise de entrada | `zod` 4.4.3 | só nos Adapters, pela regra 4 |
| Forma | pacote único, sem workspace | um só app não paga o custo de workspace (D6) |
| Arquitetura | Módulos profundos | Ousterhout; mecanização lida em `pokemon_cards@09c4d92` |
| Cobertura de fronteira | `tools/check-boundary.mjs`, 118 linhas | **contestado — ver abaixo** |
| Persistência | nenhuma | D18: congelar um ORM no modelo é inchaço |

### Rigor do `tsconfig.json`

Base lida no TSConfig Cheat Sheet do Matt Pocock, em 2026-08-13.

Três desvios, todos declarados no README do modelo:

| Desvio | Motivo |
|---|---|
| `+ exactOptionalPropertyTypes` | os resultados tipados dependem de opcional que não mente |
| `+ noFallthroughCasesInSwitch` | os Adapters usam `switch` exaustivo sobre o resultado |
| `target: ES2023`, não `ES2022` | coerência com o `ts-lib` venceu fidelidade literal |

### Configuração de ambiente

`INVITE_VALIDITY_MINUTES` — inteiro positivo, padrão 60. Lido uma vez, na
partida, em `src/composition/runtime.ts`. Falha fechada.

### O item contestado: cobertura de fronteira

O modelo usa um verificador escrito à mão, de 118 linhas e zero dependências.

A varredura de web achou uma alternativa mantida: `sverweij/dependency-cruiser`
(7.057 ⭐, MIT, ativo). Pela D6, ferramenta de auditoria vence opinião própria.

Das cinco regras do verificador, quatro são regras de grafo de importação, e o
`dependency-cruiser` faz as quatro. A quinta — "o `index.ts` público exporta só
tipos" — é regra de exportação, e ele não faz.

Decisão pendente. Ver a pergunta aberta no fim do `DECISIONS.md`.
