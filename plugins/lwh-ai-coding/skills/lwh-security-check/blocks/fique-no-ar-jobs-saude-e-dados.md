# Fique no ar: jobs, saúde e dados

<!-- Gerado por scripts/build-blocks.mjs a partir de scripts/blocks-meta.json. Edite aquele arquivo, não este. -->

### Background jobs
- O que é: Rodar trabalho lento fora do pedido do usuário, para a tela responder na hora.
- Aplica-se quando: algum trabalho que o usuário não acompanha leva mais de poucos segundos, como enviar e-mail, importar um arquivo ou montar um relatório.
- Estágio: day-one-if
- Tipo: checkable
- Prova: test
- Concluído quando: Trabalho lento que o usuário não acompanha roda fora do pedido. O usuário recebe uma resposta imediata e consegue ver se o job terminou ou falhou.

### Dead-letter queue
- O que é: Um lugar onde jobs que falham sem parar ficam separados para uma pessoa olhar.
- Aplica-se quando: jobs em segundo plano falham no uso real.
- Estágio: with-users
- Tipo: checkable

### Idempotent ingest
- O que é: Processar cada mensagem recebida de outro sistema só uma vez, mesmo que chegue duas.
- Aplica-se quando: o app recebe mensagens de outros sistemas.
- Estágio: day-one-if
- Tipo: checkable
- Prova: test
- Concluído quando: A mesma mensagem recebida entregue duas vezes é processada uma vez.

### Checkpoints
- O que é: Salvar o progresso em jobs longos, para um reinício continuar em vez de começar de novo.
- Aplica-se quando: jobs rodam por muitos minutos.
- Estágio: with-users
- Tipo: checkable

### Health probes
- O que é: Um endereço simples que informa se o app e o que ele depende estão funcionando.
- Aplica-se quando: o app está ao vivo e depende de serviços externos.
- Estágio: with-users
- Tipo: checkable

### Heartbeats
- O que é: Sinais regulares de ainda vivo vindos de workers em segundo plano, para uma falha silenciosa ser notada.
- Aplica-se quando: workers em segundo plano rodam sem supervisão.
- Estágio: with-users
- Tipo: checkable

### Race conditions
- O que é: Bugs em que duas coisas acontecendo ao mesmo tempo dão o resultado errado, como vender o último assento duas vezes.
- Aplica-se quando: dois pedidos podem mudar a mesma coisa ao mesmo tempo, como estoque, assentos ou saldo.
- Estágio: day-one-if
- Tipo: checkable
- Prova: test
- Concluído quando: Dois pedidos no mesmo instante para o último item: exatamente um dá certo. Um teste dispara os dois juntos.

### Optimistic locking
- O que é: Detectar quando duas pessoas editaram o mesmo registro, em vez de uma sobrescrever a outra em silêncio.
- Aplica-se quando: duas pessoas podem editar o mesmo registro.
- Estágio: with-users
- Tipo: checkable

### Backups & restore drills
- O que é: Copiar os dados regularmente, e praticar a restauração para saber que funciona.
- Aplica-se quando: o app vai ao ar com dados que vale a pena guardar.
- Estágio: go-live
- Tipo: checkable
