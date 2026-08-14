# Rejeitados

Varredura de 2026-08-13. 1.663 resultados, **942 repositórios únicos**
após deduplicação. Filtros de servidor já aplicados: não arquivado,
enviado depois de 2026-02-01, piso de estrelas por consulta.

Motivo de rejeição em uma linha, conforme D12.

## Rejeição em massa: fora de escopo

A maior parte dos 942 são modelos de **aplicação web** (React, Next.js,
React Native, Vue, Django, admin/SaaS). Nenhum serve às cinco pastas da
fase 1, que são biblioteca, CLI e API.

Contagem por linguagem no conjunto final:

```
    418 TypeScript
    210 Python
     80 Go
     39 Rust
     39 JavaScript
     38 Shell
     29 PHP
     14 Jinja
      9 HTML
      6 Vue
      6 Kotlin
      6 Java
```

Só 80 repositórios em Go e 210 em Python — e a maioria desses é serviço web,
não CLI nem biblioteca.

Licenças ausentes ou copyleft (rejeição automática pelo D6):

```
    611 mit
    118 
     75 apache-2.0
     52 other
     23 bsd-3-clause
     20 gpl-3.0
     11 agpl-3.0
      7 cc0-1.0
      6 mpl-2.0
      4 bsd-2-clause
```

**149 rejeitados só pela licença**: 118 sem licença, 20 GPL-3.0, 11 AGPL-3.0.
Um modelo sem licença não pode ser usado como base de projeto seu.

## Rejeições nomeadas

Repositórios que chegaram perto o bastante para serem avaliados de verdade.

| Repositório | ⭐ | Motivo da rejeição |
|---|---|---|
| `zhanymkanov/fastapi-best-practices` | 17.891 | Sem licença. É artigo de convenções, não código utilizável |
| `cookiecutter/cookiecutter-django` | 13.592 | Django, fora de escopo. Não cobre nenhuma pasta da fase 1 |
| `drivendataorg/cookiecutter-data-science` | 10.005 | Ciência de dados, fora de escopo |
| `evrone/go-clean-template` | 7.647 | Serviço web em Go, não CLI. "Clean Architecture" é excesso para CLI |
| `vercel/next-forge` | 7.646 | Fase 2. Turborepo + Next.js, inchaço rejeitado pelo D6 |
| `ixartz/SaaS-Boilerplate` | 7.356 | SaaS pronto, fora de escopo |
| `amitshekhariitbhu/go-backend-clean-architecture` | 6.134 | Serviço web em Go, não CLI |
| `yadm-dev/yadm` | 6.388 | GPL-3.0. É gerenciador de dotfiles, não modelo |
| `ashleve/lightning-hydra-template` | 5.335 | Sem licença. ML, fora de escopo |
| `s3rius/FastAPI-template` | 2.815 | Gerador, não modelo. Candidato a `GENERATORS.md`, não a pasta |
| `fastapi-practices/fastapi-best-architecture` | 2.509 | "Enterprise-level" — inchaço explícito, rejeitado pelo D6 |
| `pyscaffold/pyscaffold` | 2.264 | Descreve-se como *"batteries included"*. Bandeira vermelha do D6 |
| `wemake-services/wemake-django-template` | 2.267 | Django, fora de escopo. Também "bleeding edge" |
| `go-nunu/nunu` | 2.594 | Gerador de apps web em Go, não modelo de CLI |
| `teamhide/fastapi-boilerplate` | 1.490 | Sem licença |
| `NiGhTTraX/ts-monorepo` | 1.627 | Único candidato real a `ts-lib`. **Não rejeitado** — ver nota abaixo |
| `go-kratos/kratos-layout` | 490 | Microsserviço, não CLI |
| `wemake-services/wemake-python-package` | 447 | "Bleeding edge" por autodescrição. Cookiecutter, não modelo |
| `a5chin/python-uv` | 373 | Candidato fraco a `py-cli`. Avaliar no portão |
| `BrianPugh/python-template` | 312 | Candidato fraco a `py-cli`. Avaliar no portão |
| `go-scaffold/go-scaffold` | 38 | GPL-3.0 |
| `iyashjayesh/goscaf` | 29 | Estrelas insuficientes para servir de referência |

## O resultado mais importante é negativo

Para quatro das cinco pastas da fase 1, **não existe modelo bom no GitHub**:

- **`ts-cli`** — zero candidatos em 942 repositórios. Nada.
- **`ts-lib`** — apenas `NiGhTTraX/ts-monorepo`, e ele resolve monorepo,
  não publicação de biblioteca.
- **`py-cli`** — três candidatos fracos, todos abaixo de 400 estrelas.
- **`go-cli`** — nada acima de 145 estrelas. Todo modelo em Go é de
  serviço web.
- **`py-api`** — **única exceção**. Aqui há concorrência real, liderada
  por `fastapi/full-stack-fastapi-template` (44.836 ⭐, org oficial, MIT).

Isto confirma a decisão D8. A prática correta não está em repositórios-modelo.
Ela está dentro dos projetos de referência do D7, que são produtos, não modelos.

---

# Varredura de web (fase 2)

Varredura de 2026-08-13, feita depois de escrever o `ts-web-next`.
636 resultados, **448 repositórios únicos**. Mesmos filtros de servidor.
Script: `scripts/sweep-web.sh`.

A fase 1 não cobriu web: a D9 adiou os modelos de web, então a busca nunca
rodou. Isto fecha o buraco.

A varredura fez **duas** perguntas, não uma:

1. Existe um bom scaffold de Next.js? — a pergunta de ferramenta.
2. Existe algo que **cobre** fronteira de Módulo numa aplicação web? — a
   pergunta que importa.

## O achado principal: os dois mundos não se tocam

Zero repositórios aparecem nos dois blocos da busca.

O bloco de web é SaaS: Tailwind, Shadcn, autenticação, Stripe, painel de
administração. O bloco de arquitetura é back-end, e nem é de TypeScript —
68 repositórios em C#, 26 em Kotlin, 16 em Java. Dos 44 em TypeScript, quase
todos são NestJS, Fastify ou Express.

Em 448 repositórios, **um** combina Next.js com uma arquitetura declarada:
`0xkuze/next-hexagonal-architecture`, com 66 estrelas.

## Rejeições nomeadas

| Repositório | ⭐ | Motivo da rejeição |
|---|---|---|
| `ixartz/Next-js-Boilerplate` | 13.044 | `commitlint`, `lefthook`, `crowdin`, `checkly`, `knip`, Storybook. Inchaço nomeado na D6 |
| `vercel/next-forge` | 7.647 | Hoje é um CLI (`bin: next-forge`), logo é **gerador**, não modelo (D2). 21 pacotes de infraestrutura |
| `Blazity/next-enterprise` | 7.439 | `semantic-release`, `pre-commit`, `git-conventional-commits`. Três rejeições explícitas da D6 |
| `ixartz/SaaS-Boilerplate` | 7.356 | Produto SaaS pronto, não modelo de partida |
| `t3-oss/create-t3-turbo` | 6.097 | Gerador, não modelo. Já coberto pelo `GENERATORS.md` |
| `boxyhq/saas-starter-kit` | 4.902 | "Enterprise SaaS" — produto, não modelo |
| `theodorusclarence/ts-nextjs-tailwind-starter` | 3.416 | **Sem licença** |
| `bitloops/ddd-hexagonal-cqrs-es-eda` | 1.433 | Exemplo de DDD/CQRS/Event Sourcing, não modelo de partida. Back-end |
| `yurisldk/realworld-react-fsd` | 530 | Feature-Sliced Design real, mas em webpack + React puro. O `dependency-cruiser` dele só proíbe ciclo |
| `0xkuze/next-hexagonal-architecture` | 66 | Ver abaixo. Único concorrente direto |

### Sobre o único concorrente direto

`0xkuze/next-hexagonal-architecture` tem `src/modules/<nome>/{application,domain}`
e um contêiner de injeção em `src/lib/container.ts`.

Dois motivos para não adotá-lo:

1. **Nada cobre a fronteira.** O `.eslintrc.json` inteiro é
   `{"extends": "next/core-web-vitals"}`. A arquitetura é convenção escrita,
   e nada reprova quem furar.
2. **Camada por Módulo é o oposto de Módulo profundo.** Dividir cada Módulo
   em `application` e `domain` multiplica arquivos rasos. A regra 7 do
   `deep-module-construction-rules.md` proíbe exatamente isso.

66 estrelas e último envio em 2026-04-15.

## O resultado é negativo de novo

Para o `ts-web-next`, **não existe modelo bom no GitHub**.

O que existe é abundante e é outra coisa: modelo de produto SaaS. Ele entrega
autenticação, pagamento e painel. Ele não entrega onde o código de domínio
mora, nem quem cobra isso.

Mesma conclusão da fase 1, por um caminho diferente. Confirma a D8 e a D17.

## O que a varredura encontrou de bom — e mudou uma decisão

A busca por disciplina de arquitetura achou duas ferramentas mantidas, que
outros usam. Pela D7, isso é referência válida:

| Ferramenta | ⭐ | O que faz |
|---|---|---|
| `sverweij/dependency-cruiser` | 7.057 | Valida regras de dependência entre pastas. MIT, ativo |
| `feature-sliced/steiger` | 403 | Linter de estrutura de arquivos e arquitetura. MIT, ativo |

Ver a nota na D7 do `DECISIONS.md`.
