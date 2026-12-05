# Decisões de revisão

A primeira revisão dos dois plugins, antes do lançamento. Cada linha é um problema que a revisão encontrou e o que foi decidido. O contrato de arquivos e as skills agora seguem estas decisões.

## Executar sem supervisão

1. **Pedidos de permissão travam uma execução.** O pré-voo oferece regras de permissão estreitas em `.claude/settings.local.json` (edições dentro do projeto, o comando de verificação, git add/commit/status/diff/log, o gerenciador de pacotes). Adicionadas só com um sim; desligar as checagens de permissão nunca é sugerido.
2. **Toda execução posterior parecia uma retomada.** O `RUN.md` começa com `state: running | paused | stopped | finished`. Uma execução concluída é arquivada em `.work/archive/<data-hora>/`. Só `paused` e `stopped` retomam.
3. **Tarefas `you` eram enviadas a workers.** O orquestrador lê os corpos das tarefas `you` (só essas), conduz o usuário por elas no pré-voo, verifica o resultado sem ler nenhum segredo, e as marca como concluídas. Workers nunca recebem uma tarefa `you`.
4. **Tarefas `you` puladas.** Novo status `skipped`, só para tarefas `you`. As dependentes esperam, e o próximo pré-voo pergunta de novo.
5. **Workers ultrapassavam o escopo.** Cada worker recebe uma lista permitida cortada no próximo ponto de pausa ou limite de escopo, e nunca começa uma tarefa fora dela.
6. **Decisões não supervisionadas nunca chegavam ao usuário.** Workers marcam cada decisão como `[technical]`, `[product]` ou `[plan]`. Em cada pausa o usuário aceita ou muda cada uma. As aceitas vão para `docs/plan.md`; as mudadas viram tarefas.
7. **Projetos novos commitavam na main ou falhavam no git.** O pré-voo verifica git, a identidade do git e o runtime, e dá o comando exato para qualquer coisa faltando. O orquestrador roda `git init` e cria a branch `lwh/work` antes do T00.
8. **Sessões na pasta home.** As skills de planejamento, o `/lwh-run` e o roteador param na pasta home, na Área de Trabalho, em Documentos ou Downloads, e oferecem uma pasta de projeto.
9. **Parar pela própria janela da execução.** O orquestrador espera cada worker em modo de primeiro ou segundo plano. Pare a partir de uma segunda janela, nunca com Esc. Um estado `running` no início pergunta "ainda rodando em outro lugar?"; um "não" recebe um worker de recuperação. A documentação mostra que uma skill não consegue forçar um subagente ao primeiro plano, então a skill lida com os dois modos.
10. **Nomes de comando e instalação.** Testado no Claude Code 2.1.319: nomes curtos (`/lwh-plan-app`) funcionam, `dependencies` instala `lwh-core`, `${CLAUDE_PLUGIN_ROOT}` resolve. Um README foi adicionado e um arquivo `note` solto foi removido.

## Roteamento e segurança

11. **Nova verificação de segurança.** `docs/security-report.md` registra o commit que cobre. Commits desde então, fora as próprias correções do relatório e mudanças em `docs/`, disparam novas tarefas de segurança só para as áreas mudadas.
12. **Bloqueios nunca são limpos.** O `BLOCKERS.md` não existe mais. Qualquer coisa que só o usuário pode resolver vira uma tarefa `you` de que a tarefa travada depende.

## Verificações dos blocos

13. **Verificações que um teste não prova.** Cada verificação tem um tipo de prova: `test` (tarefas de construção), `review` (a tarefa de revisão do marco), `scan` (a verificação de segurança). As varreduras de dependências e de segredos saíram do T00.
14. **Serviços externos.** Modos de teste e sandbox com chaves de teste são permitidos, inclusive chamadas reais de IA em testes. O pré-voo pede um orçamento por serviço pago, e o usuário define esse limite no dashboard do provedor. Contas reais, dinheiro real, usuários reais e implantações ao vivo continuam proibidos.
15. **Blocos que inchavam toda primeira versão.** O painel de administração só se aplica quando o plano nomeia um papel de equipe. Soft delete só se aplica quando o usuário quer que exclusões sejam desfazíveis, perguntado como história. IDs adivinháveis fica. Biblioteca de componentes virou prática.
16. **Verificações que se contradiziam** (resolvido sem pergunta). Jobs em segundo plano cobre trabalho que o usuário não acompanha; Streaming cobre respostas de IA na tela. Dinheiro em centavos testa 10 + 20 centavos. Segurança de caminho e upload diz "longe dos arquivos-fonte do app". Modelagem de dados não assume mais tabelas.

## Aprendizado, segurança e contexto

17. **A pausa não conseguia nomear os blocos.** O relatório de cada worker nomeia os blocos que usou, o `LOG.md` os guarda, e a pausa lê a tabela de blocos do plano para os motivos.
18. **Trabalho perdido e servidores obsoletos.** Comandos destrutivos do git são proibidos. O orquestrador commita qualquer coisa não commitada antes de cada despacho. Workers param os processos que iniciaram. Testes do app sempre iniciam o próprio servidor.
19. **O que conta como falha.** Workers relatam `done`, `progressing` ou `stuck`. Vários workers numa tarefa é o design: inacabada num handoff é normal e nunca bloqueia uma tarefa. Só dois relatos `stuck` seguidos bloqueiam. O índice tem uma coluna `Nota`.
20. **Workers ao mesmo tempo.** Não na v1. Um worker por vez; um modo paralelo será desenhado depois.
21. **Tamanho da tarefa.** As tarefas ficam pequenas por clareza, revisão e progresso, não para caber num worker.
22. **Contexto do próprio orquestrador.** Ele fica enxuto (só linhas não concluídas, o final da saída da verificação, caminhadas no navegador num subagente), relê a própria skill e o `RUN.md` depois de uma compactação, e numa pausa longa sugere `/clear` e depois `/lwh-run`. O pré-voo menciona o limite de três resets por limite de uso.
23. **A entrevista de planejamento não tinha fim.** A primeira tela escolhe Rápida, Completa ou No meu ritmo. "Decida o resto" funciona a qualquer momento. Escolhas rotineiras vão numa tela só. Blocos aparecem só como histórias quando mudam o que será construído. "Nova sessão" virou `/clear`.
24. **T00 num app existente.** Apenas uma rede de segurança: git, secrets, env, `CLAUDE.md`, e um comando de verificação com um teste de fumaça. Limpeza do código antigo são tarefas opcionais das quais nada depende.
25. **O T00 não batia com os blocos day-one.** Blocos com escopo `setup` são as caixas do T00, copiadas como estão. A verificação do Git foi reescrita para o T00. A Stack ganhou uma linha "Organização do código".
26. **Blocos transversais chegavam a uma tarefa só.** Blocos com escopo `cross-cutting` vão para as "Regras de toda mudança" no `CLAUDE.md`, que todo worker lê, e toda revisão de marco as verifica. Todo marco agora termina com uma tarefa de revisão.
27. **Nenhum caminho para ir ao ar.** A execução oferece um merge local de `lwh/work` no final. O relatório de segurança e o roteador listam os blocos "Antes de ir ao ar" e dizem claramente que as skills não fazem deploy. `lwh-go-live` é a próxima skill a desenhar.

## Arquivos, roteamento e lançamentos

28. **Arquivos na língua do usuário.** Frontmatter, cabeçalhos, IDs, status, colunas e nomes de blocos ficam fixos. O conteúdo segue a língua do usuário. Nomes de blocos são ensinados em inglês com tradução. *Adaptação PT-BR: esta decisão passa a valer como "cabeçalhos e prosa em português do Brasil, tokens de máquina em inglês", conforme `docs/glossario-ptbr.md`.*
29. **Alterar um plano.** O plan-app edita no lugar, nunca limpa as Notas do desafio, e lista mudanças em "Mudanças desde o último desafio". O desafio revisa só essas. Edições só de redação mantêm o status.
30. **O roteador assumia trabalho não relacionado.** A descrição dele nomeia os arquivos `lwh`, e o primeiro passo é uma guarda.
31. **Atualizações.** Cada `plugin.json` tem um `version`, incrementado a cada lançamento. A documentação mostra que `autoUpdate` é configuração do usuário, não uma chave de `marketplace.json`, então o README ensina como ligar.
32. **Fonte dos blocos.** `scripts/blocks-meta.json` é a única fonte. O build valida cada campo. O livro é uma comparação opcional com `--from-book`. Cada linha "O que é" agora é uma frase simples.

## Da primeira construção de teste

Encontrado construindo um app real (dashboard de casa inteligente) com as skills, do plano ao marco 3.

33. **Perguntas apontavam para texto que o usuário nunca viu.** Toda pergunta passava pela caixa, e a explicação escrita logo antes de uma caixa não chegava à tela: "Gostou destas escolhas?" sem escolhas, "Você preencheu as linhas DEYE_?" sem passos, "Aceita estas 14 decisões?" sem decisões. Comandos acabavam dentro do texto da pergunta, onde não podem ser copiados. O house style agora tem "Chat ou caixa de perguntas": uma caixa guarda uma escolha curta que faz sentido sozinha; tudo para revisar ou fazer é uma mensagem de chat que encerra o turno. Plan-app, challenge, make-tasks e `/lwh-run` (as tarefas `you`, as regras de permissão, o relatório de pausa e as decisões) nomeiam o canal de cada passo. Isso substitui "escolhas rotineiras vão numa tela só" da decisão 23.
34. **Atualizações de status se perdiam do mesmo jeito.** Texto escrito antes de qualquer chamada de ferramenta, não só antes de uma caixa, pode nunca chegar à tela. O house style diz que o que o usuário deve ler vai na mensagem que encerra o turno, e o `/lwh-run` coloca as atualizações na mensagem que envia depois de despachar um worker.
35. **A revisão de decisões era pesada demais.** Uma pausa listava 14 a 18 decisões, a maioria detalhes de construção, e o usuário aceitava todas. Agora só as que o usuário notaria são mostradas: o que o app mostra ou faz, custo, um novo serviço, um limite, um risco. As puramente técnicas são escritas no plano como `recorded`, com a contagem e "mostre o resto" à disposição. Workers marcam pela mesma regra e registram apenas escolhas. Isso estreita a decisão 6.
36. **Tarefas `you` puladas eram perguntadas em toda execução.** Agora são nomeadas em uma linha, com o que espera por cada uma, e conduzidas só quando o usuário der o ID. Isso substitui "o próximo pré-voo pergunta de novo" da decisão 4.

37. **Duas skills discordavam sobre as varreduras.** O make-tasks deixava Dependency scanning e Secret scanning para a verificação de segurança, mas o plano listava os dois como day-one, então a primeira revisão de marco os reportava como faltando e eles eram construídos de qualquer jeito. Agora os dois são blocos `setup` com prova `test`: o T00 coloca as varreduras no comando de verificação, então uma chave vazada é pega desde o primeiro commit. A verificação de segurança as roda de novo e verifica o que elas ignoram. O tipo de prova `scan` não existe mais. Isso reverte a última linha da decisão 13.

38. **As telas eram desenhadas por qualquer worker que as construísse.** O plano dizia "Tailwind" e nada mais sobre a aparência, então cada tarefa inventava. Nova skill `/lwh-design`, entre o desafio e as tarefas, recomendada para apps com telas e nunca obrigatória.
    - Ela pergunta se o usuário tem um estilo em mente e tira o estilo de uma referência, nunca o logo, texto ou imagens dela.
    - A aparência é trabalhada a partir do assunto do próprio app. Uma lista dos visuais em que a IA cai serve para conferência, não como proibições, porque proibir um padrão traz o seguinte.
    - Sem referência: três direções que diferem em estrutura, construídas como mockups reais da tela principal por subagentes em paralelo. Com referência, ou "você escolhe": uma.
    - A direção escolhida vira `docs/design/design.css` e um mockup por tela. Um subagente novo as revisa uma vez antes de o usuário ver.
    - Ela escreve o nosso `docs/design.md`, não o formato DESIGN.md do Google: os valores vivem num só lugar, o CSS, e nenhuma ferramenta extra é necessária.
    - Um mockup mostra o estado principal por inteiro e cada outro estado apenas a parte que muda. O primeiro teste produziu arquivos de 77 KB que repetiam a tela inteira para cada um de dez estados, que todo worker teria de ler.
    - O `docs/design.md` é escrito antes da última olhada do usuário, não depois, para o design estar completo mesmo quando ele segue direto para as tarefas.
    - A construção não é comparada com os mockups. As revisões verificam as telas que foram realmente construídas, e o feedback do usuário vira tarefa.

## Do primeiro projeto real

Encontrado planejando, desenhando e criando tarefas de um app real com 21 telas e 100 tarefas.

39. **Decisões tomadas depois do desafio nunca chegavam ao plano.** O design resolveu seis coisas pequenas que o plano não dizia (quanto tempo dura um link de login, que um reembolso precisa de motivo), e o make-tasks resolveu mais uma. Algumas chegavam a poucas tarefas, algumas a nenhuma, e nenhuma ao plano, que é contra o que as revisões verificam a construção. As duas skills agora escrevem essas decisões na parte do plano que elas mudam, com uma linha em "Decisões técnicas", e as listam para o usuário. Isso vale para detalhes pequenos com uma resposta sensata; uma escolha real continua sendo perguntada, e uma tela ou funcionalidade faltando continua passando pelo `/lwh-plan-app`.
40. **Mockups de toda tela são caros.** 21 telas levaram 83 minutos e sete construtores. Com mais de cerca de oito telas, a skill de design propõe as principais e pergunta. Uma tela sem mockup segue a mais próxima e os componentes compartilhados.
41. **Três coisas que a sessão de design inventou agora são padrão:** uma moldura de página compartilhada construída uma vez, ajudantes exclusivos dos mockups mantidos em arquivos que nunca chegam ao app, e uma alternância claro/escuro no lugar de uma segunda cópia da tela.

## Antes do primeiro lançamento

Encontrado verificando o repositório e lendo as skills antes da primeira versão pública.

42. **Nada mandava o usuário de volta ao relatório de segurança.** A verificação de segurança terminava nomeando `/lwh-run`, e o runner, que vive no outro plugin, não consegue nomear `/lwh-security-check`. A verificação agora diz que o relatório é escrito rodando-a de novo quando a execução terminar.
43. **A verificação de segurança num app parcialmente construído.** Com marcos de construção ainda abertos, uma execução construía esses antes das tarefas de segurança. A verificação agora nomeia o comando que roda só o seu marco, e o runner escolhe apenas das tarefas, marco ou tipo que o escopo nomeia.
44. **Uma segunda execução depois de um merge.** A configuração criava `lwh/work`, que já existe depois que a primeira execução foi mergeada. Uma execução posterior agora troca para ela e primeiro faz merge da branch principal nela.
45. **Tarefas de correção não tinham tipo.** O brief de revisão não dava um, então revisores escreviam `fix`, que o contrato não listava. `fix` agora é um tipo: uma tarefa que uma revisão ou tarefa de segurança criou para um achado, construída como uma tarefa `build`.
46. **Nomes de comando mostram o nome do plugin.** O Claude Code lista cada comando como `/lwh-ai-coding:lwh-plan-app`. O nome curto ainda o executa, como a decisão 10 encontrou, então as skills continuam usando nomes curtos e o README explica os dois.

## Da primeira verificação de segurança

Encontrado rodando a verificação de segurança no app de casa inteligente, construído em três marcos: seis tarefas de segurança, depois 30 correções, numa execução que durou nove horas.

47. **Todo achado era corrigido, de qualquer tamanho.** Os revisores encontraram 28 problemas: nenhum alto, 4 médios e 24 baixos, como `PUT` na página de login respondendo 400 em vez de 405. Cada um virou tarefa de correção, e a mesma execução fazia todas. Encontrar levou cerca de duas das nove horas, num app com um usuário. Agora a execução só encontra. O `/lwh-security-check` então escreve o relatório, com cada achado avaliado contra o app como realmente usado e uma recomendação que segue o nível: alta, corrigir agora; média, corrigir antes de ir ao ar; baixa, deixar. O usuário escolhe. Achados altos e médios são corrigidos a menos que ele diga o contrário, e um baixo só quando ele o escolhe.
    - Revisores escrevem os achados no próprio arquivo de tarefa e não criam tarefa de correção, então nada é corrigido antes de o usuário ver o relatório. Só achados altos e médios ganham teste que falha.
    - Um achado precisa dizer o que um atacante ganha. Uma boa prática pulada, sem nada a ganhar, é baixa no máximo.
    - O relatório começa com três linhas que as skills leem: o commit que cobre, as tarefas de segurança que cobre e as correções que aguarda.
    - Isso substitui "achados voltam como tarefas de correção pelo mesmo laço" para tarefas de segurança, e "uma tarefa que uma revisão ou tarefa de segurança criou" na decisão 45. Uma revisão de marco continua criando as próprias tarefas de correção.
48. **Chaves reais estavam no arquivo env do projeto.** O app em teste ligava dispositivos reais, e a cópia do arquivo env tinha as chaves reais. A execução usou fakes e chaves inventadas sem ser instruída. Toda tarefa de segurança agora diz isso quando o plano nomeia as contas ou dispositivos reais do usuário.
49. **O relatório ficava sem commit.** Ele é escrito depois da execução, quando nada mais commita. A verificação de segurança agora commita o relatório e as tarefas que escreve.

## Instalação

50. **Nomes de comando de plugin carregam o nome do plugin.** O Claude Code os lista como `/lwh-ai-coding:lwh-plan-app`, e muitos usuários instalam skills com `npx skills add`, que dá nomes curtos. As skills agora funcionam das duas formas. Cada skill lê apenas a própria pasta: o house style e os blocos são copiados para cada skill que precisa deles pelos dois scripts, e nenhuma skill usa `${CLAUDE_PLUGIN_ROOT}`. O README lidera com `npx skills`, mantém o plugin como segunda forma, e diz ao usuário para escolher uma. Usuários de plugin ainda recebem `lwh-core` como dependência e atualizações por versão. `npx skills update` pega o último commit, então a `main` recebe apenas commits de lançamento.

## Feito como padrão

- Perguntas em aberto nunca são apagadas para esvaziar a lista.
- O brief de revisão tem um limite de handoff, mantém uma lista "Ainda não revisado" no próprio arquivo de tarefa e guarda as notas de handoff do worker anterior. Toda tarefa de correção termina com a remoção da sua marca de falha esperada.
- O guia não diz mais que workers não julgam o próprio trabalho, e descreve o plan-app num app existente como ele funciona.
- Tarefas de revisão copiam verificações dos arquivos de parte. O exemplo de Magic links saiu. Workers definem `in-progress` quando começam.
- `sync-shared.mjs` ignora fins de linha e pula subpastas.
- Toda skill nomeia a pasta do projeto como `${CLAUDE_PROJECT_DIR}`, para nunca agir em outra pasta que a sessão consiga ver.
