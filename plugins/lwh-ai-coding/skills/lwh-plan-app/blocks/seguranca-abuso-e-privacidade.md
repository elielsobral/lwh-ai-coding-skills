# Segurança · abuso e privacidade

<!-- Gerado por scripts/build-blocks.mjs a partir de scripts/blocks-meta.json. Edite aquele arquivo, não este. -->

### Signed device ID
- O que é: Uma forma à prova de adulteração de reconhecer um visitante recorrente que não tem conta.
- Aplica-se quando: o app precisa reconhecer visitantes que não têm conta.
- Estágio: with-users
- Tipo: checkable

### Honeypot
- O que é: Uma armadilha escondida, como um campo que só robôs preenchem, que pega abuso automatizado.
- Aplica-se quando: o app está ao vivo e sendo sondado.
- Estágio: with-users
- Tipo: checkable

### Audit trail
- O que é: Um registro de quem mudou o quê e quando, para as ações que importam.
- Aplica-se quando: a equipe muda dados de outras pessoas, ou dinheiro se move.
- Estágio: with-users
- Tipo: checkable

### Dependency scanning
- O que é: Verificar os pacotes que o app usa contra listas de problemas de segurança conhecidos.
- Aplica-se quando: todo app.
- Estágio: day-one
- Tipo: checkable
- Escopo: setup
- Prova: test
- Concluído quando: O comando de verificação varre os pacotes do projeto em busca de problemas de segurança conhecidos, e falha quando encontra um sério.

### Secret scanning
- O que é: Procurar no código e no histórico por chaves ou senhas commitadas por engano.
- Aplica-se quando: todo app.
- Estágio: day-one
- Tipo: checkable
- Escopo: setup
- Prova: test
- Concluído quando: O comando de verificação varre os arquivos rastreados e o histórico do git em busca de chaves e senhas, e falha quando encontra uma.

### Data retention
- O que é: Decidir por quanto tempo dados pessoais são guardados, e apagá-los quando o prazo acaba.
- Aplica-se quando: o app guarda dados pessoais ao longo do tempo.
- Estágio: with-users
- Tipo: checkable

### Consent management
- O que é: Pedir permissão aos visitantes antes de rastreá-los, onde a lei exige.
- Aplica-se quando: o app rastreia visitantes onde o consentimento é exigido.
- Estágio: go-live
- Tipo: checkable
