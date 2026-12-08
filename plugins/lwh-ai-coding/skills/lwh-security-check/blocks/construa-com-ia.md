# Construa com IA

<!-- Gerado por scripts/build-blocks.mjs a partir de scripts/blocks-meta.json. Edite aquele arquivo, não este. -->

### CLAUDE.md
- O que é: Um arquivo de regras do projeto que a IA lê no início de toda sessão.
- Aplica-se quando: todo app.
- Estágio: day-one
- Tipo: checkable
- Escopo: setup
- Prova: test
- Concluído quando: O CLAUDE.md existe, nomeia o único comando de verificação, liga para docs/plan.md e lista as "Regras de toda mudança". O comando de verificação roda lint, checagem de tipos onde a linguagem tem, e todos os testes, e passa.

### Agent memory
- O que é: Notas que um assistente de IA mantém entre sessões, para lembrar fatos sobre você ou o projeto.
- Aplica-se quando: o termo aparece.
- Estágio: any
- Tipo: concept

### Skills
- O que é: Um conjunto empacotado de instruções que um assistente de IA segue para fazer um trabalho do mesmo jeito toda vez.
- Aplica-se quando: o termo aparece.
- Estágio: any
- Tipo: concept
