# Regras de construção de Módulos profundos

Este documento é a autoridade de arquitetura do projeto. Ele define o
vocabulário e as regras de construção.

A origem é o livro *A Philosophy of Software Design*, de John Ousterhout.

## Vocabulário

- **Módulo**: uma capacidade com uma Interface pública e Implementação
  escondida.
- **Interface**: tudo o que um chamador precisa saber — operações,
  invariantes, erros, ordem, configuração e expectativas de transação.
- **Implementação**: comportamento e dados escondidos dentro de um Módulo.
- **Profundidade**: muito comportamento disponível através de uma Interface
  pequena.
- **Seam**: um lugar onde o comportamento pode variar sem editar o chamador.
- **Adapter**: uma Implementação que satisfaz uma Interface num Seam.
- **Alavancagem**: capacidade que muitos chamadores e testes ganham de uma
  Interface.
- **Localidade**: comportamento, dados, mudança e verificação concentrados num
  dono só.

Não substitua estes termos por componente, serviço, API, camada ou fronteira
ao discutir arquitetura.

## Regras

1. Cada Módulo expõe exatamente a Interface pública nomeada no seu contrato,
   em `module-contracts/`. As operações listadas pertencem a ela. Portas de
   dependência ficam privadas à Implementação.
2. Acesso entre Módulos usa a Interface dona. Nunca importe a Implementação de
   outro Módulo, nem alcance através da Interface dele.
3. Cada invariante, definição de erro, decisão de configuração e transação tem
   um Módulo dono. Fluxos entre Módulos compõem Interfaces sem duplicar
   regras.
4. Adapters de HTTP e de tarefas analisam a entrada, estabelecem o contexto de
   autenticação, chamam Interfaces e mapeiam a saída. Eles não contêm regra de
   negócio.
5. Chamadores e testes cruzam a mesma Interface. Testes verificam resultados
   observáveis. Testar auxiliares privados ou simular colaboradores internos é
   proibido.
6. Aplique o teste da deleção: se apagar um Módulo faz a complexidade
   desaparecer, remova-o ou aprofunde-o. Um Módulo ganha Profundidade quando
   apagá-lo espalha complexidade pelos chamadores.
7. Prefira menos operações e entradas mais simples, que escondem mais
   política. Invólucros de passagem e Interfaces públicas com forma de
   repositório são proibidos.
8. Crie uma porta interna e Adapters pareados **apenas** para um Seam que varia
   de verdade. Não pré-crie portas de repositório nem pastas de Adapter.
9. A autorização é aplicada na Interface dona. Projeções e caches não concedem
   acesso.
10. A configuração é tipada, analisada uma vez na partida, e falha fechada.
11. Erros são resultados tipados e estáveis. O diagnóstico identifica o
    contrato que falhou, sem segredos, tokens ou dados pessoais
    desnecessários.

Qualquer violação destas regras é bloqueante na revisão.

## O que a ferramenta verifica

`pnpm boundary:check` verifica as regras 1, 2 e 4 de forma mecânica. As
demais dependem de revisão humana.
