# py-api

Modelo de API em Python com FastAPI.

```bash
cp -r ~/dev/scaffolding/templates/py-api meu-servico
cd meu-servico
uv sync
uv run fastapi dev src/api/main.py
```

## Comandos

| Comando | O que faz |
|---|---|
| `uv run fastapi dev src/api/main.py` | Servidor de desenvolvimento, com recarga |
| `uv run fastapi run src/api/main.py` | Servidor de produção |
| `uv run pytest` | Testes |
| `uv run ruff check .` | Lint |
| `uv run mypy` | Tipos, modo estrito |
| `./scripts/check.sh` | Tudo, na ordem do CI |

## Proveniência (D15)

| Escolha | Referência | SHA |
|---|---|---|
| `fastapi[standard]` | `fastapi/full-stack-fastapi-template` | `c350936` |
| `hatchling` como build backend | mesmo template | `c350936` |
| `mypy` com `strict = true` | mesmo template, literal | `c350936` |
| `ruff` | mesmo template | `c350936` |
| Layout `src/` | `python-attrs/attrs`, `hynek/structlog` | `c1dc5dc`, `ab24a26` |
| `pydantic-settings` para configuração | `fastapi/full-stack-fastapi-template` | `c350936` |

## O que foi cortado do template oficial, de propósito

O `fastapi/full-stack-fastapi-template` (44.836 ⭐) é *full-stack*. Ele traz
frontend em React, Postgres, SQLModel, Alembic, Docker Compose, Traefik,
autenticação por JWT e recuperação de senha por e-mail.

Este modelo extrai **apenas o padrão do `backend/`** e descarta o resto.
Motivo: pela regra anti-inchaço do D6, uma configuração precisa se justificar.
Um modelo de API não deve trazer um frontend nem um banco de dados que você
talvez não use.

O que acrescentar quando precisar, e de onde copiar:

- **Banco de dados**: SQLModel + Alembic, em `references/py-api/full-stack-fastapi-template/backend/`
- **Autenticação**: JWT com `passlib`, mesmo lugar
- **Docker**: `compose.yml` na raiz daquele template

## Notas

- Não há `[project.scripts]`: uma API não é publicada em registro de pacotes.
  Por isso o D10 não exige distribuição simulada aqui.
- O `[tool.ty.terminal]` existe no template oficial. Não foi adotado: a
  decisão nº 5 do portão manteve `mypy --strict`, com o `ty` só anotado.
