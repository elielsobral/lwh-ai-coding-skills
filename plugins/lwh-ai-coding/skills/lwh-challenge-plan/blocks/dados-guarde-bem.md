# Dados: guarde bem

<!-- Gerado por scripts/build-blocks.mjs a partir de scripts/blocks-meta.json. Edite aquele arquivo, não este. -->

### Databases
- O que é: Guarde os dados do app para sobreviverem a reinícios e poderem ser buscados.
- Aplica-se quando: o app guarda dados.
- Estágio: day-one-if
- Tipo: checkable
- Prova: test
- Concluído quando: Dados que precisam durar ficam num banco de dados e continuam lá depois que o app reinicia.

### JSON
- O que é: Um formato de texto simples para dados estruturados que quase todo programa consegue ler.
- Aplica-se quando: o termo aparece.
- Estágio: any
- Tipo: concept

### SQL
- O que é: A linguagem usada para pedir dados a um banco relacional e para mudá-los.
- Aplica-se quando: o termo aparece.
- Estágio: any
- Tipo: concept

### Data modeling
- O que é: Decidir quais tipos de coisas o app guarda e como eles se ligam.
- Aplica-se quando: o app guarda dados.
- Estágio: day-one-if
- Tipo: checkable
- Prova: review
- Concluído quando: Cada tipo de coisa é guardado uma vez, coisas relacionadas ficam ligadas, e nenhum fato fica em dois lugares que possam discordar.

### Migrations
- O que é: Arquivos que registram cada mudança na estrutura do banco, para toda cópia poder ser atualizada.
- Aplica-se quando: o app usa um banco de dados com tabelas.
- Estágio: day-one-if
- Tipo: checkable
- Prova: test
- Concluído quando: Toda mudança nas tabelas é um arquivo de migração no projeto, e um banco novo construído a partir das migrações funciona com o app.

### Transactions
- O que é: Agrupe várias mudanças para todas acontecerem juntas, ou nenhuma.
- Aplica-se quando: uma ação muda vários registros que precisam ficar em sincronia.
- Estágio: day-one-if
- Tipo: checkable
- Prova: test
- Concluído quando: Quando uma gravação com vários passos falha no meio, nenhum dos passos fica gravado. Um teste força a falha.

### NoSQL
- O que é: Bancos de dados que guardam documentos ou pares chave-valor em vez de tabelas.
- Aplica-se quando: o termo aparece.
- Estágio: any
- Tipo: concept
