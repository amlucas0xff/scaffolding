# Padrão de geração de Módulos

A árvore de Módulos é gerada a partir dos contratos em `module-contracts/`.
O gerador lê o nome do Módulo, a sua Interface pública e as suas operações.
Não existe um segundo manifesto que repita esses fatos.

## Formato do contrato

Um contrato precisa das três linhas abaixo, no começo do arquivo:

```markdown
# Contrato do Módulo Invite

- **Interface pública:** InviteInterface
- **Operações:** issue, redeem, revoke
```

O resto do arquivo é prosa para quem lê. O gerador ignora.

## Artefatos por Módulo

| Artefato | Papel |
|---|---|
| `src/modules/<m>/<m>-interface.ts` | A Interface pública e os tipos de entrada e resultado |
| `src/modules/<m>/index.ts` | Entrada só-de-tipos para o chamador |
| `src/modules/<m>/implementation/<m>-dependencies.ts` | Dependências privadas e portas |
| `src/modules/<m>/implementation/<m>-config.ts` | Configuração tipada, do dono |
| `src/modules/<m>/implementation/create-<m>-module.ts` | Entrada de composição da Implementação |
| `tests/contract/<m>/<m>-interface.test.ts` | Testes pela mesma Interface que o chamador usa |

## Os tipos nascem `never`

Um Módulo recém-gerado tem entradas e resultados `never`. Isso é proposital.
Ninguém consegue chamá-lo. O código não compila se alguém tentar.

Você substitui os tipos quando a operação tiver um contrato observável
definido. Não antes.

## Comandos

```bash
pnpm scaffold:modules            # gera só o que falta
pnpm scaffold:check              # verifica contratos contra a árvore
```

O gerador nunca sobrescreve um arquivo existente.

Os modelos ficam em `templates/deep-module/`. Mude o modelo e o gerador
juntos. Revise o que for gerado como mudança de arquitetura.
