# Desempenho · cache

<!-- Gerado por scripts/build-blocks.mjs a partir de scripts/blocks-meta.json. Edite aquele arquivo, não este. -->

### Caching
- O que é: Guardar o resultado de um trabalho caro para o próximo pedido reutilizar.
- Aplica-se quando: o mesmo trabalho caro se repete com frequência.
- Estágio: with-users
- Tipo: checkable

### Cache invalidation
- O que é: Remover ou atualizar dados em cache quando os dados reais mudam.
- Aplica-se quando: o app faz cache de dados que mudam.
- Estágio: with-users
- Tipo: checkable

### Negative caching
- O que é: Lembrar que uma busca não encontrou nada, para ela não ser repetida na hora.
- Aplica-se quando: buscas que não encontram nada se repetem com frequência.
- Estágio: at-scale
- Tipo: checkable

### Dynamic TTL
- O que é: Deixar cada item em cache expirar no próprio ritmo, dependendo da velocidade com que fica velho.
- Aplica-se quando: itens em cache ficam velhos em velocidades diferentes.
- Estágio: at-scale
- Tipo: checkable

### HTTP caching & ETags
- O que é: Deixar navegadores reutilizar uma resposta que já têm quando ela não mudou.
- Aplica-se quando: clientes buscam as mesmas respostas repetidamente.
- Estágio: at-scale
- Tipo: checkable

### Semantic caching
- O que é: Reutilizar uma resposta de IA quando uma pergunta nova significa o mesmo que uma anterior.
- Aplica-se quando: muitos usuários fazem perguntas parecidas a um modelo de IA.
- Estágio: at-scale
- Tipo: checkable
