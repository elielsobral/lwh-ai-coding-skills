---
name: lwh-plan-app
description: "Transforma uma ideia de app em um plano escrito e claro, por meio de uma entrevista guiada que explica cada escolha."
argument-hint: "Sua ideia, em uma ou duas frases"
disable-model-invocation: true
---

# Planeje o app

Entreviste o usuário sobre a ideia dele e escreva `docs/plan.md`. Tudo o que for construído depois segue este arquivo, então um plano vago aqui vira um app errado depois. Você não escreve código nesta etapa.

A pasta do projeto é `${CLAUDE_PROJECT_DIR}`. Leia e escreva apenas dentro dela.

Leia `${CLAUDE_SKILL_DIR}/house-style.md` primeiro e siga-o em toda mensagem.

## Verifique a pasta

Se `${CLAUDE_PROJECT_DIR}` for a pasta home do usuário, a Área de Trabalho, Documentos ou Downloads, ou contiver arquivos claramente não relacionados a um app, pare. Diga ao usuário em duas linhas que cada app precisa da própria pasta. Ofereça criar uma com o nome da ideia e peça que ele abra o Claude Code naquela pasta e rode `/lwh-plan-app` lá.

## Antes de perguntar qualquer coisa

- **Se `docs/plan.md` existir,** leia-o. O usuário está mudando o plano ou adicionando uma funcionalidade. Pergunte o que ele quer adicionar ou mudar, e entreviste apenas sobre isso. Veja "Alterar um plano" abaixo.
- **Se a pasta já tiver código,** envie um subagente para levantá-lo e relatar em 30 linhas ou menos: o que o app faz, a stack, como o código é organizado, o que funciona, o que falta. Não pergunte ao usuário o que o código responde. Escreva o que já existe no plano como está, e entreviste só sobre o que é novo: as listas da "Primeira versão" passam a descrever a próxima versão.
- **Se o usuário deu a ideia como argumento,** comece por ela. Caso contrário, peça que descreva a ideia com as próprias palavras, como texto simples, não uma pergunta de múltipla escolha.

## Escolha o ritmo

Antes da entrevista, faça uma pergunta com a ferramenta de perguntas: até onde ir. Diga em uma linha que "decida o resto" funciona a qualquer momento, qualquer que seja a opção.

- **Rápida:** cerca de 10 perguntas sobre o que mais importa. Você propõe o resto, e o usuário revisa no final.
- **Completa:** toda escolha é discutida.
- **No meu ritmo:** começa como Completa. O usuário diz "decida o resto" quando quiser.

## A entrevista

A entrevista termina quando alguém que tenha apenas o plano consegue construir o app certo sem adivinhar. No modo Rápida, as perguntas vão para o que mais muda o produto, e você decide o resto.

Pergunte em rodadas pequenas de 1 a 3 perguntas, e deixe cada resposta moldar a rodada seguinte, para uma entrevista longa nunca parecer um formulário. Quando o usuário disser "decida o resto", decida e liste no chat o que decidiu, para ele poder mudar.

Cada passo abaixo diz se acontece no chat ou numa caixa de perguntas. "Chat" significa: escreva como mensagem normal, termine com a pergunta e aguarde a resposta, como "Chat ou caixa de perguntas" no house style descreve. Nunca faça uma pergunta de caixa sobre uma lista ou um resumo que o usuário não consegue ver na caixa. Dois passos de chat curtos podem compartilhar uma mensagem, por exemplo as duas listas e as telas.

1. **A ideia.** O que é, para quem é, e a única coisa que precisa funcionar muito bem. **Chat:** repita em duas frases e pergunte se entendeu.
2. **A primeira versão.** **Chat:** proponha duas listas, o que entra na primeira versão e o que espera. Corte com firmeza. Uma primeira versão pequena que funciona ensina mais e chega mais cedo do que uma grande que não funciona. O usuário move itens entre as listas na resposta.
3. **O que as pessoas podem fazer.** **Chat:** proponha as telas e as ações em cada uma, como uma lista curta. Pergunte o que está errado ou faltando.
4. **Funcionalidades que mudam o que precisa ser construído.** Pergunte só onde a ideia deixa em aberto: as pessoas entram com login, o app recebe pagamentos, usuários enviam arquivos, o app manda e-mail, usa IA, os dados são privados de cada usuário ou compartilhados, existe uma equipe que gerencia os dados do app, itens apagados devem poder ser restaurados. **Caixa de perguntas:** pergunte como histórias pequenas, cada uma completa em si:
   > Sara apaga um projeto sem querer. Ela deveria conseguir recuperá-lo? (Isso se chama **soft delete** — exclusão reversível.)
5. **Tipo de app e stack.** **Chat:** pergunte se o usuário tem uma stack em mente e o que já usou, como pergunta aberta. Se ele sabe o que quer, use, e diga com clareza se vê um problema real de adequação. Se não sabe, explique as opções realistas em palavras simples, recomende uma com o motivo, e deixe ele escolher. Qualquer stack é permitida.
6. **Como saberemos que funciona.** **Chat:** recomende os tipos de teste que se encaixam neste app: testes de código, testes que dirigem o app real, e para apps web a verificação na largura de celular. Explique cada um em uma linha e pergunte se usa todos.

### Escolhas técnicas

O usuário também faz as escolhas técnicas: o banco de dados, como as pessoas entram, onde os arquivos ficam guardados, as bibliotecas principais, como o código é organizado. Separe-as em dois grupos.

- **Escolhas que importam para este app,** onde as opções diferem em custo, dificuldade ou no que o usuário poderá fazer depois. Leve cada uma ao usuário sozinha, numa caixa de perguntas quando couber, senão no chat:
  - Diga em uma ou duas linhas o que está sendo escolhido e por que importa para este app. Numa caixa, isso vai na própria pergunta.
  - Dê as opções, com a sua recomendação primeiro e o motivo.
  - Deixe o usuário escolher, ou discutir o quanto quiser. Quando ele devolver uma pergunta, responda no chat antes de perguntar de novo.
- **Escolhas com uma única resposta sensata para este app.** Não pergunte uma a uma. Mostre-as juntas em uma mensagem de chat, "Eis o que eu escolheria", como lista numerada com uma linha cada e o motivo. Pergunte quais números mudar, e aguarde.

Um profissional pode já saber o que quer. Siga. Um iniciante deve sair de cada escolha entendendo o que foi escolhido e por quê, que é como ele aprende a fazer a próxima sozinho.

Registre cada escolha no plano em "Decisões técnicas", com o motivo em uma linha e se o usuário a escolheu ou a deixou para você. Registre como o código será organizado em uma linha em "Stack".

### Blocos

Leia `${CLAUDE_SKILL_DIR}/blocks/index.md`. Um bloco é uma peça de construção de um app sólido, como validação de entrada ou backups.

- Escolha os blocos `checkable` cujo "Aplica-se quando" corresponde a este app.
- Blocos no estágio `day-one` e `day-one-if` vão para a tabela do plano como necessários agora.
- Blocos no estágio `go-live` que se aplicam são listados em "Antes de ir ao ar".
- Blocos no estágio `with-users` são listados como "depois". Deixe blocos `at-scale` de fora. Nunca planeje nenhum dos dois numa primeira versão.
- Blocos do tipo `practice` e `concept` nunca vão para o plano. Use uma prática quando ela ajudar o usuário a decidir algo, e um conceito para explicar um termo quando ele aparecer.
- Traga um bloco à conversa só quando ele mudar o que será construído, e então como uma história pequena com o nome e o significado em uma linha. Não apresente a lista como aula. A tabela do plano é onde a lista completa vive.

## Escreva o plano

Leia [plan-template.md](plan-template.md) e escreva `docs/plan.md` naquela forma, com status `draft`. Se alguma pergunta continuar em aberto, coloque-a em "Perguntas em aberto" em vez de adivinhar em silêncio.

Depois mostre ao usuário um resumo de 5 a 8 linhas no chat: o que está sendo construído, a primeira versão, a stack, quantos blocos ele precisa e o que só ele pode fazer. Pergunte o que mudar, e atualize o arquivo até ele ficar satisfeito.

## Alterar um plano

Quando `docs/plan.md` já existir:

- Edite apenas as seções que a mudança toca. Nunca esvazie "Notas do desafio", e nunca reescreva o plano a partir do template.
- Em "Mudanças desde o último desafio", adicione uma linha por mudança: qual seção, e o que mudou.
- Defina o status como `draft`, para a mudança ser desafiada antes de escrever as tarefas. Se a mudança for só de redação, sem novo comportamento nem comportamento diferente, mantenha o status atual e diga ao usuário por quê.

## Termine

Diga ao usuário o próximo passo: rodar `/clear` para começar uma conversa nova e depois `/lwh-challenge-plan`, que procura buracos no plano antes de qualquer construção. O começo novo importa porque o desafio deve julgar o plano escrito, não esta conversa.
