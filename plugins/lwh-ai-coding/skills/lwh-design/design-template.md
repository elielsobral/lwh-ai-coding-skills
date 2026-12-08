# Template do design

Escreva `docs/design.md` exatamente nesta forma. Mantenha curto. Ele diz o que foi escolhido e como usar. Os valores em si estão em `docs/design/design.css`, então não copie cada valor aqui.

Mantenha todo cabeçalho exatamente como escrito aqui, em português do Brasil. As outras skills encontram as seções por estes cabeçalhos.

```markdown
# Design: <Nome do app>

## Direção
Três ou quatro linhas: como o app deve se sentir, para quem é, e por que esta aparência se encaixa nele. Termine com a única coisa que uma pessoa deve lembrar sobre a aparência.

## Referências
O que o usuário trouxe, o que foi tirado disso, e o que foi escolhido sem isso. "Nenhuma" quando o usuário não trouxe nada.

## Cores
| Nome | Para que serve |
|---|---|
| <o nome usado no design.css> | <o único trabalho dela> |

Diga quais cores carregam um significado, como um status, e não devem ser usadas para mais nada.

## Tipografia
As fontes, para que cada uma serve e o fallback. Os tamanhos de texto e o trabalho de cada um.

## Espaçamento e forma
A escala de espaçamento, o raio, as bordas e sombras, e quão densas as telas são.

## Componentes
| Componente | Mockup que o mostra | Como usá-lo |
|---|---|---|

As peças compartilhadas que mais de uma tela usa. Uma linha cada.

## Telas
| Tela | Mockup | Estados mostrados | Larguras |
|---|---|---|---|

Uma linha por tela do plano. Uma tela sem mockup próprio também é listada: em "Mockup", escreva "nenhum, segue" e o mockup mais próximo, e nomeie os componentes compartilhados a partir dos quais ela é construída.

## Palavras
Como o app fala: duas ou três linhas, com os nomes reais das ações principais.

## Faça e não faça
Até seis linhas. O que continuar fazendo, e os erros que quebrariam este design.

## Onde ficam os valores
`docs/design/design.css` guarda cada cor, tamanho e espaço como valor nomeado. O T00 os traz para os estilos do próprio app, e daí em diante os estilos do app são a fonte. Os mockups são um ponto de partida para reutilizar, não uma imagem para copiar exatamente.

## Decisões
Uma linha por decisão, com a data: o que foi escolhido, o que foi recusado, e as palavras do próprio usuário quando ele as deu.
```
