# Configure o projeto bem

<!-- Gerado por scripts/build-blocks.mjs a partir de scripts/blocks-meta.json. Edite aquele arquivo, não este. -->

### Git
- O que é: Mantém um histórico de toda mudança, para qualquer erro poder ser desfeito.
- Aplica-se quando: todo app.
- Estágio: day-one
- Tipo: checkable
- Escopo: setup
- Prova: test
- Concluído quando: O projeto é um repositório git, com o primeiro commit na branch de trabalho, não na branch principal.

### Branches
- O que é: Uma linha de trabalho separada, para mudanças serem testadas sem tocar na versão principal.
- Aplica-se quando: todo app.
- Estágio: day-one
- Tipo: checkable
- Escopo: setup
- Prova: test
- Concluído quando: O trabalho de construção acontece numa branch, não diretamente na branch principal.

### venv
- O que é: Dá a um projeto Python o próprio conjunto de pacotes, separado de todo outro projeto.
- Aplica-se quando: o projeto usa Python.
- Estágio: day-one-if
- Tipo: checkable
- Escopo: setup
- Prova: test
- Concluído quando: Os pacotes são instalados num ambiente que pertence só a este projeto, e uma instalação limpa a partir do arquivo de requisitos funciona.

### Env vars
- O que é: Configurações que mudam por máquina, como chaves e endereços, ficam fora do código.
- Aplica-se quando: todo app.
- Estágio: day-one
- Tipo: checkable
- Escopo: setup
- Prova: test
- Concluído quando: Configurações que diferem por máquina vêm do ambiente, e o app inicia a partir do arquivo env de exemplo depois que os valores são preenchidos.

### Secrets
- O que é: Chaves e senhas ficam fora do código, do git e dos logs.
- Aplica-se quando: todo app.
- Estágio: day-one
- Tipo: checkable
- Escopo: setup
- Prova: test
- Concluído quando: O arquivo env real é ignorado pelo git, o app lê toda chave e senha do ambiente, e o arquivo env de exemplo não contém valores reais.
