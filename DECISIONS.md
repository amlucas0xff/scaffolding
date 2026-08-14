# Decisões — Biblioteca de Scaffolding

**Data:** 2026-08-13
**Estado:** D1–D16 fechadas na fase 1. D17–D21 fechadas na fase 2. Q1 em aberto.

## Objetivo

Parar de configurar projetos do zero. Manter uma biblioteca local de modelos
prontos e de projetos de referência, em `~/dev/scaffolding/`.

## Critério central

O critério **não** é "o que eu já faço". É "qual é a prática correta".
Os repositórios em `~/dev` servem apenas para decidir **quais** tecnologias
entram na lista. Eles não definem **como** o modelo é construído.

## Decisões fechadas

### D1 — Resultado final: biblioteca local materializada
Não é um relatório. Os projetos ficam em disco, prontos para uso.

### D2 — Dois tipos de alvo, guardados de formas diferentes
- **Repositório-modelo** → vira pasta em `templates/`.
- **Gerador** (ex.: `create-next-app`, `uv init`) → vira uma linha em
  `GENERATORS.md`, com o comando exato. Geradores não se clonam.

### D3 — Aprendizado entra, com regra
`rust-cli` e `bun-cli` entram como estudo. `bun` apenas para o caso de
binário único (`bun build --compile`), nunca para bibliotecas.
`poetry` **não** entra: sem benefício sobre `uv`.

### D4 — Web são duas pastas, não uma
`ts-web-next` (aplicação completa) e `ts-spa-vite` (interface simples).
Um modelo de Next.js é ruim para uma SPA: obriga a remover coisas, e
remover é mais lento do que acrescentar.

### D5 — Shell é convenção, não pasta
Um `scripts/` padrão dentro de **todos** os modelos: `set -euo pipefail`,
leitura de argumentos, e `shellcheck` no CI. Justificativa pelo critério
central: `shellcheck` é auditoria verificável, não opinião.

### D6 — Hierarquia de autoridade
Ordem de decisão, da mais forte para a mais fraca:

1. **Padrão oficial** (PEP 621/517, campo `exports` do `package.json`,
   layout de módulos Go). Falhar aqui = rejeitado.
2. **Ferramentas de auditoria** executadas de verdade nos finalistas:
   `publint`, `arethetypeswrong`, `ruff`, `mypy --strict`, `shellcheck`,
   `staticcheck`.
3. **Autores de referência** (ver D7).
4. **Estrelas** — só para desempatar.

**Regra anti-inchaço:** se uma configuração existe, ela deve se justificar.
Modelos "best practice" com husky, commitlint, devcontainer e
semantic-release são rejeitados por padrão. Em modelos, o correto é
quase sempre **menos**, não mais.

### D7 — Referências são pessoas, não repositórios
Um nome só entra se a pessoa **mantém uma ferramenta que outros usam**.
Escrever bons artigos não basta. Isto elimina criadores de conteúdo.

Lista confirmada por dados em 2026-08-13 (existência, atividade, licença):

| Área | Pessoa / grupo | Repositório |
|---|---|---|
| TS CLI | equipe opencode | `anomalyco/opencode` |
| TS CLI | Mario Zechner | `earendil-works/pi` |
| TS tipos | Matt Pocock | `mattpocock/ts-reset` |
| TS npm | Sindre Sorhus | `sindresorhus/np`, `sindresorhus/execa` |
| TS build | Anthony Fu / unjs | `antfu/eslint-config`, `unjs/unbuild` |
| Python | Astral (Charlie Marsh) | `astral-sh/uv`, `astral-sh/ruff` |
| Python | Simon Willison | `simonw/python-lib`, `simonw/click-app` |
| Python | Hynek Schlawack | `python-attrs/attrs`, `hynek/structlog` |
| Go CLI | Carlos A. Becker | `goreleaser/goreleaser` |
| Go CLI | Charm | `charmbracelet/bubbletea`, `gum` |
| Go CLI | spf13 | `spf13/cobra` |
| Rust CLI | BurntSushi | `BurntSushi/ripgrep` |
| Rust CLI | clap | `clap-rs/clap` |

Mudanças de endereço detectadas: `sst/opencode` → `anomalyco/opencode`;
`badlogic/pi-mono` → `earendil-works/pi`.

Sem referência confiável para **web**. Nessa área vale só o padrão oficial
mais auditoria, até haver dados.

**Atualização de 2026-08-13 (fase 2), depois da varredura de web.**

A lacuna estava mal formulada. Eu procurava alguém que mantivesse um *modelo*
de arquitetura web. Isso não existe.

O que existe, e passa no critério da D7, é gente que mantém ferramenta de
**cobertura de fronteira** — a parte mecanizável do problema:

| Área | Pessoa / grupo | Repositório | ⭐ |
|---|---|---|---|
| Fronteira de módulos | Sander Verweij | `sverweij/dependency-cruiser` | 7.057 |
| Arquitetura de front-end | grupo Feature-Sliced | `feature-sliced/steiger` | 403 |

Os dois são MIT e ativos em 2026-08. Verificados na varredura de web.

Isto **não** fecha a lacuna de arquitetura de aplicação — para essa camada
valem Ousterhout (arquitetura) e Pocock (compilador), mais padrão oficial e
auditoria. Ver D19. Mas fecha a lacuna de *cobertura*, e tem consequência
prática: ver a pergunta aberta no fim deste arquivo.

Nota factual: o Ghostty é escrito em **Zig**. Serve como referência de
disciplina de engenharia, não como modelo para as tecnologias desta lista.

### D8 — Duas áreas em disco

```
~/dev/scaffolding/
├── references/     # clone raso (--depth 1). Você LÊ. Nunca copia.
├── templates/      # eu escrevo. Você COPIA (cp -r).
├── GENERATORS.md   # comandos de geradores
└── DECISIONS.md    # este arquivo
```

As referências respondem **por quê**. Os modelos respondem **como começar**.
Sem `references/`, em seis meses ninguém lembra por que uma configuração
está ali.

Custo aceito: `--depth 1` perde o histórico dos projetos de referência.

### D9 — Duas fases

**Fase 1 (agora):** `py-cli`, `py-api`, `ts-cli`, `ts-lib`, `go-cli`.
**Fase 2 (depois de usar a fase 1):** `ts-web-next`, `ts-spa-vite`,
`rust-cli`, `bun-cli`.

As **referências são clonadas todas agora**. Clonar é barato; escrever
modelo é caro.

Motivos do corte:
1. Modelos de web envelhecem rápido; talvez o gerador oficial vença o modelo.
2. Aprendizado (`rust`, `bun`) não bloqueia trabalho.
3. Cinco modelos executados e verificados valem mais do que nove não testados.

### D10 — Definição de "pronto": auditado, não apenas escrito

Um modelo só é aceito quando eu executo, de verdade:

1. Instalação, build e testes dentro do modelo.
2. As ferramentas de auditoria do D6: `publint` e `arethetypeswrong` (TS),
   `ruff` e `mypy --strict` (Python), `shellcheck` (scripts),
   `staticcheck` (Go). Passar limpo é obrigatório.

Distribuição simulada, só onde publicar é o objetivo — `ts-lib`, `ts-cli`,
`go-cli`: `npm publish --dry-run`, `goreleaser release --snapshot`.
Não se aplica a `py-api`: uma API não vai para registro.

Justificativa: o D6 exige regra verificável, não opinião. Entregar arquivos
que "parecem certos" contradiria o critério central.

### D11 — Busca ampla, como pedido originalmente
Varredura ampla do GitHub, **superconjunto** da busca dirigida. Fazer a
varredura sem fechar os buracos nomeados seria pior que qualquer opção isolada.

Buracos nomeados a fechar:
1. `py-api` não tem referência (verificar o modelo oficial do FastAPI).
2. Web não tem referência (fase 2).
3. O empacotamento em TypeScript está em transição (`tsup`, `unbuild`,
   Rolldown). Decidir lendo as configurações atuais dos autores de
   referência, nunca de memória — data de corte é maio de 2026.

Os filtros de atualidade e licença do D6 rodam no servidor da API de busca
do GitHub. O custo real está em ler os finalistas, não em varrer.

### D12 — Escala da varredura e registro dos rejeitados
~1.000 repositórios filtrados; ~15 por tecnologia lidos a fundo.

`REJECTED.md` registra cada rejeitado com o motivo em uma linha. Barato de
escrever durante a busca, caro de reconstruir depois. Mesma lógica do D8:
guardar o **porquê**.

### D13 — Um repositório único, público, com CI semanal
`~/dev/scaffolding` vira um repositório no GitHub, público, com todos os
modelos. Um fluxo de CI executa build, testes e auditorias de todos os
modelos toda semana.

Motivo: só assim o D10 vira permanente em vez de uma foto de 2026-08-13.
Um modelo quebrado avisa enquanto você está livre, não no dia em que você
começa um projeto.

Recusado: um repositório-modelo por modelo. O botão "Use this template"
multiplica a manutenção por nove para substituir um `cp -r`.

`references/` fica no `.gitignore`. Um `sync-references.sh` recria os clones
a partir da tabela do D7.

### D14 — Um portão de aprovação, antes de escrever
Depois da busca e antes de escrever qualquer modelo, apresentar uma página
por modelo — build, lint, testes, CI — com o motivo e a evidência de cada
escolha. Só escrever depois da aprovação.

O portão existe porque estas escolhas são disputadas de verdade: build de TS
(`tsup` / `unbuild` / Rolldown), lint de TS (ESLint+antfu / Biome / oxlint),
testes (Vitest / `node:test`), tipos em Python (`mypy --strict` / `ty`),
e cobra contra a biblioteca padrão em Go.

Cada linha vem com evidência do D6, nunca como preferência pessoal.

### D15 — Rastreio leve, não automático
Cada modelo ganha um `README.md` com uma tabela curta:
escolha → repositório de referência → commit (SHA) que foi lido.

Os clones em `references/` ficam no último commit, **sem fixação**.
Comparar é um `git log` manual, quando a dúvida aparecer.

**Não construir** o detector automático de desvio. Motivo: o D6 aplicado a
mim mesmo. Um aparato automático para nove modelos de uma pessoa é
exatamente o tipo de inchaço que o D6 manda rejeitar nos outros. Construí-lo
aqui seria incoerente.

## Em aberto

Nada. A árvore de decisões foi percorrida por inteiro (D1–D15).
O que resta é execução.


### D16 — Pilha aprovada no portão (2026-08-13)

As oito decisões contestadas do `STACK-DECISIONS.md`, aprovadas em bloco:

| # | Decisão | Escolha |
|---|---|---|
| 1 | Build TS | `tsdown` |
| 2 | Lint TS | `biome` (uma ferramenta em vez de eslint+prettier) |
| 3 | Build backend Python | `hatchling` |
| 4 | CLI Python | `typer` |
| 5 | Tipos Python | `mypy --strict`; `ty` anotado, não adotado |
| 6 | CLI Go | `cobra` |
| 7 | Release TS | `bumpp` |
| 8 | Auditoria npm | `publint` sim; `arethetypeswrong` não |

Menor: `Makefile` em vez de `Taskfile` no `go-cli` — `make` já está instalado.

Nota honesta sobre a nº 8: **contraria a evidência de propósito**. Nenhuma das
19 referências usa `publint`. O argumento que venceu: as referências são de
gente que domina empacotamento npm; um modelo serve para quem não domina. A
auditoria substitui a perícia que o usuário do modelo não tem.

## Fase 2

### D17 — `ts-web-next` é modelo, e o gerador semeia (2026-08-13)

Revoga a dúvida aberta na D4 e na D9: "talvez o gerador oficial vença o
modelo".

A resposta, com dados: o `create-next-app` vence na parte **perecível** — o
esqueleto `app/`, o `next.config.ts`, as versões. O modelo vence na parte que
**dura** — onde o código de domínio mora e quem cobra isso.

O modelo registra o comando exato de `create-next-app` que o semeou. Quando o
esqueleto envelhecer, gere de novo e traga a arquitetura junto.

### D18 — Escopo do `ts-web-next`: fatia vertical sem banco

Três opções foram pesadas:

| Opção | Módulo de exemplo | Banco | Veredito |
|---|---|---|---|
| 1 | vazio, tipos `never` | nenhum | executa nada |
| **1.5** | **implementado, estado privado** | **nenhum** | **escolhida** |
| 2 | implementado | PostgreSQL | congela ORM no modelo |

A opção 2 satisfaz a D10, mas obriga todo projeto futuro a começar com um
banco escolhido. A D6 chama isso de inchaço. A opção 1 evita o inchaço, mas
entrega um modelo em que nada roda.

A 1.5 pega os dois: o Módulo guarda o estado numa `Map` privada, **sem porta
de repositório**. Trocar por um banco é mudança interna, e a Interface não
muda. É a própria arquitetura respondendo à pergunta.

Lacuna assumida e registrada no README do modelo: com um Módulo só, não há
composição entre Módulos, transações nem outbox.

### D19 — Arquitetura vem do livro, não do repositório

O `~/dev/pokemon_cards` foi a origem material do mecanismo. Ele **não** é a
autoridade.

Pelo critério central, um repositório do usuário não decide como um modelo é
construído. O que legitima a escolha é a origem publicada: *A Philosophy of
Software Design*, de John Ousterhout. O `pokemon_cards` entra na proveniência
como mecanização, com o SHA `09c4d92`.

Correção de atribuição feita na mesma sessão: Módulos profundos são de
Ousterhout, não de Matt Pocock. O Pocock aparece noutra camada — o rigor do
`tsconfig.json`, conferido contra o TSConfig Cheat Sheet em 2026-08-13.

### D20 — Pilha do `ts-web-next`, aprovada no portão (2026-08-13)

| # | Decisão | Escolha |
|---|---|---|
| 1 | Compilador | TypeScript `7.0.2` — probe: `next build` compila |
| 2 | Bundler do build | Turbopack, padrão do Next 16 |
| 3 | Esqueleto | `create-next-app@16.3.1`, versionado no modelo |
| 4 | Forma | Pacote único, sem workspace pnpm |
| 5 | Análise de entrada | `zod` `4.4.3`, só nos Adapters |
| 6 | Seam do relógio | Escrito à mão, sem biblioteca |
| 7 | Gerador | Reescrito menor: 218 linhas contra 554 do original |
| 8 | Auditoria | Sete verificações, todas fatais. Sem `publint` |

O `--webpack` do `pokemon_cards` **não** foi copiado: é contorno de
OpenTelemetry, e este modelo não tem OpenTelemetry.

### D21 — A varredura de web foi feita (2026-08-13)

A fase 1 varreu 942 repositórios e não cobriu web, porque a D9 adiou os
modelos de web. O `ts-web-next` foi escrito **antes** da varredura. Isso
inverteu a ordem que a D11 pede.

A varredura foi feita depois, e não mudou o resultado: 448 repositórios
únicos, e **zero** que cobrem fronteira de Módulo numa aplicação Next.js.
Registro completo em `REJECTED.md`. Script em `scripts/sweep-web.sh`.

O achado: os dois mundos não se tocam. Nenhum repositório aparece nos dois
blocos da busca. O mundo de Next.js é produto SaaS. O mundo de disciplina de
arquitetura é back-end, e nem é de TypeScript — 68 dos resultados são C#.

Único concorrente direto: `0xkuze/next-hexagonal-architecture`, 66 estrelas,
cujo ESLint inteiro é `{"extends": "next/core-web-vitals"}`. Nada cobre nada.

## Pergunta aberta

### Q1 — `dependency-cruiser` no lugar do verificador escrito à mão?

O `ts-web-next` usa `tools/check-boundary.mjs`: 118 linhas, zero dependências,
mensagens no vocabulário do projeto.

A varredura achou `sverweij/dependency-cruiser`: 7.057 estrelas, MIT, ativo.
Pela hierarquia da D6, ferramenta de auditoria (nível 2) vence código próprio.

| Regra do verificador | `dependency-cruiser` faz? |
|---|---|
| Implementação só do próprio Módulo e da composição | sim |
| Entre Módulos, só pelo `index` | sim |
| Módulo não importa `next`/`react` | sim |
| Módulo não importa `app/` | sim |
| `index.ts` público exporta **só tipos** | **não** — é regra de exportação |

A favor de trocar: ferramenta mantida por outros, mensagens melhores, e ele
desenha o grafo de dependências.

A favor de manter: zero dependências, exatamente as regras necessárias, e as
mensagens ensinam o vocabulário — o modelo serve para aprender a regra.

Em qualquer caso, a quinta regra continua sendo código próprio.

Não decidido. Precisa do portão D14.
