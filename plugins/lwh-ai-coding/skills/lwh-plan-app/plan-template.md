# Template do plano

Escreva `docs/plan.md` exatamente nesta forma. Mantenha toda seção curta e em linguagem simples. Um construtor novo que leia apenas este arquivo deve conseguir construir o app certo.

Mantenha o frontmatter e todo cabeçalho exatamente como escrito aqui, em português do Brasil. As outras skills encontram as seções por estes cabeçalhos. Os valores de frontmatter e a marcação "(chosen by the user / ...)" original foram substituídos pelos equivalentes abaixo; as chaves e os valores de status continuam em inglês, como o `docs/glossario-ptbr.md` define.

```markdown
---
status: draft
app_type: <web, mobile, desktop, ou outro>
stack: <a stack escolhida>
---

# <Nome do app>

## O que vamos construir
Duas ou três frases, com as palavras do usuário.

## Para quem é

## Primeira versão
**Entra:**
- ...

**Fica para depois:**
- ...

## O que as pessoas podem fazer
Um subtítulo por tela, com as ações nela.

## O que o sistema guarda
As coisas que ele guarda e como se relacionam, em palavras simples. Diga quem pode ver e mudar cada coisa. Sem schema.

## Stack
A escolha, e uma linha do motivo.

Organização do código: uma linha sobre como o código é dividido, por exemplo "telas, regras de negócio e acesso a dados em pastas separadas, uma pasta por funcionalidade".

## Blocos que este projeto precisa
| Bloco | Por que este projeto precisa | Estágio |
|---|---|---|

**Antes de ir ao ar:** uma lista curta de nomes de blocos.

**Depois, quando o sistema tiver usuários:** uma lista curta de nomes de blocos.

## Decisões técnicas
- <escolha>: <motivo em uma linha> (escolhida pelo usuário / deixada ao Claude / deixada ao Claude, durante o design / deixada ao Claude, ao escrever as tarefas / deixada ao Claude, durante a construção)

## Coisas que só você pode fazer
- <conta a abrir, chave a obter, compra a fazer>, e exatamente o que é preciso dela

## Como saberemos que funciona
Os tipos de teste que se aplicam, uma linha cada.

## Mudanças desde o último desafio
Vazio, a menos que o plano tenha sido mudado depois de desafiado. Uma linha por mudança.

## Notas do desafio
Vazio até o plano ser desafiado.

## Perguntas em aberto
Precisa estar vazio antes de escrever as tarefas.
```
