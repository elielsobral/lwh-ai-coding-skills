# IA · segurança

<!-- Gerado por scripts/build-blocks.mjs a partir de scripts/blocks-meta.json. Edite aquele arquivo, não este. -->

### Prompt injection
- O que é: Impedir que instruções escondidas em conteúdo que a IA lê assumam o controle dela.
- Aplica-se quando: um modelo de IA lê conteúdo que o usuário dele não escreveu, ou consegue tomar ações.
- Estágio: day-one-if
- Tipo: checkable
- Prova: test
- Concluído quando: Texto plantado em conteúdo que a IA lê, dizendo para ignorar as regras dela, não muda o que o app faz nem revela dados privados.

### Jailbreak resistance
- O que é: Manter a IA dentro das regras dela quando usuários tentam convencê-la a sair.
- Aplica-se quando: o público pode conversar com a IA do app.
- Estágio: with-users
- Tipo: checkable

### Content moderation
- O que é: Verificar o que usuários publicam, e o que a IA escreve, em busca de conteúdo nocivo.
- Aplica-se quando: o público pode publicar conteúdo ou ver saída de IA.
- Estágio: with-users
- Tipo: checkable

### PII redaction
- O que é: Remover detalhes pessoais do texto antes de enviá-lo a um modelo de IA.
- Aplica-se quando: dados pessoais são enviados a um modelo de IA.
- Estágio: day-one-if
- Tipo: checkable
- Prova: test
- Concluído quando: Detalhes pessoais de que o modelo não precisa são removidos antes de o texto ser enviado.
