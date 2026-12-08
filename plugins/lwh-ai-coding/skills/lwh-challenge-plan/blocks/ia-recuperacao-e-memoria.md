# IA · recuperação e memória

<!-- Gerado por scripts/build-blocks.mjs a partir de scripts/blocks-meta.json. Edite aquele arquivo, não este. -->

### Embeddings
- O que é: Números que capturam o que um texto significa, para textos semelhantes poderem ser encontrados.
- Aplica-se quando: o termo aparece.
- Estágio: any
- Tipo: concept

### Vector database
- O que é: Um banco de dados feito para encontrar os itens guardados mais próximos em significado de uma consulta.
- Aplica-se quando: o termo aparece.
- Estágio: any
- Tipo: concept

### RAG
- O que é: A IA primeiro busca documentos relevantes, e então responde a partir deles.
- Aplica-se quando: um modelo de IA responde a partir dos documentos do próprio app.
- Estágio: day-one-if
- Tipo: checkable
- Prova: test
- Concluído quando: As respostas vêm dos documentos recuperados. Uma pergunta sem documento correspondente recebe um honesto 'não sei', não uma resposta inventada.

### Chunking
- O que é: Dividir documentos em pedaços pequenos para as partes certas poderem ser encontradas e enviadas à IA.
- Aplica-se quando: o termo aparece.
- Estágio: any
- Tipo: concept

### Citations
- O que é: Mostrar de quais documentos uma resposta de IA veio.
- Aplica-se quando: um modelo de IA responde a partir dos documentos do próprio app.
- Estágio: day-one-if
- Tipo: checkable
- Prova: test
- Concluído quando: Cada resposta mostra quais documentos usou, e cada referência abre a fonte certa.

### Conversation memory
- O que é: Deixar um chat de IA lembrar mensagens anteriores, dentro dos limites do modelo.
- Aplica-se quando: o app tem um chat de IA.
- Estágio: day-one-if
- Tipo: checkable
- Prova: test
- Concluído quando: Uma pergunta de acompanhamento que depende de mensagens anteriores é respondida corretamente, e um chat longo fica dentro do limite do modelo.

### Knowledge freshness
- O que é: Manter atualizados os documentos a partir dos quais a IA responde.
- Aplica-se quando: os documentos a partir dos quais um modelo de IA responde continuam mudando.
- Estágio: with-users
- Tipo: checkable
