# Segurança · dados

<!-- Gerado por scripts/build-blocks.mjs a partir de scripts/blocks-meta.json. Edite aquele arquivo, não este. -->

### TLS
- O que é: Criptografar o tráfego entre o navegador e o servidor; é o cadeado na barra de endereço.
- Aplica-se quando: o app vai ao ar na internet.
- Estágio: go-live
- Tipo: checkable

### Encryption at rest
- O que é: Criptografar dados guardados para um disco ou backup roubado não poder ser lido.
- Aplica-se quando: o app guarda dados altamente sensíveis.
- Estágio: with-users
- Tipo: checkable

### Secure cookies
- O que é: Configurações de cookie que mantêm o cookie de login longe de scripts e de outros sites.
- Aplica-se quando: um app web mantém usuários logados com cookies.
- Estágio: day-one-if
- Tipo: checkable
- Prova: test
- Concluído quando: O cookie de login é definido com HttpOnly, Secure e SameSite.

### PII minimization
- O que é: Coletar apenas os dados pessoais que uma funcionalidade realmente precisa.
- Aplica-se quando: o app coleta dados pessoais.
- Estágio: day-one-if
- Tipo: checkable
- Prova: review
- Concluído quando: Todo campo pessoal que o app coleta é usado por uma funcionalidade do plano. Nada é coletado só por precaução.

### Security headers
- O que é: Instruções extras que o servidor envia e ligam as proteções embutidas do navegador.
- Aplica-se quando: um app web vai ao ar.
- Estágio: go-live
- Tipo: checkable

### Trusted client IP
- O que é: Descobrir o endereço real do visitante corretamente quando o app fica atrás de um proxy.
- Aplica-se quando: o app fica atrás de um proxy e usa o endereço do visitante.
- Estágio: go-live
- Tipo: checkable
