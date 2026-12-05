# Acerte os detalhes

<!-- Gerado por scripts/build-blocks.mjs a partir de scripts/blocks-meta.json. Edite aquele arquivo, não este. -->

### Debugging with AI
- O que é: Dar à IA o erro exato e os passos que o causam, e fazê-la encontrar a causa antes de mudar código.
- Aplica-se quando: todo app.
- Estágio: day-one
- Tipo: practice

### Component library
- O que é: Um conjunto compartilhado de botões, campos e diálogos, para toda tela parecer e se comportar igual.
- Aplica-se quando: o app tem telas.
- Estágio: day-one-if
- Tipo: practice

### Guessable IDs
- O que é: Usar ids em links que não podem ser adivinhados contando, como 1, 2, 3.
- Aplica-se quando: ids aparecem em links ou na API.
- Estágio: day-one-if
- Tipo: checkable
- Prova: test
- Concluído quando: Ids em links e respostas da API não são números sequenciais. Mudar um id em um não encontra nada.

### Account recovery
- O que é: Uma forma segura de usuários que esqueceram a senha voltarem a entrar.
- Aplica-se quando: usuários entram com senha.
- Estágio: day-one-if
- Tipo: checkable
- Prova: test
- Concluído quando: Um link de redefinição funciona uma vez e expira. A página de redefinição dá a mesma resposta tendo ou não uma conta com aquele e-mail.

### Soft delete
- O que é: Esconder itens apagados em vez de apagá-los de vez, para poderem ser restaurados.
- Aplica-se quando: o usuário quer que itens apagados possam ser restaurados.
- Estágio: day-one-if
- Tipo: checkable
- Prova: test
- Concluído quando: Um item apagado some para o usuário e pode ser restaurado por um período definido.
