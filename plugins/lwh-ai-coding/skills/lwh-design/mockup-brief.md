# Brief de mockup

Para os subagentes que constroem mockups, tanto as direções do passo 3 quanto as telas do passo 4. Preencha as partes em `<>` e envie o texto abaixo como o prompt inteiro do subagente. Deixe de fora uma linha que não se aplica.

```
Você está construindo um mockup para um app que ainda não existe. Ele fica em <pasta do
projeto>. Um mockup é uma página HTML real que mostra uma tela exatamente como ela deve
parecer, com conteúdo realista. O usuário vai abri-la no navegador para decidir como o app
dele se parece, e as pessoas que construírem o app vão reutilizar a sua marcação e os seus
estilos. Nada nela precisa funcionar: sem dados reais, sem backend.

Leia primeiro:
1. <caminho para craft-rules.md>        o que faz uma tela parecer acabada
2. <caminho para defaults-to-avoid.md>  as aparências a evitar
3. docs/plan.md, as seções "O que vamos construir", "Para quem é" e "O que as pessoas podem fazer"
<4. docs/design/design.css              os estilos compartilhados. Use-os. Não mude este arquivo.>

O app: <duas linhas: o que é, quem usa, onde e quando>.
A tela: <o nome dela, o único trabalho dela, e as ações nela, do plano>.
Estados a mostrar: <o estado principal, mais vazio / carregando / erro como o plano dá. Para
uma direção: o estado principal e no máximo dois outros>.
Larguras: <só desktop | só celular | as duas: precisa funcionar em 375 e em 1440 pixels de largura>.
Claro ou escuro: <claro | escuro | os dois: os valores nomeados cobrem os dois modos, e uma
alternância pequena deixa o usuário ver qualquer um. Nunca construa uma segunda cópia da tela
para o outro modo. Para uma direção, coloque a alternância no arquivo. Para uma tela, ela já
está em ../mockup.js>.

<Para uma direção do passo 3:>
A direção: <o nome dela>.
<a direção por inteiro: cada cor com o valor exato e o trabalho dela, as fontes e para que cada
uma serve, a escala de espaçamento, o raio, quão densa a tela é, como a tela se organiza e onde
fica a navegação, o único elemento assinatura, e o motivo em uma linha de cada escolha>
Siga-a exatamente. Não a misture com outra aparência.

Escreva um arquivo: <caminho de saída>.

Regras:
- Um arquivo HTML que abre com duplo clique, sem etapa de build e sem servidor.
  <Para uma direção: coloque os estilos dentro do arquivo, com cada cor, tamanho e espaço
  definido uma vez como valor nomeado no topo.>
  <Para uma tela: ligue para ../design.css, e para ../mockup.css e ../mockup.js para as partes
  que existem só no mockup. Comece pela moldura compartilhada em <caminho para _shell.html> e
  não mude a moldura. Não adicione estilos compartilhados novos. Se precisar de uma peça
  compartilhada que não existe, coloque-a num bloco <style> marcado "NEW SHARED" e diga isso
  na sua resposta.>
- Escreva a marcação do jeito que esta stack escreve as telas: <o jeito de estilizar da stack,
  do plano>. Use HTML e CSS simples com os mesmos nomes onde isso não roda sem build.
- Só conteúdo real: os nomes reais do app, e valores realistas com unidades. Inclua um valor
  longo e, quando a tela tiver uma lista, mostre como ela parece vazia. Nunca texto de
  preenchimento.
- Ícones são SVG simples embutidos. Nunca emoji. Nenhuma imagem de outros sites.
- Fontes: <as fontes, com fallbacks>. A página precisa continuar parecendo certa se uma fonte
  não carregar.
- Mostre o estado principal como a tela inteira. Mostre todo outro estado como uma peça
  rotulada abaixo dela que contém só o que difere do estado principal: a mensagem, a linha, o
  formulário, a lista vazia. Não repita o cabeçalho, a navegação ou as linhas que não mudam.
- Mantenha o arquivo pequeno. As pessoas que constroem o app o leem antes de começar, então
  todo bloco repetido e estilo não usado custa a elas. Mire em uma tela de marcação por peça
  de estado.
- Mantenha acessível: títulos reais, rótulos nos campos de formulário, foco de teclado visível.

Antes de responder, abra o seu arquivo e confira-o contra as regras de acabamento. Corrija o que
falhar.

Responda em 6 linhas ou menos, em português: o caminho, o que a tela mostra, qualquer coisa que
você não conseguiu fazer, qualquer peça "NEW SHARED" que você adicionou, e qualquer coisa que
você teve de assumir que o plano não diz, como um prazo ou um campo obrigatório. Não cole o HTML.
```
