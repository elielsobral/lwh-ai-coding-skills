# Índice de blocos

<!-- Gerado por scripts/build-blocks.mjs a partir de scripts/blocks-meta.json. Edite aquele arquivo, não este. -->

Todo bloco, com quando se aplica e quando começa a importar. Escolha os blocos por estas tabelas, depois abra apenas os arquivos de parte de que você precisa para as entradas completas, incluindo a verificação "Concluído quando" de cada bloco.

**Estágio:** quando o bloco começa a importar.
- `day-one`: todo app, desde a primeira versão.
- `day-one-if`: desde a primeira versão, quando o app tem a funcionalidade em "Aplica-se quando".
- `go-live`: antes de o app ser colocado na internet para usuários reais.
- `with-users`: depois do lançamento, quando as pessoas o usam.
- `at-scale`: com tráfego real.
- `any`: um conceito, explicado quando o termo aparecer.

**Tipo:** `checkable` (um teste ou um revisor consegue provar), `practice` (um jeito de trabalhar; nenhuma caixa em tarefa) ou `concept` (algo para entender; nunca vai para um plano nem vira verificação).

**Prova:** como uma verificação é provada. `test` vai para uma tarefa de construção e é provada rodando um teste. `review` vai para a tarefa de revisão do marco e é julgada por um revisor novo, nunca pelo worker que construiu.

**Escopo:** blocos `setup` são as caixas do T00, a tarefa que configura o projeto. Blocos `cross-cutting` valem para toda mudança: vão para a lista "Regras de toda mudança" do `CLAUDE.md` do projeto, não para tarefas individuais, e cada revisão de marco as verifica. Vazio significa que o bloco pertence às tarefas que constroem a sua funcionalidade.

## Planeje antes de construir

Arquivo: `planeje-antes-de-construir.md`

| Bloco | Aplica-se quando | Estágio | Tipo | Prova | Escopo |
|---|---|---|---|---|---|
| Plan first | todo app | day-one | practice |  |  |
| MVP | todo app | day-one | practice |  |  |

## Configure o projeto bem

Arquivo: `configure-o-projeto-bem.md`

| Bloco | Aplica-se quando | Estágio | Tipo | Prova | Escopo |
|---|---|---|---|---|---|
| Git | todo app | day-one | checkable | test | setup |
| Branches | todo app | day-one | checkable | test | setup |
| venv | o projeto usa Python | day-one-if | checkable | test | setup |
| Env vars | todo app | day-one | checkable | test | setup |
| Secrets | todo app | day-one | checkable | test | setup |

## Construa com IA

Arquivo: `construa-com-ia.md`

| Bloco | Aplica-se quando | Estágio | Tipo | Prova | Escopo |
|---|---|---|---|---|---|
| CLAUDE.md | todo app | day-one | checkable | test | setup |
| Agent memory | o termo aparece | any | concept |  |  |
| Skills | o termo aparece | any | concept |  |  |

## Mantenha o código limpo

Arquivo: `mantenha-o-codigo-limpo.md`

| Bloco | Aplica-se quando | Estágio | Tipo | Prova | Escopo |
|---|---|---|---|---|---|
| Modularity | todo app | day-one | checkable | review | cross-cutting |
| Separation | todo app | day-one | checkable | review | cross-cutting |

## Como o app se encaixa

Arquivo: `como-o-app-se-encaixa.md`

| Bloco | Aplica-se quando | Estágio | Tipo | Prova | Escopo |
|---|---|---|---|---|---|
| Frontend & backend | o termo aparece | any | concept |  |  |
| API | o termo aparece | any | concept |  |  |
| Webhooks | outro serviço precisa avisar o app quando algo acontece, como um pagamento | day-one-if | checkable | test |  |
| HTTP status codes | o app tem uma API | day-one-if | checkable | test | cross-cutting |
| Cookies | o termo aparece | any | concept |  |  |

## Na frente do seu código

Arquivo: `na-frente-do-seu-codigo.md`

| Bloco | Aplica-se quando | Estágio | Tipo | Prova | Escopo |
|---|---|---|---|---|---|
| Middleware | o termo aparece | any | concept |  |  |
| Edge front door | o app vai ao ar na internet | go-live | checkable |  |  |

## Dados: guarde bem

Arquivo: `dados-guarde-bem.md`

| Bloco | Aplica-se quando | Estágio | Tipo | Prova | Escopo |
|---|---|---|---|---|---|
| Databases | o app guarda dados | day-one-if | checkable | test |  |
| JSON | o termo aparece | any | concept |  |  |
| SQL | o termo aparece | any | concept |  |  |
| Data modeling | o app guarda dados | day-one-if | checkable | review |  |
| Migrations | o app usa um banco de dados com tabelas | day-one-if | checkable | test |  |
| Transactions | uma ação muda vários registros que precisam ficar em sincronia | day-one-if | checkable | test |  |
| NoSQL | o termo aparece | any | concept |  |  |

## Segurança · princípios

Arquivo: `seguranca-principios.md`

| Bloco | Aplica-se quando | Estágio | Tipo | Prova | Escopo |
|---|---|---|---|---|---|
| Threat modeling | o app tem logins, dinheiro ou dados privados | day-one-if | practice |  |  |
| Least privilege | o app usa chaves, usuários de banco ou contas de serviço | day-one-if | checkable | review |  |
| Secure defaults | todo app | day-one | checkable | test | cross-cutting |
| Secret rotation | o app está ao vivo e usa chaves de longa duração | with-users | checkable |  |  |

## Segurança · identidade

Arquivo: `seguranca-identidade.md`

| Bloco | Aplica-se quando | Estágio | Tipo | Prova | Escopo |
|---|---|---|---|---|---|
| Authentication | o app tem logins | day-one-if | checkable | test | cross-cutting |
| Sessions vs JWT | o termo aparece | any | concept |  |  |
| OAuth 2.1 | usuários entram com Google ou outro provedor | day-one-if | checkable | test |  |
| Magic links | usuários entram com um link por e-mail | day-one-if | checkable | test |  |
| Multi-factor auth | contas protegem dinheiro ou dados sensíveis | with-users | checkable |  |  |
| API keys | o app dá chaves aos usuários ou a outros programas | day-one-if | checkable | test |  |
| Unified principal | os chamadores chegam de mais de uma forma, como login e chave de API | with-users | checkable |  |  |
| CAPTCHA / Turnstile | formulários públicos atraem robôs | with-users | checkable |  |  |
| Hashing | o app guarda senhas | day-one-if | checkable | test |  |
| Brute force | usuários entram com senha | day-one-if | checkable | test |  |

## Segurança · acesso

Arquivo: `seguranca-acesso.md`

| Bloco | Aplica-se quando | Estágio | Tipo | Prova | Escopo |
|---|---|---|---|---|---|
| Authorization | o app tem logins | day-one-if | checkable | test | cross-cutting |
| Owner-only access | usuários têm dados privados próprios | day-one-if | checkable | test | cross-cutting |
| Role-based access | o app tem mais de um tipo de usuário, como admin e membro | day-one-if | checkable | test |  |

## Segurança · vulnerabilidades web

Arquivo: `seguranca-vulnerabilidades-web.md`

| Bloco | Aplica-se quando | Estágio | Tipo | Prova | Escopo |
|---|---|---|---|---|---|
| Input validation | o app aceita entrada de usuários ou de outros sistemas | day-one-if | checkable | test | cross-cutting |
| XSS | um app web mostra texto que usuários digitaram | day-one-if | checkable | test | cross-cutting |
| CSRF | um app web mantém usuários logados com cookies | day-one-if | checkable | test | cross-cutting |
| CORS | um frontend no navegador chama uma API em outro endereço | day-one-if | checkable | test |  |
| SSRF | o servidor busca endereços fornecidos por usuários | day-one-if | checkable | test |  |
| SQL injection | o app usa um banco SQL | day-one-if | checkable | test | cross-cutting |
| Content Security Policy | um app web vai ao ar | go-live | checkable |  |  |
| Safe user HTML | usuários podem publicar texto formatado ou HTML | day-one-if | checkable | test |  |
| Path & upload safety | usuários enviam arquivos, ou um caminho de arquivo vem da entrada do usuário | day-one-if | checkable | test |  |
| Open redirect | o app redireciona para um endereço tirado de um link, como depois do login | day-one-if | checkable | test |  |

## Segurança · dados

Arquivo: `seguranca-dados.md`

| Bloco | Aplica-se quando | Estágio | Tipo | Prova | Escopo |
|---|---|---|---|---|---|
| TLS | o app vai ao ar na internet | go-live | checkable |  |  |
| Encryption at rest | o app guarda dados altamente sensíveis | with-users | checkable |  |  |
| Secure cookies | um app web mantém usuários logados com cookies | day-one-if | checkable | test |  |
| PII minimization | o app coleta dados pessoais | day-one-if | checkable | review |  |
| Security headers | um app web vai ao ar | go-live | checkable |  |  |
| Trusted client IP | o app fica atrás de um proxy e usa o endereço do visitante | go-live | checkable |  |  |

## Segurança · abuso e privacidade

Arquivo: `seguranca-abuso-e-privacidade.md`

| Bloco | Aplica-se quando | Estágio | Tipo | Prova | Escopo |
|---|---|---|---|---|---|
| Signed device ID | o app precisa reconhecer visitantes que não têm conta | with-users | checkable |  |  |
| Honeypot | o app está ao vivo e sendo sondado | with-users | checkable |  |  |
| Audit trail | a equipe muda dados de outras pessoas, ou dinheiro se move | with-users | checkable |  |  |
| Dependency scanning | todo app | day-one | checkable | test | setup |
| Secret scanning | todo app | day-one | checkable | test | setup |
| Data retention | o app guarda dados pessoais ao longo do tempo | with-users | checkable |  |  |
| Consent management | o app rastreia visitantes onde o consentimento é exigido | go-live | checkable |  |  |

## Projete para falhas

Arquivo: `projete-para-falhas.md`

| Bloco | Aplica-se quando | Estágio | Tipo | Prova | Escopo |
|---|---|---|---|---|---|
| Design for failure | o app depende de serviços externos | day-one-if | practice |  |  |
| Bulkheads | uma parte falhando poderia derrubar o resto | at-scale | checkable |  |  |
| Redundancy | o tempo fora do ar ficou caro | at-scale | checkable |  |  |
| Error budgets | uma equipe precisa equilibrar funcionalidades novas com estabilidade | at-scale | practice |  |  |
| Chaos testing | o app roda em várias máquinas | at-scale | practice |  |  |

## Não caia

Arquivo: `nao-caia.md`

| Bloco | Aplica-se quando | Estágio | Tipo | Prova | Escopo |
|---|---|---|---|---|---|
| Timeouts | o app chama serviços externos | day-one-if | checkable | test |  |
| Retry | o app chama serviços externos | day-one-if | checkable | test |  |
| Circuit breaker | um serviço externo falha com frequência no uso real | with-users | checkable |  |  |
| Error handling | todo app | day-one | checkable | test | cross-cutting |
| Idempotency | uma ação nunca pode acontecer duas vezes, como um pagamento, um pedido ou um e-mail | day-one-if | checkable | test |  |
| Fallback | uma funcionalidade deveria continuar funcionando quando uma parte falha | with-users | checkable |  |  |
| Graceful degradation | uma funcionalidade deveria continuar funcionando quando uma parte falha | with-users | checkable |  |  |
| Free-first cascade | o app paga por chamada por dados que muitas vezes conseguiria de graça | with-users | checkable |  |  |
| Concurrency gate | pedidos pesados chegam mais rápido do que o app consegue atender | at-scale | checkable |  |  |
| Single-flight | muitos pedidos idênticos chegam ao mesmo tempo | at-scale | checkable |  |  |
| Per-host pacing | o app chama fortemente serviços externos com limite de taxa | with-users | checkable |  |  |
| Quota ledger | vários workers compartilham uma chave limitada | at-scale | checkable |  |  |
| Load shedding | o tráfego pode exceder a capacidade | at-scale | checkable |  |  |
| Degrade under quota | o app pode esgotar uma cota paga | with-users | checkable |  |  |
| Rate limiting | o app vai ao ar com endpoints públicos ou caros | go-live | checkable |  |  |

## Fique no ar: jobs, saúde e dados

Arquivo: `fique-no-ar-jobs-saude-e-dados.md`

| Bloco | Aplica-se quando | Estágio | Tipo | Prova | Escopo |
|---|---|---|---|---|---|
| Background jobs | algum trabalho que o usuário não acompanha leva mais de poucos segundos, como enviar e-mail, importar um arquivo ou montar um relatório | day-one-if | checkable | test |  |
| Dead-letter queue | jobs em segundo plano falham no uso real | with-users | checkable |  |  |
| Idempotent ingest | o app recebe mensagens de outros sistemas | day-one-if | checkable | test |  |
| Checkpoints | jobs rodam por muitos minutos | with-users | checkable |  |  |
| Health probes | o app está ao vivo e depende de serviços externos | with-users | checkable |  |  |
| Heartbeats | workers em segundo plano rodam sem supervisão | with-users | checkable |  |  |
| Race conditions | dois pedidos podem mudar a mesma coisa ao mesmo tempo, como estoque, assentos ou saldo | day-one-if | checkable | test |  |
| Optimistic locking | duas pessoas podem editar o mesmo registro | with-users | checkable |  |  |
| Backups & restore drills | o app vai ao ar com dados que vale a pena guardar | go-live | checkable |  |  |

## Desempenho · meça primeiro

Arquivo: `desempenho-meca-primeiro.md`

| Bloco | Aplica-se quando | Estágio | Tipo | Prova | Escopo |
|---|---|---|---|---|---|
| Profiling | algo está lento e a causa é desconhecida | with-users | practice |  |  |
| Latency percentiles | a velocidade precisa ser medida sob tráfego real | at-scale | practice |  |  |
| Load testing | um pico de tráfego é esperado | at-scale | practice |  |  |
| Core Web Vitals | páginas web públicas vão ao ar | go-live | checkable |  |  |
| Slow-query monitoring | o banco está sob uso real | with-users | checkable |  |  |

## Desempenho · cache

Arquivo: `desempenho-cache.md`

| Bloco | Aplica-se quando | Estágio | Tipo | Prova | Escopo |
|---|---|---|---|---|---|
| Caching | o mesmo trabalho caro se repete com frequência | with-users | checkable |  |  |
| Cache invalidation | o app faz cache de dados que mudam | with-users | checkable |  |  |
| Negative caching | buscas que não encontram nada se repetem com frequência | at-scale | checkable |  |  |
| Dynamic TTL | itens em cache ficam velhos em velocidades diferentes | at-scale | checkable |  |  |
| HTTP caching & ETags | clientes buscam as mesmas respostas repetidamente | at-scale | checkable |  |  |
| Semantic caching | muitos usuários fazem perguntas parecidas a um modelo de IA | at-scale | checkable |  |  |

## Desempenho · banco de dados

Arquivo: `desempenho-banco-de-dados.md`

| Bloco | Aplica-se quando | Estágio | Tipo | Prova | Escopo |
|---|---|---|---|---|---|
| Indexing | as tabelas cresceram e as buscas estão lentas | with-users | checkable |  |  |
| N+1 queries | listas mostram dados relacionados do banco | day-one-if | checkable | test |  |
| Query plans (EXPLAIN) | uma consulta específica está lenta | with-users | practice |  |  |
| Connection pooling | o app está ao vivo e abre muitas conexões ao banco | with-users | checkable |  |  |
| Read replicas | as leituras sobrecarregam um banco | at-scale | checkable |  |  |
| Materialized views | um relatório caro é lido com frequência | at-scale | checkable |  |  |
| Bulk operations | o app grava muitas linhas de uma vez | with-users | checkable |  |  |
| Pagination | uma lista pode ficar longa | day-one-if | checkable | test |  |

## Desempenho · concorrência

Arquivo: `desempenho-concorrencia.md`

| Bloco | Aplica-se quando | Estágio | Tipo | Prova | Escopo |
|---|---|---|---|---|---|
| Async I/O | um worker precisa atender muitas esperas de uma vez | at-scale | checkable |  |  |
| Bounded fan-out | o app roda muitas chamadas externas em paralelo | with-users | checkable |  |  |
| Debounce & throttle | a tela dispara gatilhos rápidos, como busca enquanto se digita | day-one-if | checkable | test |  |
| Pre-aggregation | contagens e totais são lentos de calcular ao vivo | at-scale | checkable |  |  |
| Load leveling | o trabalho chega em picos | at-scale | checkable |  |  |

## Desempenho · escala horizontal

Arquivo: `desempenho-escala-horizontal.md`

| Bloco | Aplica-se quando | Estágio | Tipo | Prova | Escopo |
|---|---|---|---|---|---|
| Load balancing | um servidor não basta mais | at-scale | checkable |  |  |
| Autoscaling | o tráfego sobe e desce muito | at-scale | checkable |  |  |
| Sharding | um banco não consegue mais guardar os dados | at-scale | checkable |  |  |
| CDN & edge | os usuários estão longe do servidor | with-users | checkable |  |  |

## Desempenho · frontend

Arquivo: `desempenho-frontend.md`

| Bloco | Aplica-se quando | Estágio | Tipo | Prova | Escopo |
|---|---|---|---|---|---|
| Code splitting | o primeiro carregamento da página ficou pesado | with-users | checkable |  |  |
| Image optimization | um app web com imagens vai ao ar | go-live | checkable |  |  |
| Compression | um app web vai ao ar | go-live | checkable |  |  |

## Observabilidade · sinais

Arquivo: `observabilidade-sinais.md`

| Bloco | Aplica-se quando | Estágio | Tipo | Prova | Escopo |
|---|---|---|---|---|---|
| Structured logs | todo app | day-one | checkable | review | cross-cutting |
| Error tracking | o app vai ao ar | go-live | checkable |  |  |
| Metrics | o app está ao vivo e a saúde dele precisa ser vigiada | with-users | checkable |  |  |
| Request IDs | um problema precisa ser seguido pelos logs | with-users | checkable |  |  |
| New-error alerts | o app está ao vivo | with-users | checkable |  |  |
| The four golden signals | o app está ao vivo e a saúde dele precisa ser vigiada | with-users | practice |  |  |

## Observabilidade · dashboards

Arquivo: `observabilidade-dashboards.md`

| Bloco | Aplica-se quando | Estágio | Tipo | Prova | Escopo |
|---|---|---|---|---|---|
| Per-job metrics | jobs em segundo plano rodam no uso real | with-users | checkable |  |  |
| Business metrics | o app está ao vivo | with-users | checkable |  |  |
| Uptime monitoring | o app vai ao ar | go-live | checkable |  |  |

## Observabilidade · alertas

Arquivo: `observabilidade-alertas.md`

| Bloco | Aplica-se quando | Estágio | Tipo | Prova | Escopo |
|---|---|---|---|---|---|
| Upstream probes | o app está ao vivo e depende de serviços externos | with-users | checkable |  |  |
| Actionable alerts | o app está ao vivo e envia alertas | with-users | practice |  |  |
| On-call and paging | uma equipe mantém o app rodando | at-scale | practice |  |  |
| Runbooks | o app está ao vivo e coisas já deram errado antes | with-users | practice |  |  |

## Observabilidade · custo

Arquivo: `observabilidade-custo.md`

| Bloco | Aplica-se quando | Estágio | Tipo | Prova | Escopo |
|---|---|---|---|---|---|
| Sampled logging | os logs ficaram grandes demais | at-scale | checkable |  |  |
| Upstream call log | o app chama serviços externos pagos | with-users | checkable |  |  |
| Per-request cost | cada pedido custa dinheiro real | with-users | checkable |  |  |
| Cost alerts | o app vai ao ar e usa serviços pagos por uso | go-live | checkable |  |  |

## Observabilidade · operações

Arquivo: `observabilidade-operacoes.md`

| Bloco | Aplica-se quando | Estágio | Tipo | Prova | Escopo |
|---|---|---|---|---|---|
| Feature flags | funcionalidades precisam ser ligadas sem um lançamento novo | with-users | checkable |  |  |
| Staged rollout | um lançamento ruim atingiria muitos usuários | at-scale | practice |  |  |
| Kill switch | uma funcionalidade ao vivo pode precisar ser parada rápido | with-users | checkable |  |  |

## IA · fundamentos

Arquivo: `ia-fundamentos.md`

| Bloco | Aplica-se quando | Estágio | Tipo | Prova | Escopo |
|---|---|---|---|---|---|
| Context window | o termo aparece | any | concept |  |  |
| Token counting | o termo aparece | any | concept |  |  |
| Sampling params | o termo aparece | any | concept |  |  |
| Streaming | usuários esperam na tela por uma resposta de IA | day-one-if | checkable | test |  |
| Prompt caching | o app envia o mesmo prompt longo com frequência | with-users | checkable |  |  |

## IA · ferramentas e saída

Arquivo: `ia-ferramentas-e-saida.md`

| Bloco | Aplica-se quando | Estágio | Tipo | Prova | Escopo |
|---|---|---|---|---|---|
| Tool use | o termo aparece | any | concept |  |  |
| JSON mode | o termo aparece | any | concept |  |  |
| Structured output | o código do app usa a resposta de um modelo de IA | day-one-if | checkable | test |  |
| Model selection | o app chama um modelo de IA | day-one-if | checkable | review |  |
| Non-determinism | o app chama um modelo de IA | day-one-if | checkable | review |  |
| Multimodal input | o termo aparece | any | concept |  |  |

## IA · segurança

Arquivo: `ia-seguranca.md`

| Bloco | Aplica-se quando | Estágio | Tipo | Prova | Escopo |
|---|---|---|---|---|---|
| Prompt injection | um modelo de IA lê conteúdo que o usuário dele não escreveu, ou consegue tomar ações | day-one-if | checkable | test |  |
| Jailbreak resistance | o público pode conversar com a IA do app | with-users | checkable |  |  |
| Content moderation | o público pode publicar conteúdo ou ver saída de IA | with-users | checkable |  |  |
| PII redaction | dados pessoais são enviados a um modelo de IA | day-one-if | checkable | test |  |

## IA · confiabilidade e qualidade

Arquivo: `ia-confiabilidade-e-qualidade.md`

| Bloco | Aplica-se quando | Estágio | Tipo | Prova | Escopo |
|---|---|---|---|---|---|
| Hallucinations | o termo aparece | any | concept |  |  |
| Output guardrails | a saída de IA dispara ações ou é mostrada como fato | day-one-if | checkable | test |  |
| Evals | uma funcionalidade de IA é central para o app | day-one-if | checkable | test |  |
| LLM-as-judge | a qualidade da saída de IA precisa ser avaliada em volume | with-users | checkable |  |  |
| A/B testing | há tráfego suficiente para comparar duas versões | at-scale | practice |  |  |
| LLM tracing | funcionalidades de IA rodam no uso real | with-users | checkable |  |  |

## IA · controle de custos

Arquivo: `ia-controle-de-custos.md`

| Bloco | Aplica-se quando | Estágio | Tipo | Prova | Escopo |
|---|---|---|---|---|---|
| Budget caps | o app chama um modelo de IA pago | day-one-if | checkable | test |  |
| Batch API | grandes jobs de IA podem esperar pelos resultados | with-users | checkable |  |  |
| Model routing | os custos de IA ficaram significativos | with-users | checkable |  |  |
| Unified interface | o app usa mais de um provedor de IA | with-users | checkable |  |  |

## IA · recuperação e memória

Arquivo: `ia-recuperacao-e-memoria.md`

| Bloco | Aplica-se quando | Estágio | Tipo | Prova | Escopo |
|---|---|---|---|---|---|
| Embeddings | o termo aparece | any | concept |  |  |
| Vector database | o termo aparece | any | concept |  |  |
| RAG | um modelo de IA responde a partir dos documentos do próprio app | day-one-if | checkable | test |  |
| Chunking | o termo aparece | any | concept |  |  |
| Citations | um modelo de IA responde a partir dos documentos do próprio app | day-one-if | checkable | test |  |
| Conversation memory | o app tem um chat de IA | day-one-if | checkable | test |  |
| Knowledge freshness | os documentos a partir dos quais um modelo de IA responde continuam mudando | with-users | checkable |  |  |

## IA · agentes e construir com IA

Arquivo: `ia-agentes-e-construir-com-ia.md`

| Bloco | Aplica-se quando | Estágio | Tipo | Prova | Escopo |
|---|---|---|---|---|---|
| Agent loop | o termo aparece | any | concept |  |  |
| MCP | o termo aparece | any | concept |  |  |
| Autonomy guardrails | um modelo de IA no app consegue tomar ações que mudam coisas | day-one-if | checkable | test |  |
| Context engineering | o termo aparece | any | concept |  |  |
| AI code review | todo app | day-one | practice |  |  |
| Verify with AI | todo app | day-one | practice |  |  |
| Live prompts | prompts precisam de ajuste enquanto o app está ao vivo | with-users | checkable |  |  |
| Prompt versioning | prompts mudam enquanto o app está ao vivo | with-users | checkable |  |  |
| Safe templates | usuários podem editar templates que o app preenche | with-users | checkable |  |  |

## Receba pagamentos

Arquivo: `receba-pagamentos.md`

| Bloco | Aplica-se quando | Estágio | Tipo | Prova | Escopo |
|---|---|---|---|---|---|
| Payments | o app recebe pagamentos | day-one-if | checkable | test |  |
| Webhook fulfilment | o app recebe pagamentos | day-one-if | checkable | test |  |
| Subscriptions | o app vende assinaturas | day-one-if | checkable | test |  |
| Failed payments | o app vende assinaturas | day-one-if | checkable | test |  |
| Money as cents | o app guarda ou calcula dinheiro | day-one-if | checkable | test |  |

## Funcionalidades que usuários esperam

Arquivo: `funcionalidades-que-usuarios-esperam.md`

| Bloco | Aplica-se quando | Estágio | Tipo | Prova | Escopo |
|---|---|---|---|---|---|
| File uploads | usuários enviam arquivos | day-one-if | checkable | test |  |
| Full-text search | usuários buscam o conteúdo do app | day-one-if | checkable | test |  |
| Realtime updates | mudanças precisam aparecer sem atualizar | day-one-if | checkable | test |  |
| Scheduled jobs | algum trabalho roda num relógio | day-one-if | checkable | test |  |
| Admin panel | o plano nomeia um papel de equipe ou administrador que gerencia os dados do app | day-one-if | checkable | test |  |

## Usável por todos

Arquivo: `usavel-por-todos.md`

| Bloco | Aplica-se quando | Estágio | Tipo | Prova | Escopo |
|---|---|---|---|---|---|
| Accessibility | o app tem telas | day-one-if | checkable | test | cross-cutting |
| Responsive design | o app é usado em tamanhos de tela diferentes | day-one-if | checkable | test | cross-cutting |
| Screen states | o app tem telas que carregam dados | day-one-if | checkable | test | cross-cutting |
| Localization | o app precisa funcionar em mais de um idioma | day-one-if | checkable | test |  |

## Não envie bugs

Arquivo: `nao-envie-bugs.md`

| Bloco | Aplica-se quando | Estágio | Tipo | Prova | Escopo |
|---|---|---|---|---|---|
| Environments | o app vai ao ar | go-live | checkable |  |  |
| Store times in UTC | o app guarda datas ou horas | day-one-if | checkable | test |  |
| Regression tests | todo app | day-one | checkable | review | cross-cutting |

## Acerte os detalhes

Arquivo: `acerte-os-detalhes.md`

| Bloco | Aplica-se quando | Estágio | Tipo | Prova | Escopo |
|---|---|---|---|---|---|
| Debugging with AI | todo app | day-one | practice |  |  |
| Component library | o app tem telas | day-one-if | practice |  |  |
| Guessable IDs | ids aparecem em links ou na API | day-one-if | checkable | test |  |
| Account recovery | usuários entram com senha | day-one-if | checkable | test |  |
| Soft delete | o usuário quer que itens apagados possam ser restaurados | day-one-if | checkable | test |  |

## Publique e vá ao ar

Arquivo: `publique-e-va-ao-ar.md`

| Bloco | Aplica-se quando | Estágio | Tipo | Prova | Escopo |
|---|---|---|---|---|---|
| Testing | todo app | day-one | checkable | test | cross-cutting |
| Playwright | o app tem telas | day-one-if | checkable | test | setup |
| CI/CD | o app vai ao ar | go-live | checkable |  |  |
| Domain & DNS | o app vai ao ar na internet | go-live | checkable |  |  |

## Como suas páginas aparecem

Arquivo: `como-suas-paginas-aparecem.md`

| Bloco | Aplica-se quando | Estágio | Tipo | Prova | Escopo |
|---|---|---|---|---|---|
| noindex | um app web com páginas privadas vai ao ar | go-live | checkable |  |  |
| Social preview | páginas web públicas vão ao ar | go-live | checkable |  |  |
