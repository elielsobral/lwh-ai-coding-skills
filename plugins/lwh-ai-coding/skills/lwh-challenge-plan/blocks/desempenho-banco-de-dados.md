# Desempenho · banco de dados

<!-- Gerado por scripts/build-blocks.mjs a partir de scripts/blocks-meta.json. Edite aquele arquivo, não este. -->

### Indexing
- O que é: Adicionar estruturas de busca ao banco para as consultas não varrerem cada linha.
- Aplica-se quando: as tabelas cresceram e as buscas estão lentas.
- Estágio: with-users
- Tipo: checkable

### N+1 queries
- O que é: A lentidão quando uma lista faz uma consulta ao banco por item em vez de uma para todos.
- Aplica-se quando: listas mostram dados relacionados do banco.
- Estágio: day-one-if
- Tipo: checkable
- Prova: test
- Concluído quando: Carregar uma lista faz um número pequeno e fixo de consultas, não uma por item. Um teste as conta.

### Query plans (EXPLAIN)
- O que é: Perguntar ao banco como ele vai rodar uma consulta, para ver por que ela é lenta.
- Aplica-se quando: uma consulta específica está lenta.
- Estágio: with-users
- Tipo: practice

### Connection pooling
- O que é: Reutilizar um conjunto pequeno de conexões ao banco em vez de abrir uma por pedido.
- Aplica-se quando: o app está ao vivo e abre muitas conexões ao banco.
- Estágio: with-users
- Tipo: checkable

### Read replicas
- O que é: Cópias do banco que tiram a carga de leitura do principal.
- Aplica-se quando: as leituras sobrecarregam um banco.
- Estágio: at-scale
- Tipo: checkable

### Materialized views
- O que é: Guardar o resultado de uma consulta cara e atualizá-lo de tempos em tempos.
- Aplica-se quando: um relatório caro é lido com frequência.
- Estágio: at-scale
- Tipo: checkable

### Bulk operations
- O que é: Gravar muitas linhas de uma vez em vez de uma a uma.
- Aplica-se quando: o app grava muitas linhas de uma vez.
- Estágio: with-users
- Tipo: checkable

### Pagination
- O que é: Carregar listas longas uma página de cada vez.
- Aplica-se quando: uma lista pode ficar longa.
- Estágio: day-one-if
- Tipo: checkable
- Prova: test
- Concluído quando: Listas longas carregam uma página de cada vez. Nenhum pedido retorna todas as linhas.
