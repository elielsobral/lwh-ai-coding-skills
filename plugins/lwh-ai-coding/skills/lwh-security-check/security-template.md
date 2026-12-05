# Formatos de tarefa de segurança, tarefa de correção e relatório

Mantenha todo cabeçalho, rótulo, nível e estado exatamente como escrito aqui, em português do Brasil. As outras skills os leem.

## Uma tarefa `security`

```markdown
# T53: Segurança: só o dono pode ligar ou desligar um dispositivo

Marco: M6 · Tipo: security · Depende de: T15

## O que revisar
A área, e o que tentar quebrar, como lista. Diga o que se aplica a este app e o que não se aplica.

## Blocos a verificar
- [ ] (<Nome do bloco>) <a verificação dele, copiada do arquivo de parte>
- ...

## Como avaliar um achado
Avalie cada achado contra este app como ele é realmente usado: <quem usa e onde ele roda, do plano>.
O que mais doeria: <a resposta do usuário>. Quem poderia tentar: <a resposta do usuário>.

- **alta:** alguém que não deveria conseguir consegue causar esse dano, ou alcançar dados privados, dinheiro ou a conta de outra pessoa, e não precisa de nada especial para isso.
- **média:** dano real, mas apenas sob uma condição especial: uma configuração deixada errada, um login que o atacante já precisa ter, sincronização exata, ou um segundo erro.
- **baixa:** endurecimento. Nenhum caminho de causar dano foi encontrado neste app.

Todo achado diz o que um atacante ganha. Uma boa prática pulada, sem nada a ganhar, é baixa no máximo. Se você não consegue dizer o que poderia dar errado, não é um achado: coloque em "Observações" em uma linha, ou deixe de fora.

## O que fazer com um achado
- **alta ou média:** escreva um teste que falha pelo motivo certo, e marque-o como falha esperada para o comando de verificação continuar passando. Depois adicione o achado em "Achados".
- **baixa:** adicione o achado em "Achados". Sem teste.
- Não crie tarefa de correção e não corrija nada. O usuário lê o relatório primeiro e escolhe o que é corrigido.
- Uma caixa em "Blocos a verificar" que não se sustenta é um achado. Marque as que se sustentam.

## Achados
Preenchido pelo revisor, do pior para o melhor. "Nenhum" quando nada foi encontrado.

### F1 · média · <um título curto que enuncia o problema>
- O que poderia acontecer: uma linha, do lado do atacante.
- O que é preciso: uma linha sobre o que o atacante precisa ter antes.
- Mostrado por: <nome do teste>, marcado como falha esperada.
- Uma correção precisa: de um a três pontos que um teste consegue provar.

### F2 · baixa · <um título curto que enuncia o problema>
- O que poderia acontecer: uma linha.
- Uma correção faria: uma linha.

## O que foi testado e resistiu
Preenchido pelo revisor: o que foi tentado e não quebrou, em poucas linhas.

## Observações
Preenchido pelo revisor: coisas vistas que não são achados, uma linha cada.

## Não testado
Preenchido pelo revisor: o que esta tarefa não cobriu.
```

- "Como avaliar um achado" e "O que fazer com um achado" vão para toda tarefa de segurança, palavra por palavra, com as três partes em `<>` preenchidas. O revisor lê apenas a tarefa.
- Quando o plano disser que o app usa as contas do próprio usuário ou controla dispositivos reais, adicione uma linha em "O que revisar": teste com fakes, ou com uma cópia descartável do app com chaves inventadas, e nunca com as chaves do arquivo env do projeto.

## Uma tarefa `fix` a partir de um achado

```markdown
# T90: <o que se sustenta depois que o achado é corrigido>

Marco: M6 · Tipo: fix · Depende de: T53

## O que construir
O achado em duas linhas: o que poderia acontecer e o que é preciso. Depois, o que se sustenta depois da correção.

## Pronto quando
- [ ] <cada ponto de "Uma correção precisa" do achado, ou de "Uma correção faria" para um achado baixo>
- [ ] A marca de falha esperada em <nome do teste> é removida, e o teste passa

## Como testar
- Testes de código: o teste do próprio achado, e os casos ao redor
```

- A tarefa depende da tarefa de segurança que encontrou o problema. A nota dela no índice diz de onde veio e o nível, por exemplo "de T53, média".
- Um achado baixo ainda não tem teste. Deixe de fora a última caixa, e diga em "Como testar": escreva o teste primeiro e veja-o falhar.

## O relatório: `docs/security-report.md`

```markdown
Cobre o commit: <id do commit>
Tarefas de segurança: T53, T54, T55
Aguardando correções: T90, T91

# Relatório de segurança

Duas ou três linhas: o que foi verificado, quando, quais partes do app, e o que o usuário disse que mais importa.

Esta verificação reduz risco. Ela não substitui uma revisão profissional de segurança, que um app que lida com dinheiro ou dados sensíveis deveria ter.

## Encontrados
Uma linha com a contagem em cada nível.

### Altos
1. **<título>.** O que poderia acontecer. O que é preciso. Recomendação: corrigir agora. Estado: <estado>.

### Médios
2. **<título>.** O que poderia acontecer. O que é preciso. Recomendação: corrigir antes de ir ao ar. Estado: <estado>.

### Baixos
3. **<título>.** O que poderia acontecer. Recomendação: deixar. Estado: <estado>.

## Observações
Coisas vistas que não são achados, uma linha cada.

## Testado
Cada área, e o que foi tentado.

## Não testado
O que esta verificação não cobriu, como a configuração de hospedagem, o site ao vivo e tudo o que precisa de uma pessoa para tentar.
```

- As três primeiras linhas mantêm exatamente esta forma. "Aguardando correções" é `none` quando nenhuma correção escolhida está aberta.
- Os achados são numerados uma vez, nos três níveis, e mantêm os números.
- Um estado é um de: `aberto`, `corrigir: <id da tarefa>`, `corrigido: <id da tarefa>`, `deixado por sua escolha`.
- Um nível sem achados diz "Nenhum encontrado."
- Uma verificação posterior adiciona as tarefas dela à linha `Tarefas de segurança`, adiciona os achados com os próximos números e avança `Cobre o commit`. Achados anteriores permanecem.
