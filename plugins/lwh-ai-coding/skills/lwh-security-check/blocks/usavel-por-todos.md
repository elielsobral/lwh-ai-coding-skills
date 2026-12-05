# Usável por todos

<!-- Gerado por scripts/build-blocks.mjs a partir de scripts/blocks-meta.json. Edite aquele arquivo, não este. -->

### Accessibility
- O que é: Fazer o app usável por todos, incluindo quem usa teclado ou leitor de tela.
- Aplica-se quando: o app tem telas.
- Estágio: day-one-if
- Tipo: checkable
- Escopo: cross-cutting
- Prova: test
- Concluído quando: Toda página funciona só com teclado, campos de formulário têm rótulos, e uma varredura automatizada de acessibilidade não reporta problemas sérios.

### Responsive design
- O que é: Fazer toda tela funcionar em todo tamanho, do celular ao desktop.
- Aplica-se quando: o app é usado em tamanhos de tela diferentes.
- Estágio: day-one-if
- Tipo: checkable
- Escopo: cross-cutting
- Prova: test
- Concluído quando: Toda tela é usável na largura de celular: nada cortado, sem rolagem lateral, botões grandes o bastante para tocar.

### Screen states
- O que é: Mostrar algo útil enquanto os dados carregam, quando não há nenhum e quando o carregamento falha.
- Aplica-se quando: o app tem telas que carregam dados.
- Estágio: day-one-if
- Tipo: checkable
- Escopo: cross-cutting
- Prova: test
- Concluído quando: Toda tela que carrega dados mostra um estado de carregamento, um estado vazio e um estado de erro. Testes forçam cada um.

### Localization
- O que é: Mostrar o app em mais de um idioma, incluindo os da direita para a esquerda onde for preciso.
- Aplica-se quando: o app precisa funcionar em mais de um idioma.
- Estágio: day-one-if
- Tipo: checkable
- Prova: test
- Concluído quando: Todo texto visível vem de arquivos de tradução. Trocar o idioma muda toda tela, incluindo o layout da direita para a esquerda onde o idioma exigir.
