---
name: lwh-challenge-plan
description: "Testa o plano escrito em busca de buracos, peças faltando e escopo grande demais antes de qualquer construção, e então corrige o plano."
disable-model-invocation: true
---

# Desafie o plano

Encontre o que está errado em `docs/plan.md` enquanto ainda é barato corrigir, e corrija. Um buraco encontrado aqui custa poucos minutos. O mesmo buraco encontrado depois da construção custa dias.

A pasta do projeto é `${CLAUDE_PROJECT_DIR}`. Leia e escreva apenas dentro dela.

Leia `${CLAUDE_SKILL_DIR}/house-style.md` primeiro e siga-o em toda mensagem.

## Comece do zero

Você deve julgar o plano como escrito, do jeito que um construtor que nunca participou da conversa de planejamento leria. Se esta conversa for a que escreveu o plano, diga ao usuário para rodar `/clear` e depois `/lwh-challenge-plan`, e continue aqui só se ele preferir.

Leia `docs/plan.md` e `${CLAUDE_SKILL_DIR}/blocks/index.md`. Se não houver plano, diga isso, nomeie `/lwh-plan-app` e pare.

## O que revisar

- **Se "Mudanças desde o último desafio" listar mudanças,** revise só essas mudanças, mais qualquer parte do plano que elas toquem. Diga isso ao usuário em uma linha.
- **Caso contrário,** revise o plano inteiro.

## Encontre os pontos fracos primeiro

Antes de perguntar qualquer coisa, percorra o que está revisando e liste todo problema que encontrar. Procure por:

- **Pouco claro.** Um ponto onde dois construtores construiriam duas coisas diferentes.
- **Caminhos de erro.** O que acontece quando algo dá errado: entrada errada, lista vazia, sem conexão, senha esquecida, pagamento falho, arquivo grande demais.
- **Quem pode fazer o quê.** Um usuário consegue ver ou mudar as coisas de outro? Existe um administrador, e o que ele pode fazer?
- **Blocos faltando.** O app tem uma funcionalidade e um bloco que ela precisa não está no plano.
- **Escopo grande demais.** A primeira versão é grande demais, ou o plano constrói agora blocos `go-live`, `with-users` ou `at-scale`. Mova-os para as listas de depois.
- **Contradições.** Duas partes do plano que não podem ser verdadeiras ao mesmo tempo.
- **Não verificável.** Uma funcionalidade descrita de forma tão vaga que nenhum teste consegue dizer se funciona.
- **Passos humanos faltando.** Uma conta, chave ou compra que a construção vai precisar e que não está em "Coisas que só você pode fazer". Um serviço pago precisa de um limite de gastos definido pelo usuário.

## Depois classifique

- **Corrija você mesmo** só quando houver uma única resposta sensata e nenhuma escolha real: uma contradição com resolução óbvia, ou uma peça faltando que o plano claramente implica. Registre a correção em "Notas do desafio", para o usuário ver.
- **Pergunte ao usuário** tudo o que envolve uma escolha real, seja de produto ou de tecnologia. Explique o que está em jogo, recomende, e deixe ele escolher.

Não há um número fixo de perguntas. Trabalhe todos os pontos fracos, do mais sério ao menos sério. Se o usuário disser "decida o resto", decida e liste o que decidiu.

## Pergunte como pequenas histórias

Pergunte em rodadas de 1 a 3 perguntas, numa caixa de perguntas. Coloque cada uma como uma situação concreta com uma pessoa nomeada, dê as opções, e ponha sua recomendação primeiro:

> Sara digitou a senha errada cinco vezes. O que deve acontecer?

O usuário não está com o plano aberto e não vê nada além da caixa. Então cada pergunta carrega o que precisa: o que o plano diz agora, em poucas palavras, e o que dá errado. Se isso levar mais de duas ou três frases, pergunte no chat, como "Chat ou caixa de perguntas" no house style descreve.

Quando a pergunta for sobre um bloco, nomeie o bloco e dê o significado em uma linha. É aqui que o usuário aprende por que o bloco existe.

Seja direto sobre escopo. Se a primeira versão for grande demais, diga no chat: liste o que você moveria para "Fica para depois", uma linha cada, e pergunte o que o usuário quer manter. Uma lista assim não cabe numa caixa.

## Atualize o plano

Reescreva as seções afetadas de `docs/plan.md` para o plano ler como um documento limpo, não um plano com remendos por cima. Depois:

- Adicione a "Notas do desafio" o que mudou e por quê, uma linha cada, incluindo as correções que você fez.
- Esvazie "Mudanças desde o último desafio".
- Percorra "Perguntas em aberto" com o usuário. Cada uma é respondida e escrita no plano, ou movida para "Fica para depois" com o sim do usuário. Nunca apague uma pergunta só para esvaziar a lista.
- Defina o status como `challenged`.

## Termine

Diga ao usuário em poucas linhas, no chat, quantas coisas mudaram e as três que mais importam. Depois nomeie o próximo passo:

- **O app tem telas e não há `docs/design.md`:** `/lwh-design`, que constrói mockups para escolher e resolve a aparência antes da construção. Diga em uma linha que é recomendado, e que o `/lwh-make-tasks` o pula para um protótipo ou quando a lógica vem primeiro.
- **Caso contrário:** `/lwh-make-tasks`, que divide o plano em tarefas pequenas e testáveis.
