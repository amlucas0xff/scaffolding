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
