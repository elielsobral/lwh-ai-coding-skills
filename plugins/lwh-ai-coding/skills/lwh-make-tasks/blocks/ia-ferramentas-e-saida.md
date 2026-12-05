# IA · ferramentas e saída

<!-- Gerado por scripts/build-blocks.mjs a partir de scripts/blocks-meta.json. Edite aquele arquivo, não este. -->

### Tool use
- O que é: Deixar um modelo de IA chamar funções no seu código, como uma busca, para obter fatos ou tomar ações.
- Aplica-se quando: o termo aparece.
- Estágio: any
- Tipo: concept

### JSON mode
- O que é: Uma configuração que faz um modelo de IA responder em JSON válido.
- Aplica-se quando: o termo aparece.
- Estágio: any
- Tipo: concept

### Structured output
- O que é: Fazer a IA responder numa forma fixa que o seu código verifica antes de usar.
- Aplica-se quando: o código do app usa a resposta de um modelo de IA.
- Estágio: day-one-if
- Tipo: checkable
- Prova: test
- Concluído quando: A saída de IA usada por código é verificada contra um schema. Uma resposta malformada é tentada de novo ou recusada, nunca repassada.

### Model selection
- O que é: Escolher o modelo de IA que se encaixa no custo e na qualidade do trabalho, e definir essa escolha num só lugar.
- Aplica-se quando: o app chama um modelo de IA.
- Estágio: day-one-if
- Tipo: checkable
- Prova: review
- Concluído quando: O nome do modelo é fixado numa única configuração, não espalhado pelo código nem deixado num padrão que muda.

### Non-determinism
- O que é: O mesmo prompt pode dar respostas diferentes a cada vez, então os testes verificam fatos, não a redação.
- Aplica-se quando: o app chama um modelo de IA.
- Estágio: day-one-if
- Tipo: checkable
- Prova: review
- Concluído quando: Testes de funcionalidades de IA afirmam fatos que precisam valer, nunca a redação exata.

### Multimodal input
- O que é: Modelos de IA que aceitam imagens, áudio ou arquivos além de texto.
- Aplica-se quando: o termo aparece.
- Estágio: any
- Tipo: concept
