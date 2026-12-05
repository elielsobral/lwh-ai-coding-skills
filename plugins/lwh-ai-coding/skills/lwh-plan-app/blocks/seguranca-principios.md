# Segurança · princípios

<!-- Gerado por scripts/build-blocks.mjs a partir de scripts/blocks-meta.json. Edite aquele arquivo, não este. -->

### Threat modeling
- O que é: Perguntar o que poderia dar errado, quem poderia atacar e o que mais doeria, antes de construir.
- Aplica-se quando: o app tem logins, dinheiro ou dados privados.
- Estágio: day-one-if
- Tipo: practice

### Least privilege
- O que é: Dar a cada chave e conta apenas o acesso de que precisa, nada mais.
- Aplica-se quando: o app usa chaves, usuários de banco ou contas de serviço.
- Estágio: day-one-if
- Tipo: checkable
- Prova: review
- Concluído quando: Cada chave e usuário de banco consegue fazer só o que o app precisa. Nenhuma chave admin ou root é usada enquanto o app roda.

### Secure defaults
- O que é: Quando falta uma configuração, o app escolhe a opção segura.
- Aplica-se quando: todo app.
- Estágio: day-one
- Tipo: checkable
- Escopo: cross-cutting
- Prova: test
- Concluído quando: Com uma configuração faltando, o app toma o caminho seguro: modo debug desligado, coisas novas privadas, acesso recusado.

### Secret rotation
- O que é: Trocar chaves numa agenda e, de imediato, se uma pode ter vazado.
- Aplica-se quando: o app está ao vivo e usa chaves de longa duração.
- Estágio: with-users
- Tipo: checkable
