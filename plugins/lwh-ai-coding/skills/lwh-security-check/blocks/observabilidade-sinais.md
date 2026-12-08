# Observabilidade · sinais

<!-- Gerado por scripts/build-blocks.mjs a partir de scripts/blocks-meta.json. Edite aquele arquivo, não este. -->

### Structured logs
- O que é: Logs escritos num formato consistente, com hora, nível e mensagem, para poderem ser buscados.
- Aplica-se quando: todo app.
- Estágio: day-one
- Tipo: checkable
- Escopo: cross-cutting
- Prova: review
- Concluído quando: O app registra erros e eventos-chave com hora, nível e mensagem, e nunca registra um segredo ou senha.

### Error tracking
- O que é: Um serviço que coleta erros do app ao vivo e os agrupa, para nenhum passar despercebido.
- Aplica-se quando: o app vai ao ar.
- Estágio: go-live
- Tipo: checkable

### Metrics
- O que é: Números acompanhados ao longo do tempo, como pedidos por minuto ou erros por hora.
- Aplica-se quando: o app está ao vivo e a saúde dele precisa ser vigiada.
- Estágio: with-users
- Tipo: checkable

### Request IDs
- O que é: Um id único anexado a cada pedido, para a trilha dele poder ser seguida nos logs.
- Aplica-se quando: um problema precisa ser seguido pelos logs.
- Estágio: with-users
- Tipo: checkable

### New-error alerts
- O que é: Uma mensagem para você quando aparece um erro que nunca foi visto antes.
- Aplica-se quando: o app está ao vivo.
- Estágio: with-users
- Tipo: checkable

### The four golden signals
- O que é: Vigiar tráfego, erros, velocidade e quão cheio o sistema está; juntos eles mostram a saúde dele.
- Aplica-se quando: o app está ao vivo e a saúde dele precisa ser vigiada.
- Estágio: with-users
- Tipo: practice
