# Não envie bugs

<!-- Gerado por scripts/build-blocks.mjs a partir de scripts/blocks-meta.json. Edite aquele arquivo, não este. -->

### Environments
- O que é: Cópias separadas do app para construir, testar e para usuários reais, para os testes nunca tocarem dados reais.
- Aplica-se quando: o app vai ao ar.
- Estágio: go-live
- Tipo: checkable

### Store times in UTC
- O que é: Gravar toda hora num relógio padrão, e convertê-la para o fuso de cada usuário ao mostrar.
- Aplica-se quando: o app guarda datas ou horas.
- Estágio: day-one-if
- Tipo: checkable
- Prova: test
- Concluído quando: Horas são guardadas em UTC e mostradas no fuso do usuário. Um teste salva uma hora num fuso e lê em outro, e os dois mostram o mesmo momento.

### Regression tests
- O que é: Um teste adicionado a cada correção de bug, para o mesmo bug não voltar sem ser notado.
- Aplica-se quando: todo app.
- Estágio: day-one
- Tipo: checkable
- Escopo: cross-cutting
- Prova: review
- Concluído quando: Toda correção de bug vem com um teste que falha sem a correção e passa com ela, e o comando de verificação o roda.
