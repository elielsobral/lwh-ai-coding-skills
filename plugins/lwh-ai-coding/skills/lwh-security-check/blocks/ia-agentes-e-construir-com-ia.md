# IA · agentes e construir com IA

<!-- Gerado por scripts/build-blocks.mjs a partir de scripts/blocks-meta.json. Edite aquele arquivo, não este. -->

### Agent loop
- O que é: Uma IA que planeja, age, verifica o resultado e repete até o trabalho estar feito.
- Aplica-se quando: o termo aparece.
- Estágio: any
- Tipo: concept

### MCP
- O que é: Uma forma padrão de conectar assistentes de IA a ferramentas e fontes de dados.
- Aplica-se quando: o termo aparece.
- Estágio: any
- Tipo: concept

### Autonomy guardrails
- O que é: Limites ao que um agente de IA pode fazer sem perguntar, e quantos passos pode dar.
- Aplica-se quando: um modelo de IA no app consegue tomar ações que mudam coisas.
- Estágio: day-one-if
- Tipo: checkable
- Prova: test
- Concluído quando: Ações que mudam ou apagam coisas precisam da aprovação do usuário, e cada execução tem um teto de passos.

### Context engineering
- O que é: Escolher com cuidado o que a IA vê, para ela ter o que precisa e nada que a distraia.
- Aplica-se quando: o termo aparece.
- Estágio: any
- Tipo: concept

### AI code review
- O que é: Ter uma IA revisando cada mudança em busca de bugs antes de mantê-la.
- Aplica-se quando: todo app.
- Estágio: day-one
- Tipo: practice

### Verify with AI
- O que é: Fazer a IA rodar e testar o que construiu, em vez de confiar que funciona.
- Aplica-se quando: todo app.
- Estágio: day-one
- Tipo: practice

### Live prompts
- O que é: Mudar os prompts do app sem lançar código novo.
- Aplica-se quando: prompts precisam de ajuste enquanto o app está ao vivo.
- Estágio: with-users
- Tipo: checkable

### Prompt versioning
- O que é: Manter um histórico de mudanças de prompt, para uma mudança ruim poder ser desfeita.
- Aplica-se quando: prompts mudam enquanto o app está ao vivo.
- Estágio: with-users
- Tipo: checkable

### Safe templates
- O que é: Deixar usuários editar templates que só preenchem lacunas e nunca conseguem rodar código.
- Aplica-se quando: usuários podem editar templates que o app preenche.
- Estágio: with-users
- Tipo: checkable
