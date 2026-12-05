# Contrato de arquivos

Todo nome de skill começa com `lwh-`.

As skills nunca dependem de uma conversa anterior. Cada uma lê arquivos, faz o seu trabalho, escreve arquivos e termina dizendo ao usuário qual comando vem em seguida. Esta página define esses arquivos. Se uma skill e esta página divergirem, esta página vence. Para a forma exata de cada cabeçalho, coluna e token, o glossário normativo é `docs/glossario-ptbr.md`; se os dois divergirem, o glossário vence e esta página é corrigida.

## O fluxo

| Etapa | Skill | Lê | Escreve |
|---|---|---|---|
| 1 | lwh-plan-app | as respostas do usuário e o código existente, se houver | `docs/plan.md` |
| 2 | lwh-challenge-plan | `docs/plan.md`, índice de blocos | `docs/plan.md` (atualizado) |
| 3, opcional | lwh-design | `docs/plan.md`, uma referência do usuário, estilos existentes, se houver | `docs/design.md`, `docs/design/`, pequenas decisões em `docs/plan.md` |
| 4 | lwh-make-tasks | `docs/plan.md`, `docs/design.md` se existir, índice de blocos | `docs/tasks/`, as regras em `CLAUDE.md`, pequenas decisões em `docs/plan.md` |
| 5 | lwh-run | o índice de tarefas, os corpos das tarefas `you`, `.work/` | o trabalho, commits, `.work/`, decisões aceitas em `docs/plan.md` |
| 6 | lwh-security-check | o código, `docs/plan.md`, índice de blocos, histórico do git | tarefas `security` em `docs/tasks/`, depois `docs/security-report.md` e as tarefas `fix` escolhidas pelo usuário |
| durante uma execução | lwh-stop | `.work/RUN.md` | `.work/STOP` |
| a qualquer momento | lwh-whats-next (roteador) | status do plano, índice de tarefas, `.work/RUN.md`, relatório | nada |
| a qualquer momento | lwh-guide | os arquivos das outras skills | nada |

Toda skill, exceto o roteador, tem `disable-model-invocation: true`, então não adiciona nada ao contexto do Claude até o usuário rodá-la. O roteador fica visível para o Claude poder apontar um iniciante ao comando certo. A descrição dele nomeia os arquivos `lwh`, e o primeiro passo é uma guarda, para ficar quieto em projetos que não têm nenhum deles.

O `lwh-run` não está amarrado ao resto do fluxo. Ele roda qualquer lista de tarefas, inclusive uma escrita pelo usuário e tarefas que não são de código. Quando as tarefas não vieram do `lwh-make-tasks`, ele constrói o próprio índice em `.work/INDEX.md` e deixa os arquivos de tarefa do usuário no formato deles.

As skills de opinião e desafio rodam na sessão principal, porque fazem perguntas ao usuário e workers não podem. O desafio roda depois de `/clear`, para julgar o plano escrito, não a conversa que o gerou.

## Idioma

Os arquivos mantêm uma forma fixa. Permanecem exatamente como nos templates: chaves e valores de frontmatter, status de tarefas, tipos de tarefa, IDs, comandos, nomes de arquivos e nomes de blocos. Todo o resto — cabeçalhos de seção, colunas do índice, rótulos, prosa, estados de achados e níveis de segurança — é escrito em português do Brasil. Os nomes de blocos são ensinados em inglês, o termo canônico, com a tradução na primeira menção. A lista completa de invariantes e os cabeçalhos canônicos estão em `docs/glossario-ptbr.md`.

## Arquivos no projeto do usuário

```
docs/
  plan.md              o plano (commitado)
  design.md            o design escolhido, apenas quando /lwh-design rodou (commitado)
  design/              os mockups (commitados)
    design.css         cada cor, tamanho e espaço como valor nomeado, e os componentes compartilhados
    mockup.css, mockup.js   apenas para os mockups (rótulos de estado, alternância claro/escuro); nunca entram no app
    index.html         liga para o mockup de cada tela
    screens/           um mockup por tela, e _shell.html, a moldura que eles compartilham
    directions/        as direções entre as quais o usuário escolheu, com o próprio index.html
  security-report.md   o que a verificação de segurança encontrou, como avaliou e o que foi corrigido (commitado)
  tasks/
    index.md           uma linha por tarefa: o único lugar onde o status vive
    T00-setup.md       um arquivo por tarefa
    T01-...md
.work/                 estado da execução (gitignored)
  RUN.md               linha de estado, depois as respostas do pré-voo do usuário
  HANDOFF.md           sobrescrito por cada worker; a primeira linha nomeia o worker
  LOG.md               uma linha por worker
  DECISIONS.md         uma linha por decisão de julgamento, com o desfecho depois que o usuário viu
  REPORT.md            escrito em cada pausa e no final
  INDEX.md             o índice de tarefas, apenas quando as tarefas não estão em docs/tasks/
  STOP                 um pedido de parada: "after-task" ou "now"; apagado quando a execução parou
  archive/<data-hora>/ os arquivos de cada execução concluída
.claude/settings.local.json   as regras de permissão estreitas, se o usuário aceitou
CLAUDE.md              nomeia o comando de verificação, liga para docs/plan.md e lista as regras de toda mudança
```

## `docs/plan.md`

Frontmatter:

```yaml
status: draft | challenged | tasked
app_type: web, mobile, desktop, ou qualquer outra coisa (texto livre)
stack: o que o plano escolheu (texto livre)
```

As skills funcionam com qualquer stack. O plano recomenda uma que sirva ao projeto e ao usuário, explica o motivo em uma linha, e o usuário pode escolher outra.

Seções, nesta ordem. Toda seção é curta e em linguagem simples.

1. **O que vamos construir.** Duas ou três frases, com as palavras do usuário.
2. **Para quem é.**
3. **Primeira versão.** Duas listas: o que entra, e o que fica para depois.
4. **O que as pessoas podem fazer.** As telas, e as ações em cada uma.
5. **O que o sistema guarda.** Os dados, descritos como coisas e como se relacionam. Sem schema.
6. **Stack.** A escolha e uma linha do motivo, depois uma linha de como o código é organizado.
7. **Blocos que este projeto precisa.** Uma tabela: bloco, por que este projeto precisa, estágio. Depois as listas "Antes de ir ao ar" e "Depois, quando o sistema tiver usuários". Só blocos verificáveis: práticas e conceitos nunca são listados.
8. **Decisões técnicas.** Cada escolha técnica com o motivo em uma linha e quem a fez: o usuário, o Claude, ou o Claude durante a construção (aceita pelo usuário numa pausa, ou registrada ali quando é só sobre como o código é construído). Decisões pequenas tomadas depois são adicionadas aqui também, marcadas "durante o design" ou "ao escrever as tarefas", e escritas na parte do plano que elas mudam. O usuário vê cada uma. O status do plano não muda por causa delas.
9. **Coisas que só você pode fazer.** Contas a abrir, chaves a obter, compras, limites de gastos para serviços pagos.
10. **Como saberemos que funciona.** Quais tipos de teste se aplicam: testes de código, testes de navegador, largura de celular e assim por diante.
11. **Mudanças desde o último desafio.** Uma linha por mudança feita depois que o plano foi desafiado. O próximo desafio revisa só essas mudanças, e depois esvazia a lista.
12. **Notas do desafio.** O que cada desafio mudou e por quê. Nunca é esvaziado.
13. **Perguntas em aberto.** Precisa estar vazio antes de escrever as tarefas. Uma pergunta só sai da lista sendo respondida ou movida para "Fica para depois" com o sim do usuário.

Alterar um plano edita apenas as seções afetadas, lista a mudança em "Mudanças desde o último desafio" e define o status como `draft`. Uma mudança só de redação mantém o status.

### Ritmo da entrevista

O plano começa perguntando até onde ir: Rápida (cerca de 10 perguntas, o Claude propõe o resto), Completa, ou No meu ritmo. "Decida o resto" funciona a qualquer momento em qualquer entrevista. Escolhas com uma única resposta sensata são mostradas juntas em uma mensagem de chat para mudar, não perguntadas uma a uma.

### Chat ou caixa de perguntas

Cada skill escolhe o canal pelo que o usuário precisa fazer, como `shared/house-style.md` define. Uma caixa de perguntas comporta uma escolha curta que faz sentido sozinha. Tudo o que o usuário precisa ler e reagir (um resumo, uma lista, escolhas, marcos, decisões de construção) ou fazer (os passos de uma tarefa `you`, um comando) é uma mensagem de chat que encerra o turno, e o usuário responde com as próprias palavras.

## `docs/design.md`

Opcional. Existe apenas quando o usuário rodou `/lwh-design`, que é recomendado para um app com telas e nunca obrigatório. Não tem frontmatter nem status. A skill de design o escreve quando a direção é escolhida e todas as telas foram mockadas, antes da última olhada do usuário, e o atualiza a cada mudança pedida. Mockups em `docs/design/` sem `docs/design.md` significam um design começado e não terminado.

Seções, nesta ordem: **Direção**, **Referências**, **Cores**, **Tipografia**, **Espaçamento e forma**, **Componentes**, **Telas**, **Palavras**, **Faça e não faça**, **Onde ficam os valores**, **Decisões**.

- O arquivo diz o que foi escolhido e como usar. Os valores vivem em `docs/design/design.css`. O T00 os traz para os estilos do próprio app, e daí em diante os estilos do app são a fonte.
- Os mockups são páginas HTML reais que abrem sem etapa de build, escritas do jeito que a stack escreve as telas, para os workers reutilizarem a marcação e os estilos. São um ponto de partida, não uma imagem para copiar exatamente. Cada mockup mostra o estado principal da tela por inteiro, e cada outro estado apenas a parte que muda, para os arquivos ficarem pequenos o bastante para um worker ler antes de construir. Onde um mockup e `docs/design.md` divergirem, `docs/design.md` vence.
- Com mais de cerca de oito telas, o usuário escolhe entre mockups das telas principais e mockups de todas. Uma tela sem mockup é listada em "Telas" com o mockup que ela segue, e a tarefa dela nomeia esse mockup.
- Uma referência trazida pelo usuário dá apenas o estilo: cores, tipografia, espaçamento, sensação. Nunca o logo, nome, texto, imagens ou ícones dela.
- Quando existe, o make-tasks adiciona os estilos compartilhados ao T00, uma seção "Design" a toda tarefa que constrói uma tela, e uma regra de Design ao `CLAUDE.md`.
- Nada compara automaticamente as telas construídas com os mockups. Cada revisão de marco abre as telas que foram realmente construídas, nas larguras que o plano precisa, e relata o que uma pessoa veria como errado. O que o usuário relata depois de experimentar o app vira tarefa.

## Tarefas

### `docs/tasks/index.md`

```
| ID  | Título                         | Marco | Tipo   | Depende de | Status | Nota |
|-----|--------------------------------|-------|--------|------------|--------|------|
| T00 | Configurar o projeto           | M0    | build  | none       | done   |      |
| T01 | Visitantes podem se cadastrar  | M1    | build  | T00        | todo   |      |
| T02 | Revisar o marco 1              | M1    | review | T01        | todo   |      |
```

- Status é um de `todo`, `in-progress`, `done`, `blocked`, `skipped`. `skipped` é apenas para uma tarefa `you` que o usuário escolheu não fazer ainda; tarefas que dependem dela esperam.
- `Nota` guarda um motivo curto para `blocked` ou `skipped`, ou do que a tarefa espera.
- O status vive só aqui. O orquestrador lê este arquivo e nunca lê corpos de tarefas, exceto tarefas `you`.
- Novas tarefas vindas de revisões, de workers e de pausas são adicionadas como novos arquivos e novas linhas. IDs existentes nunca mudam.

### Um arquivo de tarefa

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

## Precisa de você
Nenhuma coisa, ou o ID da tarefa `you` de que depende.
```

Regras:

- **Tipos:** `build` (um worker constrói), `you` (só o usuário pode fazer), `review` (um worker novo inspeciona, sem acesso a conclusões anteriores), `security`, `fix` (criada para um achado, por uma tarefa de revisão ou pelo `/lwh-security-check`, e construída como uma tarefa `build`).
- **Autossuficiente:** cada tarefa carrega o texto completo das verificações dos seus blocos, porque o runner lê apenas a tarefa. Verificações transversais vivem no `CLAUDE.md`, que todo worker lê primeiro.
- **Fatias:** cada tarefa `build` entrega algo que funciona de ponta a ponta. Nada de tarefas do tipo "todo o banco de dados primeiro".
- **Tamanho:** uma fatia que o usuário entende, com algumas caixas e mais ou menos o tamanho de um commit. Uma tarefa pode passar por vários workers, que fazem handoff entre si: inacabada num handoff é normal.
- **Pronto:** uma tarefa só está pronta quando cada caixa foi provada: por uma execução dos testes, ou por um revisor independente. Nunca pelo construtor lendo o próprio código.
- **Marcos:** cada um termina com algo que o usuário pode experimentar, uma tarefa de revisão, uma verificação completa rodada pelo orquestrador, e uma pausa.
- **T00** sempre configura o projeto. Veja "Configuração do projeto" abaixo.
- Todas as tarefas `you` são conduzidas antes de uma execução começar. Qualquer coisa que um worker encontrar que só o usuário pode resolver vira uma nova tarefa `you`, e a tarefa travada depende dela.

## O comando de verificação

Todo projeto tem um comando que roda tudo: lint, tipos, testes de código, testes de navegador. O T00 o cria e o `CLAUDE.md` o nomeia. O orquestrador o roda por conta própria a cada marco, em segundo plano, lê apenas as últimas linhas e não aceita a palavra de um worker sobre o resultado. Testes que dirigem o app iniciam a própria cópia dele e nunca reutilizam uma que já esteja rodando.

## Serviços externos e dinheiro

Testes e experimentos podem usar serviços externos em modo de teste ou sandbox, com chaves de teste: o modo de teste de um provedor de pagamento, um encaminhador de webhook, um modelo de IA real. Uma execução nunca toca uma conta real, dinheiro real, usuários reais ou uma implantação ao vivo, e nunca faz push nem deploy.

Para cada serviço pago, o pré-voo pergunta ao usuário um orçamento e adiciona um passo para ele definir esse limite no dashboard do próprio provedor, porque nenhum worker consegue ver a fatura. Os workers fazem apenas as chamadas pagas que as verificações da própria tarefa precisam.

## Arquivos de estado em `.work/`

| Arquivo | Regra |
|---|---|
| `RUN.md` | Primeira linha `state: running`, `paused`, `stopped` ou `finished`. Depois: até onde ir, quando pausar, itens pulados, orçamentos, limite de handoff (30% por padrão), onde está o índice, os documentos de referência, como o trabalho é verificado |
| `HANDOFF.md` | Sobrescrito a cada vez. Primeira linha `Worker <N> · <hora>`. Depois: feito, em andamento, próximos passos exatos, problemas abertos, resultado do comando de verificação |
| `LOG.md` | Uma linha por worker: hora, número do worker, cada tarefa com done / progressing / stuck, resultado da verificação, blocos usados |
| `DECISIONS.md` | Uma linha por decisão: `[technical]`, `[product]` ou `[plan]`, o que, por quê, worker e tarefa. O desfecho é adicionado na pausa seguinte: `accepted` ou `changed: <id da tarefa>` para uma decisão que o usuário viu, `recorded` para uma puramente técnica escrita no plano sem perguntar, `noted` para uma linha que não era decisão |
| `REPORT.md` | O que existe agora, como experimentar, quais blocos foram usados e por quê, o que vem a seguir, quais tarefas `you` esperam |

Uma linha significa uma linha. Esses arquivos são lidos a cada despacho, então precisam ficar pequenos.

### Estados de execução

- `/lwh-run` sem `RUN.md`, ou com `state: finished`, é uma execução nova com pré-voo completo.
- `paused` ou `stopped` retoma. Ainda conduz qualquer tarefa `you` nova.
- Uma tarefa `you` em `skipped` é nomeada em uma linha no início de uma execução, com o que espera por ela, e só é conduzida quando o usuário der o ID dela.
- `running` no início significa que outra janela está executando, ou que a execução travou. O orquestrador pergunta; um travamento recebe um worker de recuperação primeiro.
- Uma execução concluída move os arquivos para `.work/archive/<data-hora>/` e deixa um `RUN.md` com `state: finished`.
- Uma execução posterior num projeto onde `lwh/work` já existe troca para ela e primeiro faz merge da branch principal nela.
- `/lwh-stop` escreve `STOP` só quando o estado é `running`.

### Como uma execução continua

- Um worker por vez. O orquestrador espera cada worker terminar antes de fazer qualquer outra coisa, quer o worker rode em primeiro plano ou em segundo plano.
- Cada worker recebe uma lista permitida de tarefas, cortada no próximo ponto de pausa ou no limite de escopo, e nunca começa uma tarefa fora dela.
- Um escopo que nomeia tarefas específicas, um marco ou um tipo de tarefa limita a execução a esses, mesmo quando um marco anterior está inacabado.
- Antes de cada despacho, o orquestrador commita qualquer coisa não commitada como `wip: left by worker <N>`. Ninguém roda `git reset --hard`, `git clean`, `git checkout -- .`, force push ou apagamento de branch.
- Um worker relata cada tarefa como `done`, `progressing` ou `stuck`. Só dois relatos `stuck` seguidos bloqueiam uma tarefa. Uma tarefa bloqueada ganha uma última tentativa no final, com o texto completo e as notas das falhas.
- Um marco conta como terminado para pausas quando toda tarefa nele está `done`, `blocked` ou `skipped`.
- O orquestrador mantém o próprio contexto pequeno (só linhas não concluídas, só o final da saída da verificação, caminhadas no navegador num subagente) e, depois de qualquer compactação, relê a sua skill e o `RUN.md`. Numa pausa após um trecho longo, sugere `/clear` e depois `/lwh-run`.
- Para parar, o usuário roda `/lwh-stop` numa segunda janela. Esc na janela da execução corta um worker no meio de uma mudança.
- No final, o orquestrador oferece fazer merge da branch de trabalho `lwh/work` na branch principal no computador do usuário.

## Índice de blocos (vai dentro das skills)

```
blocks/
  index.md        todos os blocos: nome, quando se aplica, estágio, tipo, prova, escopo
  <parte>.md      um arquivo por parte, com as entradas completas
```

Cada skill que escolhe ou verifica blocos tem a própria cópia, na própria pasta: `lwh-plan-app`, `lwh-challenge-plan`, `lwh-make-tasks` e `lwh-security-check`. As skills leem o `index.md` para escolher blocos, e depois carregam apenas os arquivos de parte que precisam.

Uma entrada:

```markdown
### Brute force
- O que é: Impede que atacantes adivinhem senhas tentando de novo e de novo.
- Aplica-se quando: usuários entram com senha.
- Estágio: day-one-if
- Tipo: checkable
- Prova: test
- Concluído quando: Senhas erradas repetidas para uma conta, ou de uma origem, são desaceleradas ou bloqueadas.
```

- **O que é** é uma frase simples que diz o que o bloco faz.
- **Estágio:** `day-one` (todo app), `day-one-if` (desde o início quando a funcionalidade existe), `go-live` (antes de usuários reais chegarem), `with-users`, `at-scale`, `any` (um conceito, explicado quando o termo aparecer).
- **Tipo:** `checkable` (um teste ou um revisor consegue provar), `practice` (um jeito de trabalhar, como Planejar primeiro; nunca uma caixa), `concept` (algo para entender, como JSON; nunca vai para um plano nem vira verificação).
- **Prova**, para todo bloco com verificação: `test` (uma caixa nas tarefas de construção da sua funcionalidade), `review` (uma caixa na tarefa de revisão do marco, julgada por um revisor novo). Dependency scanning e Secret scanning são blocos `setup` com prova `test`: o T00 coloca as duas varreduras no comando de verificação, e o `/lwh-security-check` as roda de novo e verifica o que elas ignoram.
- **Escopo:** `setup` (uma caixa no T00), `cross-cutting` (uma linha nas "Regras de toda mudança" do `CLAUDE.md`, verificada por toda revisão de marco), ou vazio (as tarefas que constroem a funcionalidade).
- **Concluído quando** é escrito em nível de comportamento para valer em qualquer stack. A versão 1 só o tem para blocos `day-one` e `day-one-if`.
- `scripts/blocks-meta.json` é a única fonte, escrita à mão. As pastas são geradas a partir dela, então nunca as edite à mão. `node scripts/build-blocks.mjs` constrói cada cópia, verifica cada campo e falha em valor inválido. `--check` informa se toda cópia está atualizada. `--from-book <livro.html>` compara os blocos com o livro e não muda nada.
- A primeira vez que um bloco aparece diante do usuário mostra a frase explicativa.
- Nenhum link para o livro, cursos ou site em nenhuma skill nem na saída delas.

## Configuração do projeto (T00)

As skills não trazem starter e não assumem stack. Antes de o T00 rodar, o `/lwh-run` verifica que git, a identidade do git e o runtime da stack estão instalados e, num projeto novo, roda `git init`, escreve um primeiro `.gitignore` e cria a branch de trabalho `lwh/work`.

O T00 então configura o projeto com o tooling oficial da própria stack. As caixas dele são as verificações "Concluído quando" de todo bloco `setup` que se aplica, copiadas como estão: Git, Branches, Env vars, Secrets, CLAUDE.md e venv ou Playwright onde se aplicarem. Juntas cobrem um comando de verificação que passa, um teste de código, um teste que dirige o app real, e um `CLAUDE.md` que nomeia o comando de verificação, liga para o plano e lista as regras.

Se o usuário já tem um app, o T00 só coloca uma rede de segurança: git, secrets, env vars, `CLAUDE.md`, e um comando de verificação que envolve os testes existentes mais um teste de fumaça que comprova que o app inicia. As regras de organização do código valem para código novo. A limpeza do código antigo é oferecida como tarefas separadas e opcionais, das quais nada depende.

## Verificação de segurança

A verificação tem três partes, com uma execução entre elas.

1. **Encontrar.** O `/lwh-security-check` escreve tarefas `security` num marco próprio e nomeia o comando que roda só aquele marco. Uma execução manda um revisor novo a cada tarefa. O revisor escreve os achados no próprio arquivo de tarefa, com um teste que falha para cada achado alto ou médio. Ele não cria tarefa de correção e não corrige nada.
2. **Relatar e escolher.** O `/lwh-security-check` escreve `docs/security-report.md` e pergunta ao usuário o que corrigir. Achados altos e médios são corrigidos a menos que o usuário diga o contrário. Um achado baixo só é corrigido quando o usuário o escolhe. Cada achado escolhido vira uma tarefa `fix`.
3. **Encerrar.** Depois que uma execução fez as correções, o `/lwh-security-check` atualiza o relatório.

Os achados são avaliados contra o app como ele é realmente usado, e a recomendação segue o nível:

| Nível | Significado | Recomendação |
|---|---|---|
| alta | Alguém que não deveria conseguir consegue causar o dano que o usuário nomeou, ou alcançar dados privados, dinheiro ou a conta de outra pessoa, sem precisar de nada especial | corrigir agora |
| média | Dano real, mas apenas sob uma condição especial | corrigir antes de ir ao ar |
| baixa | Endurecimento, sem caminho conhecido de causar dano neste app | deixar |

Um achado precisa dizer o que um atacante ganha. Uma boa prática que foi pulada, sem nada a ganhar, é baixa no máximo.

O relatório começa com três linhas que as skills leem:

```
Cobre o commit: <id>
Tarefas de segurança: T53, T54, T55
Aguardando correções: T90, T91
```

- "Aguardando correções" é `none` quando nenhuma correção escolhida está aberta.
- O estado de um achado é `aberto`, `corrigir: <id da tarefa>`, `corrigido: <id da tarefa>` ou `deixado por sua escolha`.
- Quando há commits desde o `Cobre o commit`, fora as próprias correções do relatório e mudanças em `docs/`, uma nova verificação é devida, só para as áreas mudadas. O roteador usa o mesmo teste.
- Os formatos de uma tarefa de segurança, de uma tarefa `fix` criada a partir de um achado e do relatório estão no `security-template.md` da skill.

## Ir ao ar

Estas skills planejam, constroem e verificam um app no computador do usuário. Elas não o colocam online. A lista "Antes de ir ao ar" do plano é mostrada ao usuário no final, para ele saber o que falta. Uma skill de go-live é o próximo passo planejado.

## Este repositório

```
.claude-plugin/marketplace.json     um marketplace, vários plugins
plugins/
  lwh-core/                         lwh-run e lwh-stop: usáveis com qualquer lista de tarefas, por qualquer família de skills
    .claude-plugin/plugin.json
    skills/<skill>/
      SKILL.md
      house-style.md                copiado de shared/
  lwh-ai-coding/                    o fluxo de planejamento para apps; depende de lwh-core
    .claude-plugin/plugin.json
    skills/<skill>/
      SKILL.md
      house-style.md                copiado de shared/
      blocks/                       gerado por scripts/build-blocks.mjs, nas skills que leem blocos
shared/
  house-style.md                    como toda skill fala com o usuário; o único lugar para editá-lo
scripts/
  blocks-meta.json                  os blocos, escritos à mão: a única fonte
  build-blocks.mjs                  constrói os blocks/ de cada skill a partir de blocks-meta.json
  sync-shared.mjs                   copia shared/ para todas as skills
  check-ptbr.mjs                    valida esta adaptação PT-BR
docs/
  file-contract.md                  esta página
  review-decisions.md               as decisões por trás desta versão
  glossario-ptbr.md                 termos, cabeçalhos e tokens invariantes (normativo)
```

- **Duas formas de instalar.** Como plugins, a partir do marketplace deste repositório, ou como skills simples com `npx skills add`, que copia cada pasta de skill para a pasta de skills do usuário. O README dá as duas e diz para o usuário escolher uma.
- **Versões.** Cada `plugin.json` tem um `version`. Suba a versão para lançar: usuários de plugin que ligaram auto-update para este marketplace recebem a versão, e commits no meio do caminho não chegam a nenhum deles. Auto-update para um marketplace que não é oficial é ligado pelo usuário, em `/plugin` > Marketplaces, então o README diz como.
- **Cada skill é autocontida.** Uma skill lê apenas a própria pasta, via `${CLAUDE_SKILL_DIR}`, e nunca `${CLAUDE_PLUGIN_ROOT}`, que não existe quando ela é instalada com `npx skills`. Tudo o que várias skills precisam fica uma vez em `shared/` ou `scripts/` e é copiado para cada skill pelos dois scripts. A única exceção é o `lwh-guide`, que lê os arquivos das outras skills como vizinhas e responde a partir dos próprios resumos quando algum está faltando.
- **Dependências.** O `lwh-ai-coding` lista `lwh-core` em `dependencies`, então instalá-lo instala e habilita o `lwh-core` também. Uma nova família de skills faz o mesmo.
- **As tarefas se sustentam sozinhas.** O `lwh-run` não consegue ler os arquivos de blocos, então cada tarefa carrega o texto das verificações dos seus blocos, e as transversais estão no `CLAUDE.md`. A mesma regra deixa ele rodar listas de tarefas que nunca viu.
