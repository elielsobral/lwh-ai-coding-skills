# Skills lwh para o Claude Code — adaptação PT-BR

Skills do Claude Code que levam você da ideia de um app até um app construído e testado, ensinando os blocos de construção de um app sólido pelo caminho.

- **Planejar e verificar:** planeja o app com você, procura buracos no plano, desenha as telas, divide o trabalho em tarefas pequenas e testadas, e verifica a segurança.
- **Executar:** o `/lwh-run` conclui qualquer lista de tarefas com uma corrente de workers que fazem handoff entre si, para execuções longas continuarem confiáveis. Funciona com estas skills e também sozinho, com qualquer lista de tarefas.

Toda decisão continua sua. As skills explicam cada escolha, recomendam uma e deixam você escolher, ou diga "decida o resto".

**Adaptação para português do Brasil, versão 0.1.1-ptbr.1.** Baseada na versão 0.1.1 do projeto original [hassancs91/lwh-ai-coding-skills](https://github.com/hassancs91/lwh-ai-coding-skills) (autor: Hasan Aboul Hasan, licença MIT). Nesta adaptação:

- Toda comunicação com o usuário e todo conteúdo de `docs/plan.md`, tarefas, design e relatórios são escritos em **português do Brasil**.
- Cabeçalhos de seção, colunas do índice, rótulos e textos dos blocos foram traduzidos.
- **Permanecem em inglês** apenas os tokens de máquina: status (`todo`, `in-progress`, `done`, `blocked`, `skipped`), tipos (`build`, `you`, `review`, `security`, `fix`), chaves e valores de frontmatter, IDs, nomes de arquivos, comandos e **nomes dos blocos** (o termo canônico, sempre explicado em português).
- A fonte normativa de termos e formatos é [docs/glossario-ptbr.md](docs/glossario-ptbr.md). Seu protocolo global de `CLAUDE.md` continua valendo e complementa as regras do projeto.

## Instalação

Escolha uma forma. Instalar as duas dá todos os comandos em dobro.

### Com um comando (recomendado)

Precisa de [Node.js](https://nodejs.org). Num terminal:

```
npx skills add elielsobral/lwh-ai-coding-skills -a claude-code
```

Escolha todas as skills quando ele perguntar. Sem `-g`, as skills são instaladas só na pasta em que você está; com `-g`, para todos os projetos. Depois reinicie o Claude Code.

**Atualizar:** rode `npx skills update`. Rode `npx skills check` para ver se há uma atualização.

### Como plugin do Claude Code

No Claude Code:

```
/plugin marketplace add elielsobral/lwh-ai-coding-skills
/plugin install lwh-ai-coding@lwh
```

A segunda linha abre a página do plugin, onde você escolhe onde instalá-lo e confirma. Ela também instala o `lwh-core`, o plugin que contém `/lwh-run` e `/lwh-stop`. Depois rode `/reload-plugins`.

O Claude Code lista os comandos de um plugin com o nome do plugin na frente, como `/lwh-ai-coding:lwh-plan-app`. Digitar o nome curto, `/lwh-plan-app`, executa o mesmo comando.

**Receber atualizações automaticamente:** rode `/plugin`, abra **Marketplaces**, escolha `lwh` e ligue o auto-update.

**Atualizar à mão:** rode `/plugin marketplace update lwh`, depois `/plugin`, abra **Installed**, escolha o plugin e selecione **Update now**. A nova versão carrega na próxima sessão, ou depois de `/reload-plugins`.

### Com o fork local, para desenvolver as skills

Abra o Claude Code numa pasta vazia com as skills carregadas desta pasta, só para esta sessão:

```
claude --plugin-dir <caminho-desta-pasta>/plugins/lwh-ai-coding --plugin-dir <caminho-desta-pasta>/plugins/lwh-core
```

Depois rode `/lwh-plan-app`. Edições nas skills valem depois de `/reload-plugins` ou de um reinício.

## Começar

1. Crie uma pasta nova e vazia para o seu app.
2. Abra o Claude Code nessa pasta. Não na pasta home nem na Área de Trabalho.
3. Rode `/lwh-plan-app`, ou `/lwh-guide` para um tour curto primeiro.

Cada comando termina dizendo qual é o próximo. O `/lwh-whats-next` diz onde você está a qualquer momento.

| Comando | O que faz |
|---|---|
| `/lwh-plan-app` | Uma entrevista que transforma sua ideia em um plano escrito, no ritmo que você escolher |
| `/lwh-challenge-plan` | Procura buracos no plano e os corrige, depois de `/clear` |
| `/lwh-design` | Constrói mockups reais das telas para escolher, e depois escreve o design que a construção segue. Recomendado, não obrigatório |
| `/lwh-make-tasks` | Divide o plano em tarefas pequenas, cada uma com seus testes |
| `/lwh-run` | Conclui as tarefas: uma, algumas, um marco ou todas |
| `/lwh-stop` | Para uma execução de forma limpa. Rode numa segunda janela |
| `/lwh-security-check` | Ataca o app para achar problemas de segurança, relata como alto, médio e baixo, e corrige os que você escolher |
| `/lwh-whats-next` | Onde o projeto está, e o comando a rodar em seguida |
| `/lwh-guide` | Um tour curto e respostas a perguntas sobre as skills |

## O que uma execução precisa de você

- **Git e as ferramentas da sua stack** (como Node ou Python) instalados. O `/lwh-run` verifica e dá o comando exato para o que faltar.
- **Algumas respostas antes de começar:** até onde ir, quando pausar, as contas ou chaves que só você pode criar, e um limite de gastos para qualquer serviço pago.
- **A janela aberta e o computador acordado.** Uma execução pausa sempre que aparece um pedido de permissão. O `/lwh-run` oferece algumas regras de permissão estreitas para isso acontecer menos.
- **Tempo e uso.** Uma execução longa pode consumir uma boa parte do uso do seu plano. Você escolhe até onde cada execução vai, então comece com um marco. Mockups também levam tempo: um app com 21 telas levou 83 minutos, e é por isso que o `/lwh-design` oferece mockar só as telas principais de um app grande.

O trabalho acontece numa branch chamada `lwh/work`. Nada é enviado nem publicado. No final, a execução oferece fazer merge da branch no seu computador.

Estas skills ainda não colocam seu app online. O plano lista o que é necessário antes de usuários reais, em "Antes de ir ao ar".

## Reportar um problema

Abra uma issue em https://github.com/elielsobral/lwh-ai-coding-skills/issues e diga:

- qual comando você rodou, o que aconteceu e o que você esperava
- como instalou: com `npx skills` ou como plugin
- a sua versão do Claude Code, de `claude --version`

Nunca cole uma chave ou senha numa issue.

## Mudar as skills

- [docs/file-contract.md](docs/file-contract.md) define todo arquivo que as skills leem e escrevem. Se uma skill e o contrato divergirem, o contrato vence.
- [docs/glossario-ptbr.md](docs/glossario-ptbr.md) define termos, cabeçalhos e os tokens que permanecem em inglês. É normativo para a adaptação PT-BR.
- Toda skill é autocontida: ela lê apenas a própria pasta, para funcionar instalada sozinha com `npx skills`. Arquivos que várias skills precisam são copiados para cada uma pelos dois scripts abaixo.
- Como as skills falam com os usuários fica em `shared/house-style.md`. Edite ali, depois rode `node scripts/sync-shared.mjs` para copiar para cada skill.
- Os blocos ficam em `scripts/blocks-meta.json` (nomes em inglês, textos em português). Edite ali, depois rode `node scripts/build-blocks.mjs`, que valida cada campo e reconstrói a pasta `blocks/` de cada skill que os lê. Nunca edite essas pastas à mão.
- Antes de um lançamento, rode `node scripts/sync-shared.mjs --check`, `node scripts/build-blocks.mjs --check` e `node scripts/check-ptbr.mjs`. Depois suba a `version` no `plugin.json` de cada plugin e marque o commit.
- A branch `main` recebe apenas commits de lançamento. Usuários de plugin recebem uma mudança quando a versão muda, mas `npx skills update` pega o que estiver na `main`.

## Licença

MIT. Projeto original de Hasan Aboul Hasan; esta adaptação PT-BR mantém a licença e a atribuição original.
