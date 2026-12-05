# Observabilidade · operações

<!-- Gerado por scripts/build-blocks.mjs a partir de scripts/blocks-meta.json. Edite aquele arquivo, não este. -->

### Feature flags
- O que é: Ligar ou desligar funcionalidades sem lançar código novo.
- Aplica-se quando: funcionalidades precisam ser ligadas sem um lançamento novo.
- Estágio: with-users
- Tipo: checkable

### Staged rollout
- O que é: Lançar para uma parcela pequena de usuários primeiro, e depois ampliar.
- Aplica-se quando: um lançamento ruim atingiria muitos usuários.
- Estágio: at-scale
- Tipo: practice

### Kill switch
- O que é: Uma forma de desligar uma funcionalidade ao vivo na hora se ela se comportar mal.
- Aplica-se quando: uma funcionalidade ao vivo pode precisar ser parada rápido.
- Estágio: with-users
- Tipo: checkable
