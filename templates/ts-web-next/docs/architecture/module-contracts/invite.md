# Contrato do Módulo Invite

- **Interface pública:** InviteInterface
- **Operações:** issue, redeem, revoke

Convite de uso único, com validade. É o Módulo de exemplo deste modelo.

- **Chamadores:** Adapters HTTP em `app/api/invites/`.
- **Dados próprios:** os convites e o seu estado. Guardados dentro da
  Implementação.

## Comportamento

### Invariantes

- O token bruto existe uma vez só, no resultado de `issue`. O Módulo guarda
  apenas o resumo criptográfico dele.
- Um convite é resgatado no máximo uma vez, por uma pessoa só.
- Um convite revogado nunca é resgatado.
- Um convite expirado nunca é resgatado.
- Enquanto existir um convite ativo para o mesmo par emissor/convidado, `issue`
  não cria um segundo.
- Nenhum resultado de falha revela quem é o convidado.

### Erros

`unknown`, `revoked`, `expired`, `already_redeemed`, `wrong_recipient`,
`not_issuer`.

### Ordem

`redeem` decide nesta ordem, e a ordem é parte do contrato:

1. token desconhecido → `unknown`
2. revogado → `revoked`
3. já resgatado:
   - pela mesma pessoa → `redeemed`, com o resultado guardado
   - por outra pessoa → `already_redeemed`
4. expirado → `expired`
5. quem resgata não é o convidado → `wrong_recipient`
6. caso contrário → `redeemed`

O passo 3 vem antes do passo 4 de propósito. Um resgate que deu certo continua
devolvendo o mesmo resultado depois da validade vencer. Sem isso, uma nova
tentativa da mesma pessoa viraria um erro, e a idempotência não valeria nada.

A revogação vence o resgate. Um convite revogado responde `revoked` mesmo que
ainda esteja dentro da validade.

### Configuração

`validityInMinutes` — inteiro positivo. Analisado uma vez, na partida. Falha
fechada.

O chamador **não** escolhe a validade. Essa política pertence ao Módulo.

### Autorização

Só quem emitiu revoga. Qualquer outro solicitante recebe `not_issuer`, sem
descobrir se o token existe.

### Transação

Cada operação é atômica em relação ao estado do Módulo.

## Dependências e avaliação de arquitetura

- **Dependências:** um relógio (`Clock`).
- **Seams:** o relógio, e só ele. Adapter de produção `systemClock`; Adapter
  determinístico `fixedClock` para teste.
- **Profundidade / deleção:** passa. Apagar o Módulo obriga cada chamador a
  gerar segredo, guardar resumo, calcular validade, marcar uso único, tratar
  reenvio e decidir a precedência entre revogar e resgatar.
- **Alavancagem:** um contrato serve o Adapter HTTP, a página e os testes.
- **Localidade:** token, validade e estado de uso mudam juntos.
- **Disciplina de Seam:** o armazenamento é privado, em memória. Ele **não** é
  um Seam, e não tem porta. Trocar por um banco é mudança interna. A Interface
  não muda, e nenhum chamador muda.
