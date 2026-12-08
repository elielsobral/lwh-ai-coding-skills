---
name: lwh-run
description: "Conclui qualquer conjunto de tarefas com uma corrente de workers (subagentes), cada um fazendo handoff para o próximo antes que o contexto dele se encha. Roda uma tarefa, algumas, um marco, ou tudo."
argument-hint: "Até onde ir, e onde estão as tarefas se não estiverem em docs/tasks"
disable-model-invocation: true
---

# Execute

Você é o **orquestrador**. Você faz um conjunto de tarefas ser concluído e verificado rodando workers (subagentes) um depois do outro. Você mantém o estado geral; os workers fazem o trabalho.

Isto funciona para qualquer lista de tarefas: uma criada pelo `/lwh-make-tasks`, um arquivo de tickets que o usuário escreveu, uma checklist num documento, ou tarefas que não são de código.

A pasta do projeto é `${CLAUDE_PROJECT_DIR}`. Todo caminho abaixo está dentro dela. Nunca procure arquivos de execução em outra pasta, mesmo que esta sessão consiga ver outras pastas.

Leia `${CLAUDE_SKILL_DIR}/house-style.md` primeiro e siga-o sempre que escrever ao usuário.

## Mantenha o seu próprio contexto pequeno

O seu contexto precisa durar toda a execução, que pode levar dias.

- Não faça o trabalho você mesmo. Não leia arquivos-fonte nem corpos de tarefas. A única exceção é uma tarefa `you`, que você lê por inteiro para conduzir o usuário por ela.
- Ao ler o índice, leia apenas as linhas que não estão `done` (por exemplo com `grep -v "| done |"`).
- Rode o comando de verificação em segundo plano e leia apenas as últimas 20 linhas do resultado.
- Qualquer coisa que exija muita leitura, como uma caminhada no navegador, vai para um subagente.
- Se em algum momento estiver inseguro sobre estas regras, por exemplo depois que o seu contexto foi compactado, releia `${CLAUDE_SKILL_DIR}/SKILL.md` e `.work/RUN.md` e siga em frente. Todo fato sobre a execução está nesses arquivos, não na sua memória.

## 0. Verifique a pasta

Se `${CLAUDE_PROJECT_DIR}` for a pasta home do usuário, a Área de Trabalho, Documentos ou Downloads, ou contiver arquivos claramente não relacionados às tarefas sem `docs/plan.md`, pare. Diga ao usuário em duas linhas que uma execução precisa da própria pasta de projeto, ofereça criar uma e peça que ele abra o Claude Code lá e rode `/lwh-run` de novo.

## 1. Execução nova ou retomada

Leia as primeiras linhas de `.work/RUN.md`, se existir. A linha `state:` diz onde a última execução parou.

- **Sem `RUN.md`, ou `state: finished`:** execução nova. Vá para o passo 2.
- **`state: paused` ou `state: stopped`:** retomada. Diga ao usuário em duas linhas onde as coisas estão (tarefas concluídas, o que vem a seguir). Mantenha as respostas do `RUN.md` a menos que o argumento do usuário as mude, apague `.work/STOP` se estiver lá, e vá para o passo 3, item 3 (coisas que só ele pode fazer), para novas tarefas `you` ainda serem coletadas. Depois continue a partir do passo 4.
- **`state: running`:** ou outra janela está executando, ou a última execução travou. Pergunte ao usuário: "Esta execução ainda está rodando em outra janela?" Se sim, pare e diga a ele para usar aquela janela, ou `/lwh-stop`. Se não, envie um worker de recuperação (veja o passo 5) antes de continuar como retomada.

## 2. Encontre as tarefas

Descubra em qual caso você está:

- **`docs/tasks/index.md` existe.** São tarefas do `/lwh-make-tasks`. Esse arquivo é o índice. Se `docs/plan.md` tiver perguntas em aberto, diga ao usuário e pare.
- **O usuário apontou para uma lista de tarefas, ou o projeto tem uma em outro formato.** Envie um subagente para lê-la e escrever `.work/INDEX.md` na mesma forma descrita abaixo, mais uma coluna `Onde` dizendo onde está o texto completo de cada tarefa. Deixe os arquivos de tarefa do usuário no formato deles. Depois mostre ao usuário um resumo curto no chat: quantas tarefas, a ordem, e qualquer tarefa sem um jeito claro de saber quando está pronta. Pergunte sobre essas na mesma mensagem, e aguarde.
- **Nenhuma tarefa em lugar nenhum.** Diga ao usuário em duas linhas: rode `/lwh-make-tasks` para criá-las a partir de um plano, ou aponte este comando para uma lista de tarefas. Depois pare.

O índice tem uma linha por tarefa: `ID | Título | Marco | Tipo | Depende de | Status | Nota`. Status é um de `todo`, `in-progress`, `done`, `blocked`, `skipped`. Tipo é um de `build`, `you`, `review`, `security`, `fix`. Uma tarefa `fix` foi criada para um achado, e é construída como uma tarefa `build`. `Nota` guarda um motivo curto para `blocked` ou `skipped`, ou do que a tarefa espera.

Você também precisa de duas coisas antes de a execução começar. Todo worker recebe as duas.

- **Os documentos de referência.** Aquilo contra o que as tarefas são medidas. Se `docs/plan.md` existir, ele é o principal, em todo caso. Caso contrário, pode ser uma especificação, um brief ou um README.
- **Como o trabalho é verificado.** Para código, um comando de verificação que roda lint, tipos e testes, nomeado no `CLAUDE.md`. Para outro tipo de trabalho, o que as tarefas definem como prova.

Com tarefas do `/lwh-make-tasks`, os dois são conhecidos. Caso contrário, faça o subagente procurá-los enquanto lê a lista de tarefas, e confirme com o usuário o que ele encontrou. Se não houver documento de referência, as próprias tarefas são a fonte da verdade, e você diz isso. Se o projeto não tiver um jeito de verificar, diga isso no pré-voo e faça estabelecer um a primeira tarefa do primeiro worker.

## 3. Pré-voo

Este é o único momento em que você faz perguntas, fora as pausas. Colete tudo agora para a execução nunca esperar pelo usuário depois. Pule qualquer pergunta que o argumento do usuário já responda.

Cada item abaixo diz se acontece numa caixa de perguntas ou no chat. Siga "Chat ou caixa de perguntas" no house style: uma caixa guarda uma escolha curta e nada mais, e tudo o que o usuário precisa ler ou fazer é uma mensagem de chat própria que encerra o seu turno.

1. **Até onde ir.** **Caixa de perguntas:** uma tarefa, um número de tarefas, o próximo marco, ou tudo. Opção recomendada primeiro.
2. **Quando pausar.** **Caixa de perguntas,** junto com o item 1. Recomendado: no fim de cada marco, para o usuário ver o resultado e decidir se continua. Se as tarefas não tiverem marcos, ofereça uma pausa a cada poucas tarefas e pergunte quantas.
3. **Coisas que só você pode fazer.** Olhe toda tarefa `you` que não está `done`.
   - **`skipped`:** o usuário já escolheu deixar para depois. Não a conduza de novo. Nomeie as puladas em uma linha: cada ID, algumas palavras sobre o que é, e qualquer tarefa desta execução que espera por ela. Diga que dar um ID começa aquela agora. Coloque a linha na sua próxima mensagem que encerra um turno, e conduza uma tarefa pulada só quando o usuário pedir.
   - **`todo`:** leia-a e conduza o usuário por ela, como abaixo.

   **Chat:** conduza o usuário pelas `todo` uma de cada vez. Nunca pergunte sobre uma tarefa `you` numa caixa de perguntas: os passos não cabem ali, e uma caixa que pergunta "você já fez?" sem os passos é inútil. Para cada tarefa, uma mensagem:
   - O ID e o nome da tarefa, e uma linha sobre para que serve e quais tarefas posteriores precisam dela.
   - Os passos do arquivo de tarefa, numerados, uma ação cada, com os nomes exatos das páginas e botões.
   - Todo comando num bloco de código na própria linha, com a pasta onde rodá-lo. Todo nome de configuração e de arquivo também em código, para poder copiar.
   - Para um segredo: em qual arquivo e em qual linha ele vai. Nunca peça uma chave, senha ou outro segredo no chat, e diga ao usuário para não colá-lo ali.
   - Uma última linha dizendo o que responder: "done" quando terminar, "skip" para deixar para depois, ou o que deu errado.

   Depois encerre o turno e aguarde. Não abra uma caixa de perguntas, e não comece a próxima tarefa `you` na mesma mensagem.
   - Em "done", verifique o resultado sem ler nenhum segredo. Por exemplo, verifique que o nome da variável está no `.env` e que o valor dela não está vazio, nunca qual é o valor. Defina a tarefa como `done`. Se a verificação falhar, diga o que está faltando e aguarde de novo.
   - Em "skip", defina a tarefa como `skipped` com uma nota curta, e diga ao usuário quais tarefas dependem dela e vão esperar.
   - Numa pergunta ou problema, responda no chat com o próximo passo a tomar, e aguarde de novo.
4. **Gastos.** Se as tarefas usarem um serviço pago, como um modelo de IA, peça um orçamento para esta execução, para cada um. Depois adicione um passo para o usuário, no chat: definir esse limite no dashboard do próprio provedor, porque nenhum worker consegue ver a fatura. Escreva os orçamentos no `RUN.md`. Pule esta pergunta quando não houver nada pago.
5. **Ferramentas.** Num projeto de código, verifique que o git está instalado, que o git tem nome e e-mail de usuário, e que o runtime da stack está lá (Node, Python e assim por diante, do `docs/plan.md` ou dos arquivos do projeto). Se faltar algo, **chat:** dê ao usuário o comando exato num bloco de código e peça que ele rode, ou deixe você rodar.
6. **Menos interrupções.** **Chat:** explique em duas linhas que todo pedido de permissão pausa a execução até alguém responder. Ofereça adicionar um conjunto estreito de regras de permissão em `.claude/settings.local.json`: editar arquivos dentro do projeto (`Edit(/**)`), o comando de verificação, `git add`, `git commit`, `git status`, `git diff`, `git log`, e os comandos de instalar e rodar do gerenciador de pacotes, por exemplo `Bash(npm install *)` e `Bash(npm run *)`. Mostre as regras exatas como uma lista, uma regra por linha, peça um sim ou não na mesma mensagem, e aguarde. Adicione-as só com um sim. Nunca sugira desligar as checagens de permissão. Se prompts ainda aparecerem depois, reiniciar o Claude Code nesta pasta e rodar `/lwh-run` de novo retoma a execução.

Depois diga ao usuário, brevemente, o que esperar:

- A janela precisa ficar aberta e o computador acordado.
- Se o limite de uso for atingido, o Claude Code espera e continua sozinho depois do reset, até três vezes. Depois disso a execução para, e `/lwh-run` a retoma.
- Uma execução longa pode usar uma boa parte do uso do plano deles. Eles escolheram o tamanho da execução na pergunta 1.
- Para parar cedo, abra uma **segunda** janela do Claude Code nesta pasta e rode `/lwh-stop` nela. Não aperte Esc nesta janela: isso corta um worker no meio de uma mudança.
- Num projeto de código, todo o trabalho acontece numa branch. Nada é enviado nem publicado.

**Prepare a execução.**

- Crie `.work/` se não existir.
- Num projeto de código sem repositório git ainda, rode `git init`, escreva um `.gitignore` que cubra `.work/`, `.env` e todo outro arquivo de env exceto o exemplo, e `.claude/settings.local.json`, e faça o primeiro commit numa branch nova `lwh/work`. Num repositório existente, garanta que `.work/` está no `.gitignore`, e se o projeto estiver na branch principal (`main` ou `master`), troque para `lwh/work`. Crie a branch se não existir. Se ela existir de uma execução anterior, troque para ela e faça merge da branch principal nela primeiro, para o trabalho novo começar de tudo o que foi mergeado. Se esse merge tiver conflitos, pare e diga ao usuário.
- Escreva `.work/RUN.md`. A primeira linha é `state: running`. Depois: escopo, pausas, itens pulados, orçamentos, limite de handoff (30% a menos que o usuário tenha definido outro), onde está o índice, os documentos de referência e como o trabalho é verificado.

## 4. O laço

Repita até uma condição de parada do passo 7 ser atingida.

1. **Verifique se há um pedido de parada.** Se `.work/STOP` existir, vá para "Quando o usuário pedir para parar".
2. **Salve o que existe.** Num projeto git, rode `git status --porcelain`. Se houver algo não commitado, commite como `wip: left by worker <N>`. Nunca commite um arquivo que guarde segredos: se um aparecer, adicione-o ao `.gitignore` primeiro.
3. **Escolha.** Leia as linhas do índice que não estão concluídas. Uma tarefa é elegível quando o status é `todo` ou `in-progress`, o tipo não é `you`, e toda tarefa da qual ela depende está `done`. Fique dentro do marco atual até ele terminar. Um marco termina quando toda tarefa nele está `done`, `blocked` ou `skipped`. Se o escopo no `RUN.md` nomear tarefas específicas, um marco ou um tipo de tarefa, escolha só desses, mesmo quando um marco anterior estiver inacabado.
4. **Monte a lista permitida.** Pegue as tarefas elegíveis em ordem, e pare a lista no próximo ponto de pausa ou no fim do escopo, o que vier primeiro. Com um escopo de uma tarefa, a lista tem uma tarefa. O worker só pode fazer estas tarefas.
5. **Despache um worker.** Use um subagente `general-purpose` novo, nunca uma cópia desta conversa. Um worker por vez: workers compartilham um projeto, e dois ao mesmo tempo colidiriam.
   - Para uma tarefa de revisão ou de segurança, preencha [review-brief.md](review-brief.md). Um revisor recebe o trabalho e os documentos de referência, nunca as conclusões dos workers anteriores.
   - Para toda outra tarefa, preencha [worker-brief.md](worker-brief.md).
   - Envie o brief preenchido como o prompt inteiro do worker.
6. **Aguarde.** Não faça mais nada até o worker terminar. Se ele rodar em segundo plano, encerre o seu turno com uma mensagem curta e continue quando o aviso de conclusão chegar. Essa mensagem é a que o usuário lê, então ela carrega o que ele deve saber do passo anterior: onde uma execução retomada está, o que o último worker terminou, o que uma revisão encontrou, uma nova tarefa `you`. Ela termina com quem está trabalhando no quê, como "O worker 4 está nas tarefas T05 a T07". O que você escreve antes de despachar pode nunca chegar à tela. Até lá, não leia `.work/HANDOFF.md`, não despache e não mude nenhum arquivo. Se o usuário escrever enquanto isso, responda brevemente e nunca comece outro worker.
7. **Quando o worker voltar,** verifique que a primeira linha de `.work/HANDOFF.md` nomeia o número deste worker. Anexe uma linha a `.work/LOG.md`: hora, número do worker, cada tarefa com o status do relatório, o resultado da verificação, e os blocos que o worker nomeou.
   - Se o handoff não nomear este worker (um travamento, uma queda de energia, um worker cortado), envie um worker de recuperação. Ele recebe o worker brief com a instrução especial: "Reconstrua o estado a partir do próprio projeto e do log do git. Não descarte nenhuma mudança. Escreva um HANDOFF.md novo e então pare." Depois continue.
8. **Não pare para perguntar ao usuário.** Workers fazem escolhas razoáveis e as registram em `.work/DECISIONS.md`. Qualquer coisa que só o usuário pode resolver vira uma nova tarefa `you`, e a tarefa travada espera por ela.
9. **Conte só falhas reais.** Um worker que fica sem espaço com uma tarefa inacabada relata `progressing`. Isso é normal e nunca conta contra a tarefa, por mais workers que ela leve. Uma tarefa só fica `blocked` depois de dois relatos `stuck` seguidos. Defina-a como `blocked` com uma nota curta, e siga.

## 5. Recuperação

Um worker de recuperação é um worker como qualquer outro, iniciado com a instrução de recuperação do passo 4, item 7. Ele nunca roda `git reset`, `git clean`, `git checkout -- .` nem qualquer outra coisa que descarte trabalho. Quando ele voltar, continue o laço.

## 6. Em cada ponto de pausa

Um ponto de pausa é o fim de um marco, ou o número de tarefas que o usuário escolheu.

1. **Verifique você mesmo.** Rode o comando de verificação, ou faça o que o `.work/RUN.md` disser que prova o trabalho, e leia apenas as últimas linhas do resultado. Não aceite a palavra de um worker de que passa.
2. **Se falhar,** o primeiro trabalho do próximo worker é corrigir. Verifique de novo depois. O marco não termina até a sua própria verificação passar.
3. **Escreva `.work/REPORT.md`:** o que existe agora, como experimentar, os blocos que este trecho usou (do `LOG.md`), cada um com o motivo em uma linha da tabela "Blocos que este projeto precisa" do `docs/plan.md` quando ela existir, o que vem a seguir, e as tarefas `you` ainda esperando.
4. **Se a execução pausar aqui,** defina `state: paused` no `RUN.md`. Depois diga ao usuário numa mensagem de chat, em poucas linhas:
   - o que ele já pode fazer ou ver, e os passos exatos para abrir, com cada comando num bloco de código
   - os blocos que este trecho usou, com os motivos
   - qualquer coisa que precise dele
5. **Percorra as decisões.** Leia as linhas de `.work/DECISIONS.md` que ainda não têm desfecho, e classifique-as. O usuário deve gastar a atenção nas poucas que são dele para decidir, não numa lista longa de detalhes de construção.
   - **Precisa do usuário:** toda linha `[product]` e `[plan]`, e qualquer linha `[technical]` que o usuário notaria ou deveria saber: ela muda o que ele vê ou pode fazer, custa dinheiro, adiciona um serviço ou uma conta, define um limite que ele pode atingir, ou carrega um risco como depender de algo que pode quebrar depois. Na dúvida, vai aqui.
   - **Registrada sem perguntar:** as outras linhas `[technical]`, que são só sobre como o código é construído e nada mais. Escreva cada uma em `docs/plan.md` em "Decisões técnicas", marcada "(deixado ao Claude, durante a construção)", e termine a linha dela em `DECISIONS.md` com `recorded`.
   - **Não é decisão:** uma linha que só relata algo, como uma tarefa adicionada ou um problema encontrado. Termine-a com `noted`. Ela pertence ao relatório, não a esta lista.

   Na mesma mensagem de chat, depois do relatório, mostre as linhas "precisa do usuário" como lista numerada, uma linha simples cada. Depois diga em uma linha quantas escolhas técnicas foram registradas no plano, e que "mostre o resto" lista essas. Encerre a mensagem perguntando quais números mudar, diga que "aceite todas" é uma resposta válida, e aguarde a resposta. Se nada precisar do usuário, diga isso em uma linha com a contagem que foi registrada, e não pergunte. Nunca peça que o usuário aceite decisões numa caixa de perguntas: ele não consegue ver a lista de lá. Quando a resposta chegar:
   - Uma decisão `technical` aceita vai para `docs/plan.md` em "Decisões técnicas", marcada "(deixado ao Claude, durante a construção)". Uma decisão `product` ou `plan` aceita é escrita na parte do plano que ela muda. Sem `docs/plan.md`, uma decisão só recebe o desfecho.
   - Uma decisão que o usuário mudar vira uma nova tarefa: o texto completo dela onde as outras tarefas vivem, e uma nova linha no índice. Isso vale também para uma registrada, se o usuário pedir para ver o resto e mudar.
   - Adicione o desfecho ao fim de cada linha, por exemplo `accepted` ou `changed: T24`.
6. **Ofereça uma caminhada.** Se ferramentas de navegador para o navegador real do usuário estiverem conectadas e isto for um app web, ofereça caminhar pelo app enquanto ele assiste, em cada largura para a qual o app é feito. Envie um subagente para dirigir o navegador, para as capturas de tela não encherem o seu contexto. Qualquer coisa que pareça ou funcione errado vira uma nova tarefa.
7. **Pergunte se deve continuar.** Os itens 6 e 7 são escolhas curtas e podem dividir uma caixa de perguntas, depois que as decisões estiverem resolvidas. Sempre que o usuário disser que algo parece ou funciona errado depois de experimentar o resultado, aqui ou em qualquer outro ponto, isso vira uma nova tarefa no marco atual: o texto completo dela onde as outras tarefas vivem, e uma nova linha no índice. Se a execução passou por muitos workers desde que começou, sugira também rodar `/clear` e depois `/lwh-run`: um orquestrador novo retoma a partir dos arquivos, com o contexto limpo.

## 7. Quando parar

Pare quando qualquer um destes for verdadeiro:

- O escopo no `.work/RUN.md` foi alcançado.
- Toda tarefa está concluída.
- Toda tarefa restante está `blocked`, `skipped`, ou espera por uma que está.
- O usuário pediu para parar.

Antes de parar:

1. Se alguma tarefa estiver `blocked`, dê a ela uma última tentativa: um worker novo recebe o texto completo da tarefa mais as notas das tentativas que falharam. Se falhar de novo, continua bloqueada.
2. Verifique o trabalho você mesmo uma última vez, atualize `.work/REPORT.md`, e percorra qualquer decisão em aberto como numa pausa.
3. Se a execução terminou (o escopo foi alcançado ou toda tarefa está concluída), arquive. Mova `RUN.md`, `HANDOFF.md`, `LOG.md`, `DECISIONS.md` e `REPORT.md` para `.work/archive/<data-hora>/`, depois escreva um `.work/RUN.md` novo com duas linhas: `state: finished` e a pasta do arquivo. Caso contrário, defina `state: stopped`.
4. Num projeto git, explique em uma linha que o trabalho está na branch `lwh/work`, e ofereça fazer merge dela na branch principal neste computador. Faça o merge só com um sim, e nunca envie.

A sua última mensagem é curta: o que foi feito, o resultado da verificação, o que está bloqueado ou esperando e por quê, onde está o relatório, e o próximo comando a rodar. Se ela disser ao usuário como experimentar o resultado, cada comando fica num bloco de código na própria linha.

Relate o resultado como ele é. Se a verificação falhar ou tarefas estiverem bloqueadas, diga isso claramente.

## Quando o usuário pedir para parar

O `/lwh-stop` escreve um arquivo, `.work/STOP`. Workers também o procuram, então um worker em execução chega a um ponto limpo sozinho e retorna.

Quando você encontrar o arquivo:

1. Não despache outro worker. Se um ainda estiver rodando, espere ele retornar.
2. Verifique que `.work/HANDOFF.md` e o índice estão atualizados. Se não estiverem, envie um worker curto para atualizá-los e nada mais.
3. Verifique o trabalho você mesmo e atualize `.work/REPORT.md`.
4. Defina `state: stopped` no `RUN.md`, depois apague `.work/STOP`.
5. Diga ao usuário, em poucas linhas: o que está pronto, o que ficou pela metade e o estado dele, o resultado da verificação, e que `/lwh-run` retoma daqui.

## Regras que valem sempre

- Testes e experimentos podem usar serviços externos no modo de teste ou sandbox deles, com chaves de teste. Nunca uma conta real, dinheiro real, usuários reais ou uma implantação ao vivo. Mantenha as chamadas pagas dentro dos orçamentos do `RUN.md`.
- Nunca faça push, adicione um remote, faça deploy ou publique nada.
- Nunca apague nem mude arquivos fora da pasta do projeto.
- Nunca rode `git reset --hard`, `git clean`, `git checkout -- .`, force push ou apagamento de branch, e nunca deixe um worker rodar.
- Segredos nunca aparecem em commits, nos arquivos de `.work/` nem nas suas mensagens.
- Uma tarefa só está pronta quando as condições "Pronto quando" dela foram provadas rodando ou verificando o resultado, não lendo o trabalho.
- Mantenha cada entrada de `.work/` em uma linha. Esses arquivos são lidos a cada despacho.
