# go-cli

Modelo de programa de terminal em Go, com distribuição de binários.

```bash
cp -r ~/dev/scaffolding/templates/go-cli meu-projeto
cd meu-projeto
# troque o caminho do módulo em go.mod, .goreleaser.yaml e nos imports
go mod tidy
make check
```

## Comandos

| Comando | O que faz |
|---|---|
| `make build` | Compila em `bin/app` |
| `make test` | Testes com detector de corrida |
| `make lint` | `go vet` + `golangci-lint` |
| `make snapshot` | Gera os binários de todas as plataformas, sem publicar |
| `make check` | Formata, linta, testa e compila |

## Proveniência (D15)

| Escolha | Referência | SHA |
|---|---|---|
| `cobra` para a árvore de comandos | `spf13/cobra` | `adbc881` |
| `golangci-lint` | `gum`, `bubbletea`, `cobra`, `goreleaser` — unânime | — |
| Lista de linters do `.golangci.yml` | `charmbracelet/gum` | `7423ddf` |
| `goreleaser` para distribuir | `gum`, `bubbletea`, `goreleaser` — unânime | `7423ddf`, `351d215`, `8be344b` |
| `Makefile` | `spf13/cobra` | `adbc881` |
| Versão injetada por `-ldflags` | `goreleaser/goreleaser` | `8be344b` |
| Testes com a biblioteca padrão | todas as referências Go | — |

## Escolhas que divergem de uma referência

**`Makefile` em vez de `Taskfile`.** Charm e goreleaser usam `Taskfile`; o
cobra usa `Makefile`. `make` já está instalado na máquina e `task` não —
uma ferramenta a menos para instalar.

**Dois linters SQL removidos.** O `.golangci.yml` do gum tem 24 linters.
Este tem 22: `rowserrcheck` e `sqlclosecheck` foram cortados porque não há
banco de dados aqui. A origem está anotada no topo do arquivo.

## Estrutura

```
cmd/app/main.go        # só trata sinal e código de saída
internal/cli/root.go   # a árvore de comandos
```

O `main` fica mínimo de propósito: tudo que é testável vive em `internal/cli`,
onde os comandos podem receber `SetOut`/`SetArgs` nos testes. É por isso que
`root_test.go` consegue testar a saída sem executar um processo.

## Verificado em 2026-08-13

- `go build`, `go vet`, `go test -race` — passam
- `staticcheck ./...` — limpo
- `golangci-lint run` — 0 issues (22 linters)
- `goreleaser release --snapshot` — gerou 6 arquivos: linux, darwin e
  windows, em amd64 e arm64
- Binário testado: `greet`, `--loud`, `--version` e erro de argumento faltando

Nota sobre `wrapcheck`: o linter exige que erros vindos de pacotes externos
sejam embrulhados. Por isso `fmt.Fprintln` e `ExecuteContext` aparecem
envoltos em `fmt.Errorf(..., %w)`. Isso não é enfeite — sem o embrulho, o
`golangci-lint` falha.

Nota: `goreleaser check` acusa "no remote configured" quando executado dentro
desta pasta, porque ela não é um repositório git com remoto. Ao copiar o
modelo para um repositório de verdade, o aviso desaparece.

## O que remover se não precisar

- `.goreleaser.yaml` e o alvo `snapshot` — se você não distribui binários.
- As plataformas que não usa, em `goos`/`goarch`.
