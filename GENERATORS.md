# Geradores

Pelo D2, geradores não são clonados. Eles são executados. Este arquivo guarda
o comando exato de cada um.

Um gerador vence um modelo quando a tecnologia muda rápido demais para um
modelo acompanhar. É o caso do Next.js e, em parte, do Python.

## Python

```bash
# Projeto novo com uv, layout src/, já empacotável
uv init --package --lib meu-projeto     # biblioteca
uv init --package meu-cli               # aplicação com entry point

# Executar uma ferramenta sem instalar
uvx ruff check .
```

O `uv init` cobre o começo. Os modelos `py-cli` e `py-api` vão além dele:
trazem `mypy --strict`, a configuração do `ruff`, os testes e o CI já prontos.

### Modelos do Simon Willison (cookiecutter)

```bash
uvx cookiecutter gh:simonw/python-lib      # biblioteca Python
uvx cookiecutter gh:simonw/click-app       # CLI com click
uvx cookiecutter gh:simonw/datasette-plugin
```

Eles são deliberadamente mínimos: `setuptools`, sem `ruff`, sem `mypy`.
Use quando quiser o mínimo absoluto de dependências. Para rigor de tipos,
use o modelo `py-cli`.

Aviso: `simonw/click-app` teve o último envio em 2025-10-09.

## TypeScript e web

```bash
# Next.js — o gerador oficial vence o modelo (D4/D9)
pnpm create next-app@latest meu-app

# Vite — SPA
pnpm create vite@latest meu-app

# Astro — site estático
pnpm create astro@latest meu-site
```

Motivo de preferir o gerador no Next.js: as versões mudam rápido demais.
Um modelo clonado hoje fica velho em poucos meses. Esta escolha será
reavaliada na fase 2, com dados.

## Go

```bash
go mod init github.com/amlucas0xff/meu-projeto
```

Não há gerador oficial. Use o modelo `go-cli`.

## Rust (fase 2)

```bash
cargo new --bin meu-cli
cargo new --lib minha-lib
```

## Rejeitados como geradores

| Gerador | Motivo |
|---|---|
| `s3rius/FastAPI-template` | Interativo e muito configurado. O modelo `py-api` cobre o caso com menos peso |
| `pyscaffold` | "Batteries included" por autodescrição. Bandeira vermelha do D6 |
| `go-nunu/nunu` | Gera serviço web, não CLI |
| `wemake-python-package` | "Bleeding edge" por autodescrição |
