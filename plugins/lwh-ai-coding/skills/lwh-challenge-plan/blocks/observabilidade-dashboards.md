# Observabilidade · dashboards

<!-- Gerado por scripts/build-blocks.mjs a partir de scripts/blocks-meta.json. Edite aquele arquivo, não este. -->

### Per-job metrics
- O que é: Acompanhar com que frequência cada job em segundo plano roda e falha, e quanto demora.
- Aplica-se quando: jobs em segundo plano rodam no uso real.
- Estágio: with-users
- Tipo: checkable

### Business metrics
- O que é: Acompanhar os números que mostram se o app funciona para as pessoas, como cadastros e pedidos.
- Aplica-se quando: o app está ao vivo.
- Estágio: with-users
- Tipo: checkable

### Uptime monitoring
- O que é: Um serviço externo que verifica se o app está acessível e avisa quando não está.
- Aplica-se quando: o app vai ao ar.
- Estágio: go-live
- Tipo: checkable
