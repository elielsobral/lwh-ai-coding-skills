---
name: lwh-stop
description: "Para um /lwh-run em execução de forma limpa no ponto seguro mais próximo, para nada ficar pela metade e a execução poder ser retomada depois."
argument-hint: "Deixe vazio para parar depois da tarefa atual, ou diga 'now' para parar mais cedo"
disable-model-invocation: true
---

# Pare a execução

O usuário quer que um `/lwh-run` em execução pare. Seu trabalho é pedir uma parada limpa, não cortar nada. Um worker morto no meio de uma tarefa pode deixar trabalho meio aplicado; um worker que recebe o pedido de parar termina ou estaciona o trabalho primeiro.

A pasta do projeto é `${CLAUDE_PROJECT_DIR}`. Procure a execução só ali, nunca em outra pasta que esta sessão consiga ver.

Leia `${CLAUDE_SKILL_DIR}/house-style.md` primeiro e siga-o.

## 1. Verifique se há uma execução

Leia a primeira linha de `.work/RUN.md`.

- **Sem `.work/RUN.md`:** diga ao usuário em uma linha que nenhuma execução foi encontrada nesta pasta, e pare.
- **`state: finished`, `paused` ou `stopped`:** nada está rodando. Diga isso em uma linha, e que `/lwh-run` começa ou retoma. Não escreva um pedido de parada.
- **`state: running`:** siga.

## 2. Escreva o pedido de parada

Escreva o arquivo `.work/STOP` com uma palavra na primeira linha, e o motivo do usuário na segunda, se ele deu um:

- `after-task` (o padrão): o worker termina a tarefa em que está e então para. Nada fica pela metade.
- `now`: quando o usuário disse "now", ou pediu para parar o quanto antes. O worker leva a tarefa atual ao ponto limpo mais próximo, salva-a como inacabada e para.

O worker em execução e o orquestrador procuram este arquivo. Não pare, mate nem envie mensagem a um worker de nenhuma outra forma, e não mude nenhum outro arquivo.

## 3. Depois, dependendo de onde você está

**Se esta sessão é a que está rodando o `/lwh-run`,** você é o orquestrador. Siga "Quando o usuário pedir para parar" naquela skill: não despache nada novo, espere o worker em execução retornar, verifique, atualize o relatório, defina `state: stopped`, apague `.work/STOP`, e diga ao usuário onde as coisas estão.

**Se esta é uma sessão diferente,** você só deixa o pedido. Diga ao usuário em poucas linhas:

- O pedido de parada foi colocado. A execução para sozinha no próximo ponto limpo.
- Com `after-task`, isso é quando a tarefa atual terminar, o que pode levar um tempo. Com `now`, é mais cedo.
- Mantenha a janela da execução aberta até ela dizer que parou. Não aperte Esc lá.
- Rodar `/lwh-run` de novo mais tarde continua de onde parou.

## Se ele mudar de ideia

Se ele quiser que a execução continue afinal, e o `.work/STOP` ainda estiver lá, apague o arquivo e diga que o pedido foi retirado. Se o arquivo já tiver sumido, a execução agiu sobre ele: `/lwh-run` a retoma.
