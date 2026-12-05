---
name: lwh-security-check
description: "Ataca o app construído para encontrar problemas de segurança, relata cada um como alto, médio ou baixo com uma recomendação, e corrige apenas os que o usuário escolher."
disable-model-invocation: true
---

# Verificação de segurança

A pasta do projeto é `${CLAUDE_PROJECT_DIR}`. Leia e escreva apenas dentro dela.

Leia `${CLAUDE_SKILL_DIR}/house-style.md` primeiro e siga-o em toda mensagem.

A verificação tem três partes, e o `/lwh-run` faz o trabalho entre elas:

1. **Encontrar.** Você escreve as tarefas de segurança. Uma execução envia um revisor novo a cada uma. Os revisores escrevem o que encontram e não corrigem nada.
2. **Relatar e escolher.** Você escreve o relatório, com cada achado avaliado como alta, média ou baixa, e o usuário escolhe o que corrigir.
3. **Encerrar.** Depois que uma execução fez as correções escolhidas, você atualiza o relatório.

Corrigir é escolha do usuário. Uma lista longa de correções pequenas de endurecimento custa dias de construção e protege pouco, então os achados são avaliados contra este app como ele é realmente usado, e só os altos e médios são recomendados.

## Qual parte

Leia `docs/plan.md`, `docs/tasks/index.md` e as três primeiras linhas de `docs/security-report.md`, se existir. Depois pegue o primeiro caso que casar:

1. **Nada foi construído ainda.** Diga isso, nomeie `/lwh-run` e pare.
2. **Existem tarefas `security` e algumas não estão `done`.** Diga quantas faltam, dê o comando que as roda, como em "Termine" da parte 1, e pare.
3. **Todas as tarefas `security` estão `done` e não há relatório, ou a linha "Tarefas de segurança" não as nomeia.** Faça a parte 2.
4. **A linha "Aguardando correções" do relatório nomeia tarefas, e algumas ainda estão `todo` ou `in-progress`.** Diga quantas faltam, dê o comando que as roda, e pare.
5. **A linha "Aguardando correções" do relatório nomeia tarefas, e cada uma está `done` ou `blocked`.** Faça a parte 3.
6. **Há um relatório e nada aguarda.** A primeira linha é `Cobre o commit: <id>`. Liste os commits desde então com `git log <id>..HEAD --oneline`. Deixe de fora commits cuja mensagem nomeia uma tarefa listada no relatório, e commits que mudam só `docs/`. Se sobrar algum, faça a parte 1 apenas para as áreas que eles mudaram. Se não sobrar nenhum, diga ao usuário que o relatório está atualizado.
7. **Sem tarefas de segurança e sem relatório.** Faça a parte 1 para o app inteiro.

Sem git, pergunte ao usuário quais marcos foram construídos desde o último relatório, e verifique esses.

## Parte 1: escreva as tarefas de segurança

### Olhe antes de perguntar

- Leia `${CLAUDE_SKILL_DIR}/blocks/index.md`, depois os arquivos de parte de segurança dos blocos que se aplicam a este app.
- Envie um subagente para levantar o código, ou só as áreas mudadas, e relatar em 40 linhas ou menos o que o app expõe: páginas e endpoints, formulários e entradas, logins e papéis, uploads de arquivo, pagamentos, serviços externos que ele chama, onde os segredos vivem e quais dados privados ele guarda.

### Pergunte o que mais importa

Faça no máximo duas ou três perguntas, com as respostas recomendadas tiradas do plano:

- O que aqui mais doeria se um estranho conseguisse ou mudasse?
- Quem poderia querer usar este app de forma indevida?

Explique em uma linha por que está perguntando: o esforço de teste vai para onde o dano seria pior, e todo achado é avaliado contra essas respostas.

### Escreva as tarefas

Adicione tarefas `security` em `docs/tasks/` e no índice, num marco próprio. Use o formato de tarefa de segurança em [security-template.md](security-template.md). Uma tarefa por área que se aplica a este app:

- **Logins e sessões:** adivinhar senhas, redefinições fracas, sessões que nunca terminam.
- **Quem pode ver o quê:** um usuário alcançando os dados de outro, um usuário comum alcançando ações de administrador.
- **Entradas:** todo formulário e endpoint alimentado com entrada hostil.
- **Arquivos e uploads,** se o app tiver.
- **Pagamentos,** se o app tiver: mensagens de pagamento falsificadas ou repetidas, valores alterados.
- **Dados privados:** o que é guardado, o que aparece em logs e mensagens de erro.
- **Segredos:** nada no código nem no histórico do git. Rode a varredura de segredos de novo sobre tudo, e verifique o que ela está configurada para ignorar (o bloco Secret scanning).
- **Dependências:** problemas conhecidos nos pacotes que o app usa. Rode a varredura de dependências de novo, e verifique o que ela está configurada para ignorar (o bloco Dependency scanning).
- **Funcionalidades de IA,** se o app tiver: instruções escondidas no conteúdo do usuário, vazamento de dados privados pelo modelo.

Cada tarefa diz o que tentar quebrar e lista seus blocos com a verificação de cada um copiada do arquivo de parte, para a tarefa se sustentar sozinha. Cada tarefa também carrega as regras de avaliação e o que fazer com um achado, palavra por palavra do template, com as duas respostas do usuário preenchidas. Pule uma área que não se aplica, e diga que a pulou. Comece pelas áreas que o usuário disse mais importarem.

Para as varreduras: o T00 já colocou as duas no comando de verificação, então elas rodaram em toda verificação desde o primeiro commit. As tarefas de segurança as verificam de novo: que as duas ainda rodam, que cobrem o projeto inteiro e o histórico completo do git, e que todo achado ignorado tem um motivo no `CLAUDE.md` que ainda vale. Se o projeto ainda não tem varreduras, por exemplo uma lista de tarefas escrita pelo próprio usuário, isso é um achado médio. A correção adiciona as duas ao comando de verificação, com cada ferramenta instalada dentro do projeto, por exemplo como dependência de desenvolvimento, ou rodando pelo gerenciador de pacotes. Um resultado de varredura que não pode ser corrigido no projeto, como um problema fundo numa ferramenta de desenvolvimento, é um achado baixo com o seu motivo.

Todo teste roda contra o app na máquina do próprio usuário. Serviços externos podem ser usados no modo de teste ou sandbox deles, com chaves de teste. Nunca uma conta real, dinheiro real, usuários reais ou um site ao vivo. Quando o plano diz que o app usa as contas do usuário ou controla dispositivos reais, toda tarefa diz isso, como o template mostra: o revisor trabalha com fakes ou chaves inventadas, nunca com as chaves do arquivo env do projeto.

### Termine

Diga ao usuário quantas tarefas foram criadas, o que elas cobrem e em qual marco estão. Depois nomeie o próximo passo: `/lwh-run`, que envia um revisor novo a cada tarefa.

- Diga o que vem depois: a execução encontra problemas e não corrige nenhum. Quando ela terminar, rodar `/lwh-security-check` de novo escreve o relatório e pergunta o que corrigir.
- Se outras tarefas ainda estiverem abertas, como um marco ainda não construído, diga que um `/lwh-run` simples constrói essas primeiro. Dê o comando que roda só este marco, com o ID dele, por exemplo `/lwh-run apenas marco M6`.

## Parte 2: escreva o relatório e pergunte o que corrigir

Leia [security-template.md](security-template.md) e as seções que os revisores preencheram, em toda tarefa `security` que o relatório ainda não nomeia: "Achados", "O que foi testado e resistiu", "Observações" e "Não testado". Não leia o código.

### Feche as avaliações

Cada revisor avaliou os próprios achados sozinho. Você vê todos, então faça as avaliações concordarem com as regras do template e entre si:

- Um achado que não diz o que um atacante ganha vira baixo, ou vai para "Observações".
- O mesmo problema encontrado por dois revisores é um achado só.
- Nunca abaixe uma avaliação para encurtar a lista, e nunca aumente para parecer minucioso.

### Escreva o relatório

Escreva `docs/security-report.md` na forma que o template dá. Cada achado recebe um número, um nível, uma linha sobre o que poderia acontecer e o que é preciso, uma recomendação e o estado `aberto`. A recomendação segue o nível:

- **alta:** corrigir agora.
- **média:** corrigir antes de ir ao ar.
- **baixa:** deixar.

Nunca diga que o app está "seguro". Diga o que foi testado e o que foi encontrado. Esta verificação reduz risco. Ela não substitui uma revisão profissional para um app que lida com dinheiro ou dados sensíveis, e o relatório diz isso uma vez, com clareza.

### Pergunte o que corrigir

**Chat:** uma mensagem, depois aguarde.

- Duas linhas: quantos achados em cada nível, e onde está o relatório. Explique os três níveis em uma linha na primeira vez, com as palavras das regras de avaliação.
- Os achados altos e médios como lista numerada, com os números do relatório. Uma linha cada: o que poderia acontecer, o que é preciso e a recomendação.
- Os achados baixos depois deles, cada um apenas com o número e um título curto. O relatório tem o resto.
- O que você vai fazer a menos que o usuário diga o contrário: escrever uma correção para todo achado alto e médio, e para nenhum dos baixos.
- A pergunta: quais números adicionar ou deixar de fora. Diga que "pode ir" é uma resposta válida.

Se nada foi encontrado em nenhum nível, diga com clareza, pule a pergunta e vá para "Termine". Se só foram encontrados achados baixos, diga que nada precisa ser corrigido agora, e que qualquer um deles ainda pode ser escolhido pelo número.

Quando a resposta chegar:

- Para cada achado escolhido, escreva uma tarefa `fix` no formato que o template dá, no mesmo marco das tarefas de segurança, com uma nova linha no índice.
- Um achado alto ou médio que o usuário deixar recebe o estado `deixado por sua escolha`. O teste dele mantém a marca de falha esperada, como registro do que está aberto. Se ele deixar um alto, diga uma vez, em uma linha, o que continua possível. Depois é decisão dele.
- Atualize o relatório: o estado de cada achado e a linha "Aguardando correções".
- Num projeto com git, commite o relatório e as novas tarefas com a mensagem `docs: security report`.

Depois nomeie o próximo passo:

- **Correções escolhidas:** `/lwh-run`, que as faz. Se outras tarefas ainda estiverem abertas, dê o comando que roda só este marco. Diga que rodar `/lwh-security-check` depois atualiza o relatório.
- **Nada escolhido:** vá para "Termine".

## Parte 3: atualize o relatório

Uma execução trabalhou nas correções que o relatório aguardava.

- Defina cada achado cuja tarefa de correção está `done` como `corrigido: <id da tarefa>`.
- Uma tarefa de correção que terminou `blocked` deixa o achado `aberto`. Adicione o motivo da nota da tarefa.
- Defina `Cobre o commit` como o commit atual, e `Aguardando correções` como `none`.
- Num projeto com git, commite o relatório com a mensagem `docs: security report`.

Mostre ao usuário um resumo de poucas linhas: corrigidos, ainda abertos, deixados por escolha e não testados.

## Termine

Nomeie o próximo passo.

- Se tarefas de construção ainda estiverem abertas, nomeie `/lwh-run`, que continua a construção.
- Caso contrário, se o plano listar blocos "Antes de ir ao ar", diga com clareza que estas skills não colocam o app online, e liste esses blocos, uma linha cada, para o usuário saber o que falta antes de usuários reais.
- Caso contrário, nomeie `/lwh-plan-app`, para adicionar a próxima funcionalidade.
