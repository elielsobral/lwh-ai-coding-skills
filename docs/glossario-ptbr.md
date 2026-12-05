# Glossário PT-BR — fonte única de termos e formatos

Este arquivo define como esta adaptação para português do Brasil trata cada termo e cada formato. Ele é normativo: se uma skill, template ou o `file-contract.md` divergir daqui, **este glossário vence** e o arquivo deve ser corrigido.

## 1. Regra de idioma

- Toda comunicação com o usuário e todo conteúdo escrito em arquivos do projeto é em **português do Brasil**.
- Um pequeno conjunto de **tokens de máquina permanece em inglês**. Eles são lidos por scripts e por outras skills e nunca são traduzidos:

| Categoria | Tokens que permanecem em inglês |
|---|---|
| Status de tarefa | `todo`, `in-progress`, `done`, `blocked`, `skipped` |
| Tipo de tarefa | `build`, `you`, `review`, `security`, `fix` |
| Frontmatter do plano | chaves `status`, `app_type`, `stack`; valores `draft`, `challenged`, `tasked` |
| IDs | `T00`, `M0` e afins |
| Nomes de arquivos e pastas | `docs/plan.md`, `docs/tasks/`, `.work/`, `docs/security-report.md`, etc. |
| Comandos | `/lwh-*` |
| Nomes de blocos | permanecem em inglês (ex.: `Input validation`) |
| Estágio, tipo, prova e escopo de bloco | `day-one`, `day-one-if`, `go-live`, `with-users`, `at-scale`, `any`; `checkable`, `practice`, `concept`; `test`, `review`; `setup`, `cross-cutting` |
| Estado de execução | `state: running \| paused \| stopped \| finished` |
| Conteúdo do arquivo `.work/STOP` | `after-task`, `now` |
| Tags de decisão em `.work/DECISIONS.md` | `[technical]`, `[product]`, `[plan]` |
| Desfechos de decisão | `accepted`, `changed: <id>`, `recorded`, `noted` |
| Identificador de worker no handoff | `Worker <N>` |

Todo o restante — instruções, prosa, cabeçalhos de seção, colunas do índice, rótulos, estados de achados, níveis de segurança e textos gerados — é em português do Brasil.

## 2. Termos canônicos

| Inglês | Português nesta adaptação | Observação |
|---|---|---|
| app | app (ou "sistema", quando o contexto for sistema) | "app" é aceito no uso corrente |
| block | bloco | |
| milestone (marco M0, M1) | marco | IDs continuam `M0`, `M1` |
| task | tarefa | |
| worker | worker | termo mantido; explica-se "worker (um subagente que executa as tarefas)" na primeira menção |
| orchestrator | orquestrador | |
| handoff | handoff | explica-se "handoff (passagem de bastão)" na primeira menção |
| challenge | desafio | o comando continua `/lwh-challenge-plan` |
| plan | plano | |
| design | design | |
| mockup | mockup | |
| screen | tela | |
| check command | comando de verificação | |
| done when | pronto quando | |
| finding | achado | |
| proof | prova | "tipo de prova" |
| scope | escopo | |
| setup | configuração inicial | |
| cross-cutting | transversal | |
| pause point | ponto de pausa | |
| run | execução | o comando continua `/lwh-run` |
| branch | branch | |
| commit | commit | |
| deploy | deploy | |
| feature | funcionalidade | |
| first version | primeira versão | |
| unhappy path | caminho de erro | |
| expected failure | falha esperada | |
| spending limit / budget | limite de gastos / orçamento | |
| go live | ir ao ar | |

## 3. Cabeçalhos canônicos dos arquivos

### `docs/plan.md`

Ordem fixa (frontmatter em inglês, como na seção 1):

1. `## O que vamos construir`
2. `## Para quem é`
3. `## Primeira versão` — com `**Entra:**` e `**Fica para depois:**`
4. `## O que as pessoas podem fazer`
5. `## O que o sistema guarda`
6. `## Stack` — com a linha `Organização do código: ...`
7. `## Blocos que este projeto precisa` — tabela `| Bloco | Por que este projeto precisa | Estágio |`; depois `**Antes de ir ao ar:**` e `**Depois, quando o sistema tiver usuários:**`
8. `## Decisões técnicas`
9. `## Coisas que só você pode fazer`
10. `## Como saberemos que funciona`
11. `## Mudanças desde o último desafio`
12. `## Notas do desafio`
13. `## Perguntas em aberto`

### `docs/design.md`

1. `## Direção`
2. `## Referências`
3. `## Cores`
4. `## Tipografia`
5. `## Espaçamento e forma`
6. `## Componentes`
7. `## Telas`
8. `## Palavras`
9. `## Faça e não faça`
10. `## Onde ficam os valores`
11. `## Decisões`

### `docs/tasks/index.md`

Acima da tabela, uma linha por marco. Colunas fixas:

```
| ID  | Título                         | Marco | Tipo   | Depende de | Status | Nota |
|-----|--------------------------------|-------|--------|------------|--------|------|
| T00 | Configurar o projeto           | M0    | build  | none       | done   |      |
| T01 | Visitantes podem se cadastrar  | M1    | build  | T00        | todo   |      |
| T02 | Revisar o marco 1              | M1    | review | T01        | todo   |      |
```

### Um arquivo de tarefa

```
# T07: Usuários podem redefinir a senha

Marco: M2 · Tipo: build · Depende de: T05

## O que construir

## Blocos

## Pronto quando

## Como testar

## Design

## Precisa de você
```

Tarefas `review` usam `## O que revisar` e `## Blocos a verificar`. Tarefas `you` usam `## O que você precisa fazer` e `## O que devolver`.

### `docs/security-report.md`

Primeiras três linhas fixas (lidas pelas skills):

```
Cobre o commit: <id>
Tarefas de segurança: T53, T54, T55
Aguardando correções: none
```

- Níveis: `alta`, `média`, `baixa` (o valor `none` em "Aguardando correções" permanece em inglês).
- Estado de um achado: `aberto`, `corrigir: <id da tarefa>`, `corrigido: <id da tarefa>`, `deixado por sua escolha`.
- Seções do relatório: `## Resumo`, `## Achados`, `## O que foi testado e resistiu`, `## Observações`, `## Não testado`.

### `blocks/index.md`

Cabeçalho: `# Índice de blocos`. Colunas da tabela:

```
| Bloco | Aplica-se quando | Estágio | Tipo | Prova | Escopo |
|---|---|---|---|---|---|
```

Entradas de bloco nos arquivos de parte:

```
### Input validation
- O que é: ...
- Aplica-se quando: ...
- Estágio: day-one-if
- Tipo: checkable
- Prova: test
- Concluído quando: ...
```

Nomes de blocos permanecem em inglês (termo canônico). Os nomes das partes são traduzidos para o português; os nomes de arquivo das partes são gerados a partir do nome traduzido, sem acentos (por exemplo `Segurança · identidade` vira `seguranca-identidade.md`).

### `.work/`

- `RUN.md`: primeira linha `state: running` (ou `paused`, `stopped`, `finished`); campos em português.
- `HANDOFF.md`: primeira linha `Worker <N> · <hora>`; na revisão, `Worker <N> · <hora> · revisão`.
- `LOG.md`, `DECISIONS.md`, `REPORT.md`, `INDEX.md`: conteúdo em português; tags e desfechos de decisão como na seção 1.
- `STOP`: `after-task` ou `now`.

## 4. Como validar

`node scripts/check-ptbr.mjs` verifica este glossário: cabeçalhos canônicos presentes, cabeçalhos legados em inglês ausentes, regra de idioma no house-style e tokens de máquina intactos. Rode junto de `sync-shared.mjs --check` e `build-blocks.mjs --check`.
