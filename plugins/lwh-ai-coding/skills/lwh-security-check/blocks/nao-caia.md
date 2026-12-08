# Não caia

<!-- Gerado por scripts/build-blocks.mjs a partir de scripts/blocks-meta.json. Edite aquele arquivo, não este. -->

### Timeouts
- O que é: Dar a toda chamada externa um limite de tempo, para um serviço travado não congelar o app.
- Aplica-se quando: o app chama serviços externos.
- Estágio: day-one-if
- Tipo: checkable
- Prova: test
- Concluído quando: Toda chamada externa tem um limite de tempo. Com um serviço que trava, o app desiste e avisa o usuário.

### Retry
- O que é: Tentar de novo uma chamada que falhou depois de uma espera curta, um número limitado de vezes.
- Aplica-se quando: o app chama serviços externos.
- Estágio: day-one-if
- Tipo: checkable
- Prova: test
- Concluído quando: Uma chamada que falha por pouco é tentada de novo algumas vezes com esperas crescentes, e então desiste com um erro claro. Erros que nunca podem dar certo não são tentados de novo.

### Circuit breaker
- O que é: Parar de chamar um serviço que falha sem parar, e tentar de novo depois.
- Aplica-se quando: um serviço externo falha com frequência no uso real.
- Estágio: with-users
- Tipo: checkable

### Error handling
- O que é: Capturar falhas, mostrar ao usuário uma mensagem simples e registrar os detalhes.
- Aplica-se quando: todo app.
- Estágio: day-one
- Tipo: checkable
- Escopo: cross-cutting
- Prova: test
- Concluído quando: Uma falha mostra ao usuário uma mensagem simples e é registrada com detalhes. Nenhum erro bruto ou stack trace chega à tela.

### Idempotency
- O que é: Garantir que uma ação enviada duas vezes, por duplo clique ou nova tentativa, aconteça só uma.
- Aplica-se quando: uma ação nunca pode acontecer duas vezes, como um pagamento, um pedido ou um e-mail.
- Estágio: day-one-if
- Tipo: checkable
- Prova: test
- Concluído quando: O mesmo pedido enviado duas vezes, por duplo clique ou nova tentativa, tem o efeito de um.

### Fallback
- O que é: Ter uma resposta ou serviço de reserva pronto quando o principal falha.
- Aplica-se quando: uma funcionalidade deveria continuar funcionando quando uma parte falha.
- Estágio: with-users
- Tipo: checkable

### Graceful degradation
- O que é: Manter o resto de uma funcionalidade funcionando quando uma parte dela falha.
- Aplica-se quando: uma funcionalidade deveria continuar funcionando quando uma parte falha.
- Estágio: with-users
- Tipo: checkable

### Free-first cascade
- O que é: Tentar fontes gratuitas de dados primeiro, e pagar por uma chamada só quando elas não trazem nada.
- Aplica-se quando: o app paga por chamada por dados que muitas vezes conseguiria de graça.
- Estágio: with-users
- Tipo: checkable

### Concurrency gate
- O que é: Limitar quantos pedidos pesados rodam ao mesmo tempo.
- Aplica-se quando: pedidos pesados chegam mais rápido do que o app consegue atender.
- Estágio: at-scale
- Tipo: checkable

### Single-flight
- O que é: Quando muitos pedidos idênticos chegam juntos, fazer o trabalho uma vez e compartilhar a resposta.
- Aplica-se quando: muitos pedidos idênticos chegam ao mesmo tempo.
- Estágio: at-scale
- Tipo: checkable

### Per-host pacing
- O que é: Espaçar chamadas a cada serviço externo para ficar dentro dos limites de taxa dele.
- Aplica-se quando: o app chama fortemente serviços externos com limite de taxa.
- Estágio: with-users
- Tipo: checkable

### Quota ledger
- O que é: Manter uma contagem compartilhada do uso de uma chave limitada entre todos os workers.
- Aplica-se quando: vários workers compartilham uma chave limitada.
- Estágio: at-scale
- Tipo: checkable

### Load shedding
- O que é: Recusar alguns pedidos rápido quando sobrecarregado, para o resto ainda dar certo.
- Aplica-se quando: o tráfego pode exceder a capacidade.
- Estágio: at-scale
- Tipo: checkable

### Degrade under quota
- O que é: Quando uma cota paga acaba, trocar para um modo mais barato ou reduzido em vez de falhar.
- Aplica-se quando: o app pode esgotar uma cota paga.
- Estágio: with-users
- Tipo: checkable

### Rate limiting
- O que é: Limitar quantos pedidos cada chamador consegue fazer num período.
- Aplica-se quando: o app vai ao ar com endpoints públicos ou caros.
- Estágio: go-live
- Tipo: checkable
