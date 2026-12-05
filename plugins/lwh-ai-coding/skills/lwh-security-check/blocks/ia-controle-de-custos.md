# IA · controle de custos

<!-- Gerado por scripts/build-blocks.mjs a partir de scripts/blocks-meta.json. Edite aquele arquivo, não este. -->

### Budget caps
- O que é: Um limite de gastos por usuário e um geral que param as chamadas de IA quando atingidos.
- Aplica-se quando: o app chama um modelo de IA pago.
- Estágio: day-one-if
- Tipo: checkable
- Prova: test
- Concluído quando: Um limite de uso por usuário, e um geral, para as chamadas de IA quando atingidos e mostra uma mensagem clara.

### Batch API
- O que é: Enviar grandes jobs de IA para rodar depois a um preço menor.
- Aplica-se quando: grandes jobs de IA podem esperar pelos resultados.
- Estágio: with-users
- Tipo: checkable

### Model routing
- O que é: Enviar cada pedido ao modelo de IA mais barato que consegue lidar com ele.
- Aplica-se quando: os custos de IA ficaram significativos.
- Estágio: with-users
- Tipo: checkable

### Unified interface
- O que é: Uma camada no seu código que fala com todo provedor de IA do mesmo jeito.
- Aplica-se quando: o app usa mais de um provedor de IA.
- Estágio: with-users
- Tipo: checkable
