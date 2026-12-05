# Como o app se encaixa

<!-- Gerado por scripts/build-blocks.mjs a partir de scripts/blocks-meta.json. Edite aquele arquivo, não este. -->

### Frontend & backend
- O que é: O frontend é o que roda na tela do usuário; o backend é o que roda no servidor.
- Aplica-se quando: o termo aparece.
- Estágio: any
- Tipo: concept

### API
- O que é: Um conjunto de pedidos que um programa pode enviar a outro, com respostas combinadas.
- Aplica-se quando: o termo aparece.
- Estágio: any
- Tipo: concept

### Webhooks
- O que é: Outro serviço chama o seu app quando algo acontece lá, como um pagamento concluído.
- Aplica-se quando: outro serviço precisa avisar o app quando algo acontece, como um pagamento.
- Estágio: day-one-if
- Tipo: checkable
- Prova: test
- Concluído quando: Um webhook com assinatura ausente ou errada é recusado, e o mesmo webhook entregue duas vezes tem o efeito de um.

### HTTP status codes
- O que é: O número que toda resposta web carrega para dizer se o pedido funcionou e, se não, por quê.
- Aplica-se quando: o app tem uma API.
- Estágio: day-one-if
- Tipo: checkable
- Escopo: cross-cutting
- Prova: test
- Concluído quando: Erros retornam o código de status correspondente (não encontrado, não permitido, entrada inválida), nunca um código de sucesso com um erro dentro.

### Cookies
- O que é: Pequenas porções de dados que um site guarda no navegador, muitas vezes para lembrar quem está logado.
- Aplica-se quando: o termo aparece.
- Estágio: any
- Tipo: concept
