---
name: lwh-make-tasks
description: "Divide o plano escrito em tarefas pequenas, cada uma com exatamente o que construir e como testar, agrupadas em marcos."
disable-model-invocation: true
---

# Crie as tarefas

Transforme `docs/plan.md` nos arquivos de tarefa em `docs/tasks/`. A construção segue estas tarefas exatamente, então cada uma precisa dizer o que construir e como provar que funciona. Você não escreve código nesta skill.

A pasta do projeto é `${CLAUDE_PROJECT_DIR}`. Leia e escreva apenas dentro dela.

Leia `${CLAUDE_SKILL_DIR}/house-style.md` primeiro e siga-o em toda mensagem.

## Antes de começar

- Leia `docs/plan.md`. Se não houver plano, nomeie `/lwh-plan-app` e pare.
- Se o status do plano for `draft`, diga ao usuário que ele nunca foi desafiado, ou foi mudado desde então, e recomende `/lwh-challenge-plan` primeiro. Continue só se ele escolher.
- Se "Perguntas em aberto" não estiver vazio, faça essas perguntas agora e atualize o plano.
- **O design.** Se `docs/design.md` existir, leia-o: as tarefas o seguem, como "Tarefas que seguem um design" abaixo descreve. Se não existir, o app tem telas e nenhuma tarefa foi escrita ainda, diga em duas linhas que o `/lwh-design` planeja a aparência primeiro, com mockups para escolher, e que isso evita construir telas duas vezes. É recomendado, não obrigatório: continuar sem ele é aceitável para um protótipo ou quando a lógica vem primeiro. Continue se o usuário escolher. Se `docs/design/` guardar mockups mas não houver `docs/design.md`, o design foi começado e não terminado: diga isso, e nomeie `/lwh-design`, que o retoma de onde parou.
- Leia `${CLAUDE_SKILL_DIR}/blocks/index.md`, depois só os arquivos de parte que contêm os blocos do plano e os blocos `setup`. Você precisa da verificação "Concluído quando" de cada bloco, da sua prova e do seu escopo.
- Se a pasta já tiver código, envie um subagente para levantá-lo e relatar em 30 linhas ou menos o que já existe, para você não escrever tarefas de trabalho pronto.
- Se `docs/tasks/` já tiver tarefas, você está adicionando. Mantenha todo ID existente e continue a numeração.

## Esboce a divisão

Leia [task-template.md](task-template.md) para os formatos e as regras. Em resumo:

- **Marcos.** Agrupe as tarefas em marcos. Cada marco termina com algo que o usuário consegue abrir e experimentar.
- **T00** configura o projeto. Suas caixas são as verificações "Concluído quando" de todo bloco `setup` que se aplica, copiadas como estão. Para um app que já existe, veja "T00 para um app existente" no template.
- **Fatias.** Cada tarefa `build` entrega uma coisa que funciona de ponta a ponta, da tela até o dado guardado. Nunca uma tarefa como "construir todas as tabelas do banco".
- **Pequena.** Mantenha cada tarefa em uma fatia que o usuário entende, com algumas caixas e mais ou menos o tamanho de um commit. Tarefas pequenas são mais fáceis de verificar e revisar, uma falha custa menos, e o índice mostra progresso real. Uma tarefa pode passar por vários workers, que fazem handoff entre si: isso é normal, não motivo para dividir.
- **Ordem.** Dê a cada tarefa as tarefas das quais ela depende. Coloque o trabalho mais arriscado ou incerto primeiro, quando mudar de rumo é barato.
- **Blocos viram verificações, pela prova:**
  - `test`: a verificação vira uma caixa em cada tarefa que constrói a funcionalidade do bloco. Copie o texto. Uma tarefa precisa se sustentar sozinha, porque quem a executa lê só a tarefa, não os arquivos de blocos.
  - `review`: a verificação vai para a tarefa de revisão do marco, em "Blocos a verificar". O worker que constrói o código nunca a marca.
  - Blocos `practice` e `concept` nunca viram caixas.
- **Blocos transversais viram regras do projeto.** Blocos com escopo `cross-cutting` que se aplicam a este app não são copiados em tarefas individuais. Escreva as verificações deles, uma linha cada, numa seção "Regras de toda mudança" do `CLAUDE.md`, que todo worker lê primeiro. Crie o `CLAUDE.md` só com essa seção e um link para `docs/plan.md` se ele ainda não existir; o T00 adiciona o comando de verificação. Mantenha a lista limitada aos blocos que este app precisa.
- **Tarefas `you`.** Todo item de "Coisas que só você pode fazer" vira uma tarefa `you`, e as tarefas que precisam dele dependem dela. Um serviço pago ganha um passo para definir um limite de gastos no dashboard do provedor.
- **Tarefas `review`.** Termine todo marco com uma tarefa de revisão. Ela confere o trabalho do marco contra o plano, contra toda regra do `CLAUDE.md` e contra as verificações `review` do marco. Um marco que toca logins, dinheiro ou dados privados também ganha "tente quebrar" na revisão. Termine o último marco com uma revisão do app inteiro contra o plano.

## Tarefas que seguem um design

Só quando `docs/design.md` existir:

- **O T00** ganha duas caixas: os valores nomeados de `docs/design/design.css` são trazidos para os estilos do próprio app, e o layout de página que todas as telas compartilham está no lugar.
- **Componentes compartilhados** da tabela "Componentes" são construídos na primeira tarefa cuja tela os precisa, e essa tarefa diz isso na seção "Design". Tarefas posteriores os reutilizam.
- **Toda tarefa que constrói uma tela** ganha uma seção "Design" nomeando o arquivo do seu mockup, como o template mostra. Para uma tela sem mockup próprio, a seção nomeia o mockup que ela segue, da tabela "Telas", e os componentes compartilhados a partir dos quais construí-la.
- **`CLAUDE.md`** ganha mais uma linha em "Regras de toda mudança": a regra de Design do template.
- **Se telas já foram construídas antes de o design existir,** adicione tarefas que as tragam para ele: uma para os estilos e componentes compartilhados, depois uma por tela ou por marco. Nada mais depende delas.

Existindo ou não um design, toda revisão de marco de um app com telas ganha a caixa "Telas" do template da tarefa de revisão. Ela verifica as telas que foram realmente construídas, num navegador. Não as compara com os mockups.

## Confira com o usuário

Mostre os marcos numa mensagem de chat, como lista numerada: uma linha cada, com o que o usuário poderá experimentar no final e o número de tarefas. Não liste cada tarefa. Explique em uma linha o que é um marco, na primeira vez que usar a palavra.

Termine a mesma mensagem perguntando se a ordem parece certa e se falta algo, e aguarde a resposta. Não pergunte isso numa caixa de perguntas: o usuário não consegue ver os marcos de lá. Ajuste até ele concordar.

### O que as tarefas decidiram

Escrever as tarefas mostra onde o plano para antes do que um construtor precisa: quem muda uma configuração, qual é um limite, o que acontece num caso que ninguém nomeou.

- Quando houver uma única resposta sensata, decida. Liste essas decisões na mesma mensagem dos marcos, como lista numerada, "O que eu decidi que o plano não diz".
- Quando for uma escolha real, pergunte, do jeito que uma pergunta em aberto é feita.
- Depois que o usuário viu a lista e não objetou, escreva cada decisão em `docs/plan.md`, na parte que ela muda, e adicione uma linha em "Decisões técnicas" marcada "(deixado ao Claude, ao escrever as tarefas)". Mude qualquer uma a que o usuário se oponha antes de escrever os arquivos.

Uma decisão que vive só numa tarefa se perde: as revisões conferem a construção contra o plano.

## Escreva os arquivos

Escreva um arquivo por tarefa, `docs/tasks/index.md`, e a seção "Regras de toda mudança" no `CLAUDE.md`, como o template mostra. Defina o status do plano como `tasked`.

## Verificação de prontidão

Antes de terminar, confirme tudo isto e corrija o que falhar:

- Toda tarefa `build` tem uma lista "Pronto quando" e uma seção "Como testar".
- Toda dependência aponta para uma tarefa que existe, e nada depende de si mesmo em círculo.
- Todo item de "Coisas que só você pode fazer" tem uma tarefa `you`.
- Todo bloco `checkable` que o plano precisa agora está numa tarefa, numa tarefa de revisão ou nas regras do `CLAUDE.md`.
- Todo marco termina com uma tarefa de revisão.
- "Perguntas em aberto" do plano está vazio.

## Termine

Diga ao usuário quantas tarefas e marcos existem, e o que ele precisa fazer sozinho antes de uma construção. Depois nomeie o próximo passo: `/lwh-run`. Mencione que ele escolhe até onde cada execução vai: uma tarefa, algumas, um marco, ou todas.
