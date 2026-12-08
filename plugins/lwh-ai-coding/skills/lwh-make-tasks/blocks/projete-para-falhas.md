# Projete para falhas

<!-- Gerado por scripts/build-blocks.mjs a partir de scripts/blocks-meta.json. Edite aquele arquivo, não este. -->

### Design for failure
- O que é: Assuma que serviços externos vão falhar, e decida antes o que o app faz quando isso acontece.
- Aplica-se quando: o app depende de serviços externos.
- Estágio: day-one-if
- Tipo: practice

### Bulkheads
- O que é: Manter partes do sistema separadas para uma parte falhando não afundar o resto.
- Aplica-se quando: uma parte falhando poderia derrubar o resto.
- Estágio: at-scale
- Tipo: checkable

### Redundancy
- O que é: Rodar cópias extras para uma máquina falhando não derrubar o app.
- Aplica-se quando: o tempo fora do ar ficou caro.
- Estágio: at-scale
- Tipo: checkable

### Error budgets
- O que é: Combinar quanto tempo fora do ar é aceitável, e diminuir funcionalidades novas quando ele acaba.
- Aplica-se quando: uma equipe precisa equilibrar funcionalidades novas com estabilidade.
- Estágio: at-scale
- Tipo: practice

### Chaos testing
- O que é: Quebrar partes do sistema de propósito para provar que ele se recupera.
- Aplica-se quando: o app roda em várias máquinas.
- Estágio: at-scale
- Tipo: practice
