# Segurança · identidade

<!-- Gerado por scripts/build-blocks.mjs a partir de scripts/blocks-meta.json. Edite aquele arquivo, não este. -->

### Authentication
- O que é: Verificar quem alguém é, geralmente com um login.
- Aplica-se quando: o app tem logins.
- Estágio: day-one-if
- Tipo: checkable
- Escopo: cross-cutting
- Prova: test
- Concluído quando: Páginas e ações para usuários logados recusam um visitante não logado, inclusive pedidos diretos que pulam a tela.

### Sessions vs JWT
- O que é: Duas formas de lembrar um usuário logado: um registro no servidor, ou um token assinado que o navegador guarda.
- Aplica-se quando: o termo aparece.
- Estágio: any
- Tipo: concept

### OAuth 2.1
- O que é: Deixar as pessoas entrar com uma conta que já têm, como Google, sem te dar a senha delas.
- Aplica-se quando: usuários entram com Google ou outro provedor.
- Estágio: day-one-if
- Tipo: checkable
- Prova: test
- Concluído quando: O login pelo provedor funciona de ponta a ponta, e o app nunca vê nem guarda a senha do provedor.

### Magic links
- O que é: Entrar clicando num link de uso único enviado por e-mail, sem senha.
- Aplica-se quando: usuários entram com um link por e-mail.
- Estágio: day-one-if
- Tipo: checkable
- Prova: test
- Concluído quando: Um link de login funciona uma vez e expira depois de pouco tempo. Um link usado ou expirado mostra uma mensagem clara.

### Multi-factor auth
- O que é: Pedir uma segunda prova, como um código do celular, além da senha.
- Aplica-se quando: contas protegem dinheiro ou dados sensíveis.
- Estágio: with-users
- Tipo: checkable

### API keys
- O que é: Códigos secretos que deixam outros programas usar a API do seu app.
- Aplica-se quando: o app dá chaves aos usuários ou a outros programas.
- Estágio: day-one-if
- Tipo: checkable
- Prova: test
- Concluído quando: Uma chave nova é mostrada uma vez e só o hash dela é guardado. Uma chave revogada para de funcionar na hora.

### Unified principal
- O que é: Uma forma de representar quem chamou, tenha vindo por login ou por chave de API, para toda verificação tratá-lo igual.
- Aplica-se quando: os chamadores chegam de mais de uma forma, como login e chave de API.
- Estágio: with-users
- Tipo: checkable

### CAPTCHA / Turnstile
- O que é: Uma verificação que separa pessoas de robôs em formulários públicos.
- Aplica-se quando: formulários públicos atraem robôs.
- Estágio: with-users
- Tipo: checkable

### Hashing
- O que é: Guardar uma impressão digital de mão única da senha, nunca a senha em si.
- Aplica-se quando: o app guarda senhas.
- Estágio: day-one-if
- Tipo: checkable
- Prova: test
- Concluído quando: Senhas são guardadas só como hashes com salt feitos por uma função de hash de senha. Nenhuma senha aparece no banco, nos logs ou em mensagens de erro.

### Brute force
- O que é: Impedir atacantes de adivinhar senhas tentando de novo e de novo.
- Aplica-se quando: usuários entram com senha.
- Estágio: day-one-if
- Tipo: checkable
- Prova: test
- Concluído quando: Senhas erradas repetidas para uma conta, ou de uma origem, são desaceleradas ou bloqueadas.
