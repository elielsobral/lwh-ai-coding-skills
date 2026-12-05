# Mantenha o código limpo

<!-- Gerado por scripts/build-blocks.mjs a partir de scripts/blocks-meta.json. Edite aquele arquivo, não este. -->

### Modularity
- O que é: Divida o código em partes pequenas, cada uma com um trabalho.
- Aplica-se quando: todo app.
- Estágio: day-one
- Tipo: checkable
- Escopo: cross-cutting
- Prova: review
- Concluído quando: Cada arquivo tem um trabalho que cabe em uma linha, e nenhum arquivo virou um balde de tudo.

### Separation
- O que é: Separação de responsabilidades: mantenha as telas, as regras de negócio e o acesso a dados em lugares separados.
- Aplica-se quando: todo app.
- Estágio: day-one
- Tipo: checkable
- Escopo: cross-cutting
- Prova: review
- Concluído quando: Código de tela, regras de negócio e acesso a dados vivem em lugares separados, e as regras podem ser testadas sem a tela.
