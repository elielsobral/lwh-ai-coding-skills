# IA · fundamentos

<!-- Gerado por scripts/build-blocks.mjs a partir de scripts/blocks-meta.json. Edite aquele arquivo, não este. -->

### Context window
- O que é: Quanto texto um modelo de IA consegue receber de uma vez, contando a pergunta e a resposta.
- Aplica-se quando: o termo aparece.
- Estágio: any
- Tipo: concept

### Token counting
- O que é: Modelos de IA medem texto em tokens, que são pedaços de palavras, e cobram por eles.
- Aplica-se quando: o termo aparece.
- Estágio: any
- Tipo: concept

### Sampling params
- O que é: Configurações como temperatura que deixam as respostas de um modelo de IA mais variadas ou mais previsíveis.
- Aplica-se quando: o termo aparece.
- Estágio: any
- Tipo: concept

### Streaming
- O que é: Mostrar uma resposta de IA enquanto ela está sendo escrita, em vez de depois de terminada.
- Aplica-se quando: usuários esperam na tela por uma resposta de IA.
- Estágio: day-one-if
- Tipo: checkable
- Prova: test
- Concluído quando: A resposta de IA aparece na tela enquanto é gerada, e uma falha no meio mostra uma mensagem clara.

### Prompt caching
- O que é: Deixar o provedor de IA reutilizar um prompt longo que você envia com frequência, para custar menos.
- Aplica-se quando: o app envia o mesmo prompt longo com frequência.
- Estágio: with-users
- Tipo: checkable
