# Segurança · vulnerabilidades web

<!-- Gerado por scripts/build-blocks.mjs a partir de scripts/blocks-meta.json. Edite aquele arquivo, não este. -->

### Input validation
- O que é: Verificar cada dado que entra, no servidor, antes de usá-lo.
- Aplica-se quando: o app aceita entrada de usuários ou de outros sistemas.
- Estágio: day-one-if
- Tipo: checkable
- Escopo: cross-cutting
- Prova: test
- Concluído quando: Toda entrada é verificada no servidor quanto a tipo, tamanho e valores permitidos. Entrada inválida recebe um erro claro e nunca é salva.

### XSS
- O que é: Cross-site scripting: impedir que um texto digitado por um usuário rode como código no navegador de outra pessoa.
- Aplica-se quando: um app web mostra texto que usuários digitaram.
- Estágio: day-one-if
- Tipo: checkable
- Escopo: cross-cutting
- Prova: test
- Concluído quando: Um texto com uma tag de script, salvo por um usuário, aparece como texto simples para outro e não roda.

### CSRF
- O que é: Cross-site request forgery: impedir que outro site aja pelo navegador de um usuário logado.
- Aplica-se quando: um app web mantém usuários logados com cookies.
- Estágio: day-one-if
- Tipo: checkable
- Escopo: cross-cutting
- Prova: test
- Concluído quando: Um pedido que muda algo, enviado de outro site sem o token do app, é recusado.

### CORS
- O que é: Cross-origin resource sharing: decidir quais outros sites podem chamar sua API a partir de um navegador.
- Aplica-se quando: um frontend no navegador chama uma API em outro endereço.
- Estágio: day-one-if
- Tipo: checkable
- Prova: test
- Concluído quando: A API permite só os endereços do próprio frontend do app, e nunca todos os sites junto com logins.

### SSRF
- O que é: Server-side request forgery: impedir que usuários façam seu servidor buscar endereços internos.
- Aplica-se quando: o servidor busca endereços fornecidos por usuários.
- Estágio: day-one-if
- Tipo: checkable
- Prova: test
- Concluído quando: Um endereço fornecido pelo usuário que aponta para esta máquina, uma rede privada ou um endereço de metadados de nuvem é recusado.

### SQL injection
- O que é: Impedir que entrada do usuário seja executada como parte de uma consulta ao banco.
- Aplica-se quando: o app usa um banco SQL.
- Estágio: day-one-if
- Tipo: checkable
- Escopo: cross-cutting
- Prova: test
- Concluído quando: Toda consulta passa a entrada do usuário como parâmetro. Entrada com aspas e palavras SQL é tratada como texto simples.

### Content Security Policy
- O que é: Uma regra que o servidor envia dizendo ao navegador quais scripts e fontes uma página pode carregar.
- Aplica-se quando: um app web vai ao ar.
- Estágio: go-live
- Tipo: checkable

### Safe user HTML
- O que é: Limpar texto formatado dos usuários para sobrarem só tags inofensivas.
- Aplica-se quando: usuários podem publicar texto formatado ou HTML.
- Estágio: day-one-if
- Tipo: checkable
- Prova: test
- Concluído quando: O HTML do usuário é limpo para uma lista de tags permitidas antes de ser mostrado. Scripts e manipuladores de evento são removidos.

### Path & upload safety
- O que é: Garantir que arquivos enviados e nomes de arquivo fornecidos por usuários não alcancem lugares que não deveriam.
- Aplica-se quando: usuários enviam arquivos, ou um caminho de arquivo vem da entrada do usuário.
- Estágio: day-one-if
- Tipo: checkable
- Prova: test
- Concluído quando: Uploads são limitados por tipo e tamanho e guardados com um nome gerado, longe dos arquivos-fonte do app (numa pasta de upload dentro do projeto, ou num serviço de armazenamento). Um nome de arquivo com ../ não consegue escapar da pasta de upload.

### Open redirect
- O que é: Impedir links que jogam os usuários pelo seu site até um site estranho.
- Aplica-se quando: o app redireciona para um endereço tirado de um link, como depois do login.
- Estágio: day-one-if
- Tipo: checkable
- Prova: test
- Concluído quando: Um destino de redirecionamento fora dos endereços do próprio app é ignorado.
