# Desempenho · concorrência

<!-- Gerado por scripts/build-blocks.mjs a partir de scripts/blocks-meta.json. Edite aquele arquivo, não este. -->

### Async I/O
- O que é: Deixar um worker atender muitos pedidos em espera de uma vez em vez de esperar cada um na fila.
- Aplica-se quando: um worker precisa atender muitas esperas de uma vez.
- Estágio: at-scale
- Tipo: checkable

### Bounded fan-out
- O que é: Rodar chamadas externas em paralelo, mas só um número limitado por vez.
- Aplica-se quando: o app roda muitas chamadas externas em paralelo.
- Estágio: with-users
- Tipo: checkable

### Debounce & throttle
- O que é: Esperar uma pausa, ou limitar a taxa, antes de agir em gatilhos repetidos rápidos como digitar.
- Aplica-se quando: a tela dispara gatilhos rápidos, como busca enquanto se digita.
- Estágio: day-one-if
- Tipo: checkable
- Prova: test
- Concluído quando: Digitar rápido numa busca ao vivo envia um pedido depois da pausa, não um por tecla.

### Pre-aggregation
- O que é: Manter contagens e totais atualizados conforme os dados mudam, em vez de somá-los a cada pedido.
- Aplica-se quando: contagens e totais são lentos de calcular ao vivo.
- Estágio: at-scale
- Tipo: checkable

### Load leveling
- O que é: Colocar picos de trabalho numa fila e processá-los num ritmo constante.
- Aplica-se quando: o trabalho chega em picos.
- Estágio: at-scale
- Tipo: checkable
