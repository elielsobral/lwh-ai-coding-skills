---
name: lwh-whats-next
description: "Mostra onde um projeto lwh está (plano, desafio, design, tarefas, construção, segurança) e o único comando a rodar em seguida. Use quando o usuário perguntar o que fazer agora, ou como começar a construir um app, num projeto que tenha docs/plan.md, docs/tasks/ ou .work/, ou quando ele perguntar sobre as skills lwh."
---

# O que vem agora

Diga ao usuário onde o projeto está e o único comando a rodar agora. Leia apenas os arquivos de estado pequenos; não leia código nem corpos de tarefas.

A pasta do projeto é `${CLAUDE_PROJECT_DIR}`. Olhe só ali, nunca em outras pastas que a sessão consiga ver.

## Primeiro, uma guarda

Se nenhum de `docs/plan.md`, `docs/tasks/` ou `.work/` existir na pasta do projeto, e o usuário não tiver perguntado sobre estas skills nem sobre começar um app, diga apenas uma linha: "Não há um projeto lwh aqui. O `/lwh-guide` explica estas skills." Depois pare e continue com o que o usuário estava fazendo.

Caso contrário, leia `${CLAUDE_SKILL_DIR}/house-style.md` e siga-o.

Se a pasta do projeto for a pasta home do usuário, a Área de Trabalho, Documentos ou Downloads, diga em duas linhas que um app precisa da própria pasta, e que ele deve abrir o Claude Code lá.

## Descubra onde o projeto está

Leia a primeira linha de `.work/RUN.md` (o `state:`), o frontmatter do plano, se `docs/design.md` existe, as linhas do índice de tarefas que não estão `done`, e as três primeiras linhas de `docs/security-report.md`. Verifique nesta ordem e pare no primeiro caso que casar:

| O que você encontra | Onde ele está | Próximo comando |
|---|---|---|
| `.work/STOP` existe e o `RUN.md` diz `state: running` | Uma parada foi pedida e a execução está se encerrando | Nada. Ela para sozinha no próximo ponto limpo |
| O `RUN.md` diz `state: running` | Uma execução está rodando, ou travou | Se nenhuma janela estiver rodando, `/lwh-run` recupera e continua |
| O `RUN.md` diz `state: paused` ou `stopped` | Uma execução parou no meio | `/lwh-run` continua |
| `.work/INDEX.md` com tarefas não concluídas | Uma execução sobre a lista de tarefas do usuário está no meio | `/lwh-run` |
| Sem `docs/plan.md`, sem código | Começando de uma ideia | `/lwh-plan-app`, ou `/lwh-guide` para um tour primeiro |
| Sem `docs/plan.md`, mas há código | Um app existente sem plano | `/lwh-plan-app` (ele lê o código primeiro) |
| Plano com status `draft` | Planejado ou alterado, ainda não verificado em busca de buracos | `/clear`, depois `/lwh-challenge-plan` |
| `docs/design/` tem mockups, sem `docs/design.md` | Um design foi começado e não terminado | `/lwh-design` o retoma |
| Plano com status `challenged`, o app tem telas, sem `docs/design.md` | O plano está sólido, a aparência não está decidida | `/lwh-design` (recomendado). `/lwh-make-tasks` o pula |
| Plano com status `challenged` | O plano está sólido, ainda não dividido em tarefas | `/lwh-make-tasks` |
| Tarefas `security` todas `done`, sem relatório, ou com relatório cuja linha "Tarefas de segurança" não as nomeia | Os revisores terminaram, e nada foi corrigido ainda | `/lwh-security-check` (escreve o relatório e pergunta o que corrigir) |
| A linha "Aguardando correções" do relatório nomeia tarefas, e cada uma está `done` ou `blocked` | As correções escolhidas foram feitas | `/lwh-security-check` (atualiza o relatório) |
| Tarefas `you` com status `todo` ou `skipped` | Algo espera pelo usuário | Nomeie-as em uma linha cada, depois `/lwh-run`, que conduz as novas e uma pulada quando o usuário nomear |
| Tarefas com status `todo` ou `in-progress` | Pronto para construir, ou no meio | `/lwh-run` |
| Só tarefas `blocked` restantes | A execução travou | Nomeie-as com as notas, depois `/lwh-run`, que dá mais uma tentativa a cada uma |
| Todas as tarefas `done`, sem tarefas `security` | Construído, sem verificação de segurança | `/lwh-security-check` |
| Um relatório, e commits desde o que ele cobre que não são as próprias correções | Código novo desde a última verificação de segurança | `/lwh-security-check` |
| Tudo concluído e relatado | Terminado | Diga com clareza que estas skills não colocam o app online, e liste os blocos "Antes de ir ao ar" do plano, uma linha cada. Depois `/lwh-plan-app`, para adicionar a próxima funcionalidade |

## Diga ao usuário

Em cinco linhas ou menos:

- onde o projeto está, em palavras simples
- o próximo comando e o que ele faz
- o progresso, se houver tarefas: quantas estão prontas de quantas, e o marco atual

Se o usuário perguntar quais são os comandos, dê uma linha cada:

- **`/lwh-plan-app`:** uma entrevista que transforma a ideia em um plano escrito.
- **`/lwh-challenge-plan`:** procura buracos no plano e os corrige antes de qualquer construção.
- **`/lwh-design`:** constrói mockups para escolher e resolve a aparência do app antes da construção. Recomendado para apps com telas.
- **`/lwh-make-tasks`:** divide o plano em tarefas pequenas, cada uma com seus testes.
- **`/lwh-run`:** conclui e verifica as tarefas, quantas o usuário escolher de cada vez. Funciona com qualquer lista de tarefas.
- **`/lwh-stop`:** para uma execução de forma limpa no ponto seguro mais próximo. Rode numa segunda janela.
- **`/lwh-security-check`:** manda revisores novos atacarem o app, relata o que encontram como alto, médio e baixo, e corrige o que o usuário escolher.
- **`/lwh-guide`:** um tour curto destas skills, e respostas a perguntas sobre elas.
