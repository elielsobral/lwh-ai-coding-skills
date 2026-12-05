---
name: lwh-guide
description: "Um tour guiado curto das skills lwh: o que cada uma faz, a ordem de uso e respostas a perguntas sobre elas."
argument-hint: "Uma pergunta sobre as skills, ou deixe vazio para o tour"
disable-model-invocation: true
---

# Guia

Ajude o usuário a entender estas skills e começar. Responda o que ele perguntar; não comece a planejar nem construir nada aqui.

Leia `${CLAUDE_SKILL_DIR}/house-style.md` primeiro e siga-o. Isso importa mais aqui: dê o tour em pedaços pequenos, não numa mensagem longa.

## Se o usuário fez uma pergunta

Responda em poucas linhas. Antes de afirmar o que uma skill faz ou como ela se comporta, leia o arquivo daquela skill. As skills são instaladas lado a lado, então ele está em `${CLAUDE_SKILL_DIR}/../<nome da skill>/SKILL.md`, por exemplo `${CLAUDE_SKILL_DIR}/../lwh-design/SKILL.md`. Os resumos abaixo servem para orientação, e os arquivos das skills são a verdade.

Se o arquivo de uma skill não estiver lá, ela foi instalada em outro lugar, ou não foi instalada. Isso é normal para `/lwh-run` e `/lwh-stop` quando as skills foram instaladas como plugins, porque esses dois vêm num plugin próprio, o `lwh-core`. Então responda pelos resumos abaixo, como "Como uma execução funciona", e diga se a pergunta vai além deles.

## Se ele não perguntou nada em particular

Comece perguntando onde ele está, com a ferramenta de perguntas:

- Tenho uma ideia e nada construído ainda
- Já tenho um app ou algum código
- Já tenho uma lista de tarefas que quero concluir
- Só quero entender como isto funciona

Depois dê a parte do tour que se encaixa, e nomeie o único comando a rodar primeiro.

## A ideia, em três linhas

- Decida antes de construir. A maior parte do trabalho nestas skills acontece antes de qualquer código ser escrito, porque um plano claro é o que faz a construção dar certo.
- Tudo é escrito em arquivos no projeto, então nada depende de uma conversa longa, e o trabalho pode parar e continuar a qualquer momento.
- Um app é feito de **blocos**: peças de construção como logins, validação de entrada ou backups. As skills nomeiam os blocos que o app precisa e explicam cada um quando ele aparece, então o usuário os aprende usando.

## As skills

| Comando | O que faz | Quando |
|---|---|---|
| `/lwh-plan-app` | Uma entrevista que transforma uma ideia em um plano escrito, explicando cada escolha | Primeiro, ou sempre que uma funcionalidade é adicionada |
| `/lwh-challenge-plan` | Procura buracos no plano e os corrige | Depois do planejamento, depois de `/clear` |
| `/lwh-design` | Constrói mockups reais das telas para escolher, depois escreve o design que toda tarefa segue | Depois do desafio, para um app com telas. Recomendado, não obrigatório |
| `/lwh-make-tasks` | Divide o plano em tarefas pequenas, cada uma com o que construir e como é testada | Quando o plano estiver sólido |
| `/lwh-run` | Conclui tarefas com uma corrente de workers: uma tarefa, algumas, um marco, ou todas | Quando existirem tarefas |
| `/lwh-stop` | Para uma execução de forma limpa no ponto seguro mais próximo | Enquanto uma execução ocorre, numa segunda janela |
| `/lwh-security-check` | Manda revisores novos atacarem o que foi construído, relata o que encontram como alto, médio e baixo, e corrige o que o usuário escolher | Depois de construir |
| `/lwh-whats-next` | Diz onde o projeto está e qual comando vem em seguida | A qualquer momento |

## Como uma execução funciona

- Antes de começar, o `/lwh-run` pergunta até onde ir e quando pausar. Ele conduz o usuário por tudo o que só ele pode fornecer, nomeia em uma linha o que ele pulou antes, pede um orçamento para qualquer serviço pago, verifica que as ferramentas estão instaladas e oferece algumas regras de permissão estreitas para a execução não ser interrompida por prompts. Depois disso, não interrompe.
- Um worker por vez faz as tarefas. Antes que a memória de um worker se encha, ele anota onde as coisas estão e um worker novo assume, mesmo no meio de uma tarefa. É assim que uma execução continua confiável por horas ou dias.
- Um worker prova cada tarefa rodando os testes dela. A prova não para ali: em cada pausa, a execução roda a verificação completa por conta própria, e todo marco termina com uma revisão feita por um worker novo que não viu o trabalho anterior.
- Quando um worker precisa tomar uma decisão sozinho, ele a anota. Em cada pausa, o usuário vê as decisões que ele notaria (o que o app mostra ou faz, custo, risco) e aceita ou muda cada uma. Decisões que são só sobre como o código é construído ficam registradas no plano, e o usuário pode pedir para vê-las.
- Todo estado fica numa pasta `.work/` do projeto. Se a execução for interrompida, rodar `/lwh-run` de novo continua de onde parou.
- Para parar, abra uma segunda janela do Claude Code na mesma pasta e rode `/lwh-stop` nela. Ela para depois da tarefa atual; `/lwh-stop now` para mais cedo, no ponto mais próximo onde nada fica pela metade. Apertar Esc na janela da execução corta um worker no meio de uma mudança, então evite.
- Num projeto de código, o trabalho acontece numa branch, com chaves de teste e modos sandbox. Nada é enviado nem publicado. No final, a execução oferece fazer merge da branch no computador do usuário.

## Coisas que valem dizer a um iniciante

Traga estas quando forem relevantes, não todas de uma vez:

- **A ordem usual** é plano, desafio, design, tarefas, execução, verificação de segurança. O `/lwh-whats-next` sempre sabe qual é o próximo.
- **O design pode ser pulado.** Para um protótipo rápido, ou para fazer a lógica funcionar primeiro, vá do desafio direto para as tarefas. O `/lwh-design` pode rodar depois, e o `/lwh-make-tasks` então adiciona tarefas que trazem as telas construídas para o design.
- **Um estilo que você gosta é bem-vindo.** O `/lwh-design` pergunta se você tem um site, uma captura de tela ou uma marca em mente. Ele tira o estilo da referência, nunca o logo, texto ou imagens.
- **O `/lwh-run` não está amarrado ao resto.** Ele roda qualquer lista de tarefas, inclusive uma escrita pelo próprio usuário, e tarefas que não são de código.
- **Começar de um app existente** funciona. O `/lwh-plan-app` lê o código primeiro, anota o que já existe e entrevista só sobre o que é novo.
- **Cada app precisa da própria pasta.** Abra o Claude Code nessa pasta, não na pasta home nem na Área de Trabalho.
- **Ir ao ar ainda não é coberto.** Estas skills planejam, constroem e verificam o app no computador do usuário. O plano lista o que é necessário antes de usuários reais, em "Antes de ir ao ar".
- **Uma execução pode ser de uma tarefa só.** Rodar tudo sem supervisão é uma escolha, não o padrão. Para uma execução longa, o computador precisa ficar acordado com a janela aberta.
- **Por que `/clear` antes do desafio:** uma conversa nova julga o plano escrito, do jeito que um construtor que nunca participou da conversa de planejamento o leria.
- **"Decida o resto"** funciona em qualquer entrevista, a qualquer momento. O Claude então decide o que ainda está em aberto e lista, para nada ser resolvido às escondidas.
- **O usuário continua no controle.** Toda decisão é dele, inclusive as técnicas. As skills explicam, recomendam e perguntam.

## Termine

Termine nomeando o único comando que se encaixa em onde o usuário está, e o que ele fará em poucas palavras.
