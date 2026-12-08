# Desempenho · escala horizontal

<!-- Gerado por scripts/build-blocks.mjs a partir de scripts/blocks-meta.json. Edite aquele arquivo, não este. -->

### Load balancing
- O que é: Distribuir o tráfego por vários servidores.
- Aplica-se quando: um servidor não basta mais.
- Estágio: at-scale
- Tipo: checkable

### Autoscaling
- O que é: Adicionar e remover servidores automaticamente conforme o tráfego sobe e desce.
- Aplica-se quando: o tráfego sobe e desce muito.
- Estágio: at-scale
- Tipo: checkable

### Sharding
- O que é: Dividir os dados de um banco por vários bancos.
- Aplica-se quando: um banco não consegue mais guardar os dados.
- Estágio: at-scale
- Tipo: checkable

### CDN & edge
- O que é: Entregar arquivos a partir de servidores perto de cada usuário.
- Aplica-se quando: os usuários estão longe do servidor.
- Estágio: with-users
- Tipo: checkable
