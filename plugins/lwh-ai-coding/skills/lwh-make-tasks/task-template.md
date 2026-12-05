# Formatos e regras de tarefas

Mantenha todo cabeçalho, coluna, ID, tipo e status exatamente como escrito aqui, em português do Brasil (os valores de status e tipo continuam em inglês). O `/lwh-run` e as outras skills os leem.

## O índice: `docs/tasks/index.md`

Uma linha por tarefa. O status vive só aqui.

```markdown
| ID  | Título                         | Marco | Tipo   | Depende de | Status | Nota |
|-----|--------------------------------|-------|--------|------------|--------|------|
| T00 | Configurar o projeto           | M0    | build  | none       | todo   |      |
| T01 | Visitantes podem se cadastrar  | M1    | build  | T00        | todo   |      |
| T02 | Revisar o marco 1              | M1    | review | T01        | todo   |      |
```

- **Tipo:** `build`, `you`, `review`, `security` ou `fix`. Uma tarefa `fix` é criada para um achado, por uma tarefa de revisão ou pelo `/lwh-security-check`. O `/lwh-make-tasks` nunca escreve uma.
- **Status:** `todo`, `in-progress`, `done`, `blocked` ou `skipped`. `skipped` é apenas para uma tarefa `you` que o usuário escolheu não fazer ainda.
- **Nota:** um motivo curto para `blocked` ou `skipped`, ou do que a tarefa espera. Vazia nos outros casos.
- IDs nunca mudam depois de escritos. Novas tarefas pegam o próximo número livre.

Acima da tabela, liste os marcos com uma linha cada: o que o usuário pode experimentar quando o marco terminar.

## Uma tarefa: `docs/tasks/T07-reset-password.md`

```markdown
# T07: Usuários podem redefinir a senha

Marco: M2 · Tipo: build · Depende de: T05

## O que construir
O que funciona quando isto estiver pronto, do ponto de vista do usuário. Não uma lista de arquivos ou camadas.

## Blocos
Account recovery, Brute force

## Pronto quando
- [ ] Um usuário que pede redefinição recebe um e-mail com um link que funciona uma única vez
- [ ] Um link expirado ou reutilizado mostra uma mensagem clara
- [ ] (Brute force) Pedidos repetidos de redefinição para um endereço são desacelerados

## Como testar
- Testes de código: o que cobrir
- Teste do app: os passos a executar no app real (para um app web, num navegador em cada largura que o plano precisa)
- Manual no marco: o que só uma pessoa pode julgar

## Design
Só quando `docs/design.md` existe e a tarefa constrói uma tela. O arquivo do mockup, por exemplo `docs/design/screens/reset-password.html`, e os componentes compartilhados que esta tarefa constrói ou reutiliza. Para uma tela sem mockup próprio: o mockup que ela segue, e os componentes compartilhados a partir dos quais construí-la.

## Precisa de você
Nada, ou o ID da tarefa `you` de que depende.
```

Regras para escrever uma tarefa:

- Escreva "O que construir" como comportamento que o usuário notaria. Deixe de fora nomes de arquivos e código; eles ficam desatualizados assim que a construção começa.
- Toda caixa de "Pronto quando" precisa ser algo que um teste consegue provar. "Funciona bem" não é verificação. "Uma senha errada mostra um erro e não entra" é.
- Cubra o caminho de erro nas caixas, não só o caso em que tudo dá certo.
- Uma caixa que vem de um bloco começa com o nome do bloco entre parênteses.
- Só blocos com prova `test` viram caixas aqui. Blocos com prova `review` vão para a tarefa de revisão do marco, e blocos transversais para o `CLAUDE.md`.
- Uma tarefa com seção "Design" começa pelo mockup dela: o worker reutiliza a marcação e os estilos do mockup, com dados reais no lugar do conteúdo de exemplo. O mockup é um ponto de partida, não uma imagem para copiar exatamente. Onde o mockup e `docs/design.md` divergirem, `docs/design.md` vence.

## T00: configure o projeto

As caixas do T00 são as verificações "Concluído quando" de todo bloco com escopo `setup` que se aplica a este app, copiadas como estão, cada uma com o nome do bloco entre parênteses. Adicione caixas específicas da stack se o plano precisar.

Duas dessas caixas colocam as varreduras no comando de verificação desde o primeiro commit: Dependency scanning e Secret scanning. Diga isto em "Como testar":

- Cada ferramenta de varredura é instalada dentro do projeto, por exemplo como dependência de desenvolvimento, ou roda pelo gerenciador de pacotes. Se a única forma for uma instalação global, adicione uma tarefa `you` com o comando exato, e faça o T00 depender dela.
- A varredura de segredos nunca lê nem imprime o arquivo env real.
- Um achado que não pode ser corrigido no projeto, como um problema fundo numa ferramenta de desenvolvimento, é listado no `CLAUDE.md` com o motivo e ignorado pelo nome, para a verificação continuar passando. Nada mais é ignorado.

### T00 para um app existente

Quando o app já existe, o T00 só coloca uma rede de segurança. Ele não reestrutura código antigo.

- Mantenha as caixas `setup` para git, secrets, env vars, `CLAUDE.md` e as duas varreduras.
- O que as varreduras encontrarem no código antigo ou no histórico dele não bloqueia o T00. Cada achado vira uma tarefa própria, e uma chave encontrada no histórico vira uma tarefa `you` para substituir a chave. Até essas tarefas serem concluídas, os achados são listados no `CLAUDE.md` e ignorados pelo nome.
- Em vez da caixa completa de teste de navegador, use: "(Playwright) Um teste de fumaça inicia o app e carrega a página principal, e o comando de verificação o roda." Para um app sem telas, o teste de fumaça inicia o app e faz uma requisição real.
- O comando de verificação envolve os testes que o projeto já tem, mais esse teste de fumaça.
- As regras de "Organização do código" valem só para código novo.
- Proponha qualquer limpeza do código antigo como tarefas separadas que o usuário escolhe. Nenhuma tarefa de funcionalidade depende delas.

## `CLAUDE.md`: Regras de toda mudança

```markdown
## Regras de toda mudança
- (Authorization) Toda ação verifica no servidor que este usuário pode fazê-la. Esconder um botão não conta como verificação.
- (Input validation) Toda entrada é verificada no servidor quanto a tipo, tamanho e valores permitidos. Entrada inválida recebe um erro claro e nunca é salva.
- ...
```

Uma linha por bloco transversal que se aplica a este app, copiada do "Concluído quando" dele. Mantenha a seção curta; ela é lida no início de todo worker.

Quando `docs/design.md` existir, adicione esta linha, e um link para `docs/design.md` ao lado do link para o plano:

```markdown
- (Design) Toda tela usa as cores, tipografia, espaçamento e componentes compartilhados descritos em docs/design.md. Nenhum valor avulso. Uma peça que uma segunda tela precisa vira componente compartilhado.
```

## Uma tarefa `you`

```markdown
# T03: Crie uma conta de teste de pagamentos

Marco: M2 · Tipo: you

## O que você precisa fazer
Passos numerados que um iniciante consegue seguir, uma ação por passo.

## O que devolver
Exatamente o que é necessário e onde vai, por exemplo qual chave em qual linha do arquivo env. Nunca cole um segredo num arquivo de tarefa ou numa mensagem de chat.
```

Para um serviço pago, adicione um passo: "Defina um limite de gastos no valor que você escolheu, no dashboard do provedor."

## Uma tarefa `review`

```markdown
# T12: Revise o marco 2

Marco: M2 · Tipo: review · Depende de: T08, T09, T10, T11

## O que revisar
A área, o que tentar quebrar, e as seções do plano que ela precisa respeitar.

## Blocos a verificar
- [ ] (<Nome do bloco>) <a verificação dele, copiada do arquivo de parte>
- ...
- [ ] Toda regra de "Regras de toda mudança" do CLAUDE.md vale para o trabalho deste marco
- [ ] (Screens) Cada tela que este marco construiu foi aberta num navegador real em cada largura que o plano precisa: celular, desktop ou as duas. Nada estoura, se sobrepõe ou é cortado, o texto é legível, está claro o que fazer em seguida, e os estados vazio, carregando e erro aparecem.
```

Deixe de fora a caixa "Screens" para um app sem telas. Ela é sobre as telas que foram realmente construídas: o revisor as olha como uma pessoa olharia, e não as compara com os mockups.

O revisor escreve cada achado como um teste que falha e uma nova tarefa. Ele não corrige nada sozinho. Um achado que só uma pessoa consegue ver, como duas coisas desalinhadas, vira uma tarefa com uma descrição clara e o caminho de uma captura de tela no lugar de um teste que falha.
