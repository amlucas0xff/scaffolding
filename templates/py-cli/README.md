# py-cli

Modelo de programa de terminal em Python.

```bash
cp -r ~/dev/scaffolding/templates/py-cli meu-projeto
cd meu-projeto
uv sync
uv run app greet mundo
```

Depois de copiar, renomeie `src/app/` e ajuste `name`, `description` e
`[project.scripts]` no `pyproject.toml`.

## Comandos

| Comando | O que faz |
|---|---|
| `uv sync` | Instala tudo, incluindo as ferramentas de desenvolvimento |
| `uv run pytest` | Executa os testes |
| `uv run ruff check .` | Lint |
| `uv run ruff format .` | Formatação |
| `uv run mypy` | Verificação de tipos, modo estrito |
| `uv build` | Gera o pacote para publicação |
| `./scripts/check.sh` | Tudo acima, na ordem do CI |

## Proveniência (D15)

Cada escolha, de onde veio, e o commit que eu li em 2026-08-13.

| Escolha | Referência | SHA |
|---|---|---|
| `hatchling` como build backend | `python-attrs/attrs` | `c1dc5dc` |
| `hatchling` (confirmação independente) | `hynek/structlog` | `ab24a26` |
| `hatchling` (confirmação oficial) | `fastapi/full-stack-fastapi-template` | `c350936` |
| Layout `src/` | `python-attrs/attrs`, `hynek/structlog` | `c1dc5dc`, `ab24a26` |
| `ruff` para lint e formato | unânime nas referências Python | — |
| `mypy` com `strict = true` | `fastapi/full-stack-fastapi-template` | `c350936` |
| `pytest` com `--strict-markers` | `hynek/structlog` | `ab24a26` |
| CI com matriz de versões do Python | `simonw/click-app` | `84298e2` |
| `uv` como gerenciador | `astral-sh/uv` | `77803aa` |
| `typer` como biblioteca de CLI | decisão nº 4 do portão (D16) | — |

## Escolhas que divergem de uma referência

**`typer` em vez de `click`.** O Simon Willison, nossa referência de
`py-cli`, usa `click`. O `typer` foi escolhido no portão por compor melhor
com o `mypy --strict`, que já é obrigatório aqui. Se você preferir `click`,
troque a dependência e reescreva `src/app/cli.py` — nada mais depende disso.

**`hatchling` em vez de `setuptools`.** O template do Simon usa `setuptools`
com menos dependências. Três referências independentes usam `hatchling`.

## O que remover se não precisar

- `pytest-cov` — se você não quiser relatório de cobertura.
- A matriz de versões do CI — se o projeto só roda numa versão.
- `src/app/py.typed` — só é necessário se você publicar tipos.
