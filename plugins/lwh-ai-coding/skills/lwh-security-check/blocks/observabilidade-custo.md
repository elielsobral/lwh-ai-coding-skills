# Observabilidade · custo

<!-- Gerado por scripts/build-blocks.mjs a partir de scripts/blocks-meta.json. Edite aquele arquivo, não este. -->

### Sampled logging
- O que é: Guardar só uma amostra dos logs rotineiros quando há muitos para armazenar.
- Aplica-se quando: os logs ficaram grandes demais.
- Estágio: at-scale
- Tipo: checkable

### Upstream call log
- O que é: Registrar cada chamada a um serviço externo pago, com quanto ela custou.
- Aplica-se quando: o app chama serviços externos pagos.
- Estágio: with-users
- Tipo: checkable

### Per-request cost
- O que é: Calcular quanto cada pedido custa em serviços pagos.
- Aplica-se quando: cada pedido custa dinheiro real.
- Estágio: with-users
- Tipo: checkable

### Cost alerts
- O que é: Receber um aviso antes de uma fatura por uso passar de um limite que você definiu.
- Aplica-se quando: o app vai ao ar e usa serviços pagos por uso.
- Estágio: go-live
- Tipo: checkable
