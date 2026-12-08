# Publique e vá ao ar

<!-- Gerado por scripts/build-blocks.mjs a partir de scripts/blocks-meta.json. Edite aquele arquivo, não este. -->

### Testing
- O que é: Verificações automatizadas que provam que cada funcionalidade funciona, para uma quebra ser pega antes dos usuários verem.
- Aplica-se quando: todo app.
- Estágio: day-one
- Tipo: checkable
- Escopo: cross-cutting
- Prova: test
- Concluído quando: Toda funcionalidade tem testes para o caso normal e pelo menos um caso de falha, e o comando de verificação roda todos.

### Playwright
- O que é: Testes que usam o app como uma pessoa, clicando por ele; Playwright é uma ferramenta comum para isso na web.
- Aplica-se quando: o app tem telas.
- Estágio: day-one-if
- Tipo: checkable
- Escopo: setup
- Prova: test
- Concluído quando: Pelo menos um teste dirige o app real como uma pessoa faria, e o comando de verificação o roda. Cada execução inicia a própria cópia do app e nunca reutiliza uma que já esteja rodando.

### CI/CD
- O que é: Rodar as verificações automaticamente em toda mudança, e lançar automaticamente quando passam.
- Aplica-se quando: o app vai ao ar.
- Estágio: go-live
- Tipo: checkable

### Domain & DNS
- O que é: O endereço web do seu app, e as configurações que o apontam para o seu servidor.
- Aplica-se quando: o app vai ao ar na internet.
- Estágio: go-live
- Tipo: checkable
