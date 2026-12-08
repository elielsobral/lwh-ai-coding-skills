// Valida a adaptação para português do Brasil.
//
//   node scripts/check-ptbr.mjs          sai com 1 se algo estiver fora do glossário
//
// Verifica:
//  - a regra de idioma no shared/house-style.md;
//  - os cabeçalhos canônicos de plano, tarefa e relatório de segurança;
//  - a ausência de cabeçalhos legados em inglês nas skills e templates;
//  - os tokens de máquina que nunca mudam (status, tipos, estados, STOP, decisões);
//  - o índice de blocos gerado.
// A sincronização de house-style e blocks é verificada por sync-shared.mjs --check e
// build-blocks.mjs --check; rode os três antes de um lançamento.

import { readFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = (p) => readFileSync(join(root, p), 'utf8');
const problems = [];
const must = (file, needle, why) => { if (!read(file).includes(needle)) problems.push(`${file}: falta ${JSON.stringify(needle)} (${why})`); };
const mustNot = (file, needle, why) => { if (read(file).includes(needle)) problems.push(`${file}: ainda contém ${JSON.stringify(needle)} (${why})`); };
const skills = [
  'plugins/lwh-ai-coding/skills/lwh-plan-app/SKILL.md',
  'plugins/lwh-ai-coding/skills/lwh-challenge-plan/SKILL.md',
  'plugins/lwh-ai-coding/skills/lwh-design/SKILL.md',
  'plugins/lwh-ai-coding/skills/lwh-make-tasks/SKILL.md',
  'plugins/lwh-ai-coding/skills/lwh-security-check/SKILL.md',
  'plugins/lwh-ai-coding/skills/lwh-whats-next/SKILL.md',
  'plugins/lwh-ai-coding/skills/lwh-guide/SKILL.md',
  'plugins/lwh-core/skills/lwh-run/SKILL.md',
  'plugins/lwh-core/skills/lwh-stop/SKILL.md',
];

// 1. Regra de idioma e glossário
must('shared/house-style.md', 'Responda **sempre em português do Brasil**', 'a regra de idioma é obrigatória');
must('shared/house-style.md', 'glossario-ptbr.md', 'o glossário é a fonte dos invariantes');
must('docs/file-contract.md', 'docs/glossario-ptbr.md', 'o contrato aponta o glossário');
if (!existsSync(join(root, 'docs/glossario-ptbr.md'))) problems.push('docs/glossario-ptbr.md não existe');

// 2. Cabeçalhos canônicos
const plan = 'plugins/lwh-ai-coding/skills/lwh-plan-app/plan-template.md';
for (const h of ['## O que vamos construir', '## Para quem é', '## Primeira versão', '## O que as pessoas podem fazer',
  '## O que o sistema guarda', '## Stack', '## Blocos que este projeto precisa', '## Decisões técnicas',
  '## Coisas que só você pode fazer', '## Como saberemos que funciona', '## Mudanças desde o último desafio',
  '## Notas do desafio', '## Perguntas em aberto']) must(plan, h, 'cabeçalho do plano');
const task = 'plugins/lwh-ai-coding/skills/lwh-make-tasks/task-template.md';
for (const h of ['| ID  | Título', 'Marco: M2 · Tipo: build · Depende de: T05', '## O que construir', '## Blocos',
  '## Pronto quando', '## Como testar', '## Design', '## Precisa de você', '## O que revisar', '## Blocos a verificar',
  '## Regras de toda mudança']) must(task, h, 'cabeçalho de tarefa');
const sec = 'plugins/lwh-ai-coding/skills/lwh-security-check/security-template.md';
for (const h of ['Cobre o commit:', 'Tarefas de segurança:', 'Aguardando correções:', '## Achados',
  'O que foi testado e resistiu', '## Não testado', 'corrigido:', 'deixado por sua escolha']) must(sec, h, 'formato de segurança');

// 3. Cabeçalhos legados em inglês nas skills e templates traduzidos
const files = [...skills,
  plan, task, sec,
  'plugins/lwh-ai-coding/skills/lwh-design/design-template.md',
  'plugins/lwh-ai-coding/skills/lwh-design/mockup-brief.md',
  'plugins/lwh-ai-coding/skills/lwh-design/critique-brief.md',
  'plugins/lwh-core/skills/lwh-run/worker-brief.md',
  'plugins/lwh-core/skills/lwh-run/review-brief.md',
];
const legacy = ['## What to build', '## Done when', '## How to test', '## Needs from you', '## What to review',
  '## Blocks to check', '## What you need to do', '## What to give back', '## Open questions', '## Technical decisions',
  '## Changed since the last challenge', '## Challenge notes', '## What we\'re building', '## Who it\'s for',
  '## First version', '## What people can do', '## What the app remembers', '## Blocks this app needs',
  '## Things only you can do', '## How we\'ll know it works'];
for (const f of files) for (const h of legacy) mustNot(f, h, 'cabeçalho legado');

// 4. Tokens de máquina
must(task, '`todo`, `in-progress`, `done`, `blocked` ou `skipped`', 'status invariantes');
must(task, '`build`, `you`, `review`, `security` ou `fix`', 'tipos invariantes');
must('plugins/lwh-core/skills/lwh-run/SKILL.md', '`state: running`', 'estado da execução');
must('plugins/lwh-core/skills/lwh-run/SKILL.md', '`state: finished`', 'estado da execução');
must('plugins/lwh-core/skills/lwh-stop/SKILL.md', '`after-task`', 'pedido de parada');
must('plugins/lwh-core/skills/lwh-stop/SKILL.md', '`now`', 'pedido de parada imediata');
must('plugins/lwh-core/skills/lwh-run/SKILL.md', '`[product]`', 'tags de decisão');
must('plugins/lwh-core/skills/lwh-run/SKILL.md', '`[technical]`', 'tags de decisão');
must('docs/glossario-ptbr.md', '`draft`, `challenged`, `tasked`', 'valores de frontmatter');

// 5. Índice de blocos gerado
const blocksIndex = 'plugins/lwh-ai-coding/skills/lwh-plan-app/blocks/index.md';
must(blocksIndex, '| Bloco | Aplica-se quando | Estágio | Tipo | Prova | Escopo |', 'colunas do índice de blocos');
must(blocksIndex, '## Planeje antes de construir', 'nome de parte traduzido');
mustNot(blocksIndex, '| Block | Applies when |', 'coluna legada em inglês');
must('plugins/lwh-ai-coding/skills/lwh-plan-app/blocks/planeje-antes-de-construir.md', '- O que é:', 'rótulos das entradas de bloco');

if (problems.length) {
  console.error(`Adaptação PT-BR com ${problems.length} problema(s):`);
  for (const p of problems) console.error(`  - ${p}`);
  process.exit(1);
}
console.log('Adaptação PT-BR validada: idioma, cabeçalhos, tokens e índice de blocos estão de acordo com docs/glossario-ptbr.md.');
