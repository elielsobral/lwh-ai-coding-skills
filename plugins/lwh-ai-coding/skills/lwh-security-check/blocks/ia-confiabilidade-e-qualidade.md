# IA · confiabilidade e qualidade

<!-- Gerado por scripts/build-blocks.mjs a partir de scripts/blocks-meta.json. Edite aquele arquivo, não este. -->

### Hallucinations
- O que é: Quando um modelo de IA afirma algo falso com confiança.
- Aplica-se quando: o termo aparece.
- Estágio: any
- Tipo: concept

### Output guardrails
- O que é: Verificar a resposta da IA antes de agir sobre ela ou mostrá-la como fato.
- Aplica-se quando: a saída de IA dispara ações ou é mostrada como fato.
- Estágio: day-one-if
- Tipo: checkable
- Prova: test
- Concluído quando: A saída de IA é verificada antes de agir, e uma resposta fora dos limites permitidos é bloqueada.

### Evals
- O que é: Um conjunto de perguntas de teste com respostas boas conhecidas, rodado para medir a qualidade de uma funcionalidade de IA.
- Aplica-se quando: uma funcionalidade de IA é central para o app.
- Estágio: day-one-if
- Tipo: checkable
- Prova: test
- Concluído quando: Cada prompt tem um pequeno conjunto de entradas de exemplo com fatos que a resposta precisa conter, rodado como teste.

### LLM-as-judge
- O que é: Usar um modelo de IA para avaliar as respostas de outro em volume.
- Aplica-se quando: a qualidade da saída de IA precisa ser avaliada em volume.
- Estágio: with-users
- Tipo: checkable

### A/B testing
- O que é: Mostrar duas versões a usuários diferentes e medir qual funciona melhor.
- Aplica-se quando: há tráfego suficiente para comparar duas versões.
- Estágio: at-scale
- Tipo: practice

### LLM tracing
- O que é: Registrar cada chamada de IA com entrada, saída, tempo e custo, para depurar e melhorar.
- Aplica-se quando: funcionalidades de IA rodam no uso real.
- Estágio: with-users
- Tipo: checkable
