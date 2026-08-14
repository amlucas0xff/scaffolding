# ts-web-next

Modelo de aplicação Next.js construída com **Módulos profundos**.

```bash
cp -r ~/dev/scaffolding/templates/ts-web-next meu-app
cd meu-app
# troque "name" no package.json
pnpm install
./scripts/check.sh
pnpm dev
```

## O que este modelo é

A maioria dos modelos de web resolve ferramenta: bundler, linter, testes. Este
resolve **onde o código vai morar** e faz a máquina cobrar isso.

Três peças sustentam o modelo:

| Peça | Papel |
|---|---|
| `docs/architecture/module-contracts/` | O contrato é a fonte única. Nome do Módulo, Interface, operações |
| `tools/scaffold-modules.mjs` | Lê o contrato e gera a árvore. Nunca sobrescreve |
| `tools/check-boundary.mjs` | Reprova quem furar a fronteira do Módulo |

Um Módulo recém-gerado tem entradas e resultados `never`. Ele **não compila**
se alguém tentar chamá-lo. A disciplina é do compilador, não da sua memória.

## Comandos

| Comando | O que faz |
|---|---|
| `pnpm dev` | Sobe o Next em modo de desenvolvimento |
| `pnpm build` | `next build` com Turbopack |
| `pnpm check` | Lint e formato com Biome |
| `pnpm typecheck` | `tsc --noEmit` |
| `pnpm test` | Testes de contrato com vitest |
| `pnpm scaffold:modules` | Gera o que falta a partir dos contratos |
| `pnpm scaffold:check` | Verifica os contratos contra a árvore |
| `pnpm boundary:check` | Verifica a fronteira dos Módulos |
| `./scripts/check.sh` | As sete auditorias, na ordem do CI |

## Como criar um Módulo

1. Escreva `docs/architecture/module-contracts/<nome>.md` com as três linhas
   obrigatórias. Veja `docs/architecture/module-scaffold-pattern.md`.
2. Rode `pnpm scaffold:modules`.
3. Substitua os tipos `never` conforme cada operação ganhar contrato
   observável.

## O Módulo de exemplo

`Invite` — convite de uso único, com validade. Três operações: `issue`,
`redeem`, `revoke`.

O contrato está em `docs/architecture/module-contracts/invite.md`. Vale ler
antes do código: ele define a ordem de precedência entre revogado, vencido e
já resgatado, e essa ordem é parte da Interface.

O estado vive numa `Map`, privada, dentro da Implementação. **Não existe porta
de repositório.** Trocar por um banco muda um arquivo só, e nenhum chamador se
mexe. É isso que a Profundidade compra.

O único Seam é o relógio, em `src/platform/clock/`. Ele varia de verdade:
produção lê a máquina, teste decide que horas são.

## Os dois níveis de teste

| Pasta | O que verifica | Como |
|---|---|---|
| `tests/contract/` | As regras do Módulo | Pela Interface pública, com relógio fixo |
| `tests/adapter/` | Só o transporte | Chama o route handler direto, sem servidor |

A separação é a regra 4 em forma de teste. Nenhuma regra sobre convite aparece
em `tests/adapter/`: lá só existe status HTTP, formato da resposta e quem é o
chamador. Se você precisar afirmar uma regra de negócio num teste de Adapter, o
Adapter ganhou regra que não é dele.

## Configuração

| Variável | Padrão | O que é |
|---|---|---|
| `INVITE_VALIDITY_MINUTES` | `60` | Quanto tempo um convite vale. Inteiro positivo |

Lida uma vez, na partida, em `src/composition/runtime.ts`. Valor inválido
derruba a aplicação em vez de assumir um padrão silencioso.

## Proveniência (D15)

| Escolha | Referência | Versão / SHA lido |
|---|---|---|
| Arquitetura de Módulos profundos | John Ousterhout, *A Philosophy of Software Design* | livro |
| Mecanização: contrato → gerador → tipos `never` | `~/dev/pokemon_cards` | `09c4d92` |
| Base do `tsconfig.json` | Matt Pocock, TSConfig Cheat Sheet | lido em 2026-08-13 |
| Biome, pnpm, vitest, `scripts/check.sh` | modelo `ts-lib` deste repositório | — |
| Esqueleto do Next.js | `create-next-app` | `16.3.1` |

O esqueleto foi semeado com:

```bash
pnpm dlx create-next-app@16.3.1 web \
  --ts --app --no-eslint --no-biome --no-tailwind --no-src-dir \
  --no-turbopack --import-alias "@/*" --use-pnpm --skip-install
```

Depois foi achatado para pacote único e o `tsconfig.json` foi trocado.

## Onde eu contrariei a evidência

**Turbopack, e não `--webpack`.** O `pokemon_cards` fixa `next build --webpack`.
Procurei a justificativa nos documentos dele: a única menção a webpack é um
aviso de `require` dinâmico do OpenTelemetry. Este modelo não tem
OpenTelemetry, então o contorno não se aplica. O `build` roda no Turbopack,
que é o padrão do Next 16.

**`exactOptionalPropertyTypes` e `noFallthroughCasesInSwitch` não são do
Pocock.** O cheat sheet não traz os dois. Eles entraram porque os resultados
tipados deste modelo dependem de `switch` exaustivo e de opcional que não
mente. Quem discordar remove os dois do `tsconfig.json` e nada mais quebra.

**`target: ES2023`, e não o `ES2022` do cheat sheet.** Alinhado com o modelo
`ts-lib` deste repositório. Consistência entre modelos venceu fidelidade
literal à fonte.

**O `pokemon_cards` não tem linter de TypeScript.** Só `markdownlint`. Essa
falha não foi copiada: o Biome entra, herdado do `ts-lib`.

## O que este modelo não cobre

Com **um** Módulo, ele não demonstra:

- composição entre Módulos (regra 3)
- transações
- outbox transacional e tarefas duráveis

Isso é deliberado. Um segundo Módulo dobraria o tamanho do modelo para ensinar
o que a documentação já descreve. Quando o seu projeto tiver o segundo Módulo
de verdade, as regras em `docs/architecture/` valem sem mudança.

Também não entram: banco de dados, ORM, biblioteca de autenticação,
observabilidade e testes de navegador. Cada um deles é uma escolha do seu
projeto, não do modelo.

## D10 — o que foi executado

Em 2026-08-13, neste modelo, tudo abaixo rodou e passou:

| Auditoria | Resultado |
|---|---|
| `biome check` | 27 arquivos, sem erro |
| `scaffold:check` | 1 contrato bate com a árvore |
| `boundary:check` | 20 arquivos respeitam a fronteira |
| `tsc --noEmit` (TypeScript 7.0.2) | sem erro |
| `vitest run` | 31 testes — 17 de contrato, 14 de Adapter |
| `next build` (Turbopack) | 6 rotas |
| `shellcheck` | sem aviso |

Além disso, o mecanismo foi provado, não apenas escrito:

- gerar um Módulo a partir de um contrato novo produziu os 6 artefatos;
- chamar esse Módulo gerado **falhou na compilação**, com
  `TS2345: Argument of type '{...}' is not assignable to parameter of type 'never'`;
- importar a Implementação a partir de `app/` **reprovou** no `boundary:check`;
- exportar um valor do `index.ts` público **reprovou** no `boundary:check`;
- trocar um status de `409` para `200` num Adapter **reprovou** nos testes.

## Por que este modelo foi escrito, e não adotado

Varredura do GitHub em 2026-08-13: 636 resultados, 448 repositórios únicos.
Registro completo em `REJECTED.md` do repositório.

Zero repositórios aparecem nos dois blocos da busca. O mundo de modelos de
Next.js é produto SaaS pronto. O mundo de disciplina de arquitetura é
back-end, e nem é de TypeScript — 68 dos resultados são C#.

Um único repositório em 448 combina Next.js com arquitetura declarada:
`0xkuze/next-hexagonal-architecture`, 66 estrelas, cujo ESLint inteiro é
`{"extends": "next/core-web-vitals"}`. Nada cobre nada.
