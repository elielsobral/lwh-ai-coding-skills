# Segurança · acesso

<!-- Gerado por scripts/build-blocks.mjs a partir de scripts/blocks-meta.json. Edite aquele arquivo, não este. -->

### Authorization
- O que é: Verificar o que um usuário logado tem permissão de fazer.
- Aplica-se quando: o app tem logins.
- Estágio: day-one-if
- Tipo: checkable
- Escopo: cross-cutting
- Prova: test
- Concluído quando: Toda ação verifica no servidor que este usuário pode fazê-la. Esconder um botão não conta como verificação.

### Owner-only access
- O que é: Usuários só podem ver e mudar as próprias coisas.
- Aplica-se quando: usuários têm dados privados próprios.
- Estágio: day-one-if
- Tipo: checkable
- Escopo: cross-cutting
- Prova: test
- Concluído quando: Um usuário logado que pede o item de outro pelo id é recusado, para ler, mudar e apagar.

### Role-based access
- O que é: Tipos diferentes de usuários, como admins e membros, recebem permissões diferentes.
- Aplica-se quando: o app tem mais de um tipo de usuário, como admin e membro.
- Estágio: day-one-if
- Tipo: checkable
- Prova: test
- Concluído quando: Cada papel consegue fazer exatamente as ações permitidas. Um teste tenta cada ação proibida como cada papel.
