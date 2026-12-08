// Constrói o índice de blocos e as cópias dentro de cada skill que os lê.
//
//   node scripts/build-blocks.mjs                       grava blocks/ em cada skill de BLOCK_SKILLS
//   node scripts/build-blocks.mjs --check               sai com 1 se alguma cópia estiver desatualizada
//   node scripts/build-blocks.mjs --from-book <book>    compara os blocos com o livro, não muda nada
//
// scripts/blocks-meta.json é a única fonte. Ele é escrito à mão, e qualquer pessoa pode editá-lo.
// Cada skill recebe a própria cópia, porque uma skill instalada sozinha (por exemplo com
// `npx skills add`) consegue ler apenas a própria pasta.
// A comparação com o livro é um passo opcional para o mantenedor: ela reporta blocos que estão no
// livro e não em blocks-meta.json, o contrário, e partes que diferem.
// Nomes de blocos permanecem em inglês (termo canônico). Os textos são em português do Brasil;
// os nomes das partes também. Por isso a comparação com o livro ignora as partes.

import { readFileSync, writeFileSync, mkdirSync, rmSync, readdirSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const skillsDir = join(root, 'plugins', 'lwh-ai-coding', 'skills');
const BLOCK_SKILLS = ['lwh-plan-app', 'lwh-challenge-plan', 'lwh-make-tasks', 'lwh-security-check'];
const outDirs = BLOCK_SKILLS.map((s) => join(skillsDir, s, 'blocks'));
const metaPath = join(root, 'scripts', 'blocks-meta.json');

const args = process.argv.slice(2);
const meta = JSON.parse(readFileSync(metaPath, 'utf8'));

// ---------- validação ----------

const STAGES = ['day-one', 'day-one-if', 'go-live', 'with-users', 'at-scale', 'any'];
const KINDS = ['checkable', 'practice', 'concept'];
const PROOFS = ['test', 'review'];
const SCOPES = ['feature', 'cross-cutting', 'setup'];
const errors = [];
const seen = new Set();

for (const part of meta.parts) {
  if (!part.name || !Array.isArray(part.blocks)) errors.push(`Uma parte precisa de um name e de uma lista blocks: ${JSON.stringify(part).slice(0, 60)}`);
  for (const b of part.blocks || []) {
    const at = `${part.name} > ${b.name}`;
    if (!b.name) errors.push(`${part.name}: um bloco não tem name`);
    if (seen.has(b.name)) errors.push(`${at}: o nome é usado duas vezes`);
    seen.add(b.name);
    for (const f of ['what', 'applies', 'stage', 'kind']) if (!b[f]) errors.push(`${at}: "${f}" está faltando`);
    if (b.stage && !STAGES.includes(b.stage)) errors.push(`${at}: stage "${b.stage}" não é um de ${STAGES.join(', ')}`);
    if (b.kind && !KINDS.includes(b.kind)) errors.push(`${at}: kind "${b.kind}" não é um de ${KINDS.join(', ')}`);
    if (b.scope && !SCOPES.includes(b.scope)) errors.push(`${at}: scope "${b.scope}" não é um de ${SCOPES.join(', ')}`);
    if (b.kind === 'concept' && b.stage !== 'any') errors.push(`${at}: um concept precisa ter stage "any"`);
    if (b.stage === 'any' && b.kind !== 'concept') errors.push(`${at}: stage "any" é só para concepts`);
    if (b.kind !== 'checkable' && b.check) errors.push(`${at}: só um bloco checkable tem "check"`);
    if (b.kind === 'checkable' && ['day-one', 'day-one-if'].includes(b.stage) && !b.check) errors.push(`${at}: um bloco checkable day-one precisa de "check"`);
    if (b.check && !PROOFS.includes(b.proof)) errors.push(`${at}: um bloco com check precisa de "proof": ${PROOFS.join(', ')}`);
    if (!b.check && b.proof) errors.push(`${at}: "proof" sem "check"`);
    for (const [k, v] of Object.entries(b)) if (typeof v === 'string' && v.includes('|')) errors.push(`${at}: "${k}" contém "|", o que quebra as tabelas`);
  }
}

if (errors.length) {
  console.error(`blocks-meta.json tem ${errors.length} problema(s):`);
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}

// ---------- opcional: comparação com o livro ----------

const fromBook = args.indexOf('--from-book');
if (fromBook !== -1) {
  const bookPath = args[fromBook + 1];
  if (!bookPath) {
    console.error('Uso: node scripts/build-blocks.mjs --from-book <caminho-do-livro.html>');
    process.exit(1);
  }
  const decode = (s) =>
    s.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"')
      .replace(/&#39;|&rsquo;|&lsquo;|&#8217;/g, "'").replace(/&nbsp;/g, ' ').replace(/&mdash;|&#8212;/g, '—').replace(/\s+/g, ' ').trim();
  const pick = (chunk, re) => { const m = chunk.match(re); return m ? decode(m[1]) : ''; };
  const book = readFileSync(bookPath, 'utf8')
    .split(/<section class="sheet bb[^"]*">/).slice(1)
    .map((c) => ({ name: pick(c, /<h1 class="title">([\s\S]*?)<\/h1>/), part: pick(c, /<span class="series">([\s\S]*?)<\/span>/) }))
    .filter((b) => b.name && b.part);
  const ours = new Set(meta.parts.flatMap((p) => p.blocks.map((b) => b.name)));
  const theirs = new Set(book.map((b) => b.name));
  const onlyBook = [...theirs].filter((n) => !ours.has(n));
  const onlyMeta = [...ours].filter((n) => !theirs.has(n));
  console.log(`Livro: ${theirs.size} blocos. blocks-meta.json: ${ours.size} blocos.`);
  if (onlyBook.length) console.log(`No livro, não em blocks-meta.json:\n  ${onlyBook.join('\n  ')}`);
  if (onlyMeta.length) console.log(`Em blocks-meta.json, não no livro:\n  ${onlyMeta.join('\n  ')}`);
  if (!onlyBook.length && !onlyMeta.length) console.log('Nenhuma diferença de nomes. As partes são comparadas só por nome de bloco, porque foram traduzidas.');
  process.exit(0);
}

// ---------- construção ----------

const slug = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/&/g, 'e').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const sentence = (s) => (/[.?!]$/.test(s) ? s : `${s}.`);

const files = new Map();
const index = [
  '# Índice de blocos',
  '',
  '<!-- Gerado por scripts/build-blocks.mjs a partir de scripts/blocks-meta.json. Edite aquele arquivo, não este. -->',
  '',
  'Todo bloco, com quando se aplica e quando começa a importar. Escolha os blocos por estas tabelas, depois abra apenas os arquivos de parte de que você precisa para as entradas completas, incluindo a verificação "Concluído quando" de cada bloco.',
  '',
  '**Estágio:** quando o bloco começa a importar.',
  '- `day-one`: todo app, desde a primeira versão.',
  '- `day-one-if`: desde a primeira versão, quando o app tem a funcionalidade em "Aplica-se quando".',
  '- `go-live`: antes de o app ser colocado na internet para usuários reais.',
  '- `with-users`: depois do lançamento, quando as pessoas o usam.',
  '- `at-scale`: com tráfego real.',
  '- `any`: um conceito, explicado quando o termo aparecer.',
  '',
  '**Tipo:** `checkable` (um teste ou um revisor consegue provar), `practice` (um jeito de trabalhar; nenhuma caixa em tarefa) ou `concept` (algo para entender; nunca vai para um plano nem vira verificação).',
  '',
  '**Prova:** como uma verificação é provada. `test` vai para uma tarefa de construção e é provada rodando um teste. `review` vai para a tarefa de revisão do marco e é julgada por um revisor novo, nunca pelo worker que construiu.',
  '',
  '**Escopo:** blocos `setup` são as caixas do T00, a tarefa que configura o projeto. Blocos `cross-cutting` valem para toda mudança: vão para a lista "Regras de toda mudança" do `CLAUDE.md` do projeto, não para tarefas individuais, e cada revisão de marco as verifica. Vazio significa que o bloco pertence às tarefas que constroem a sua funcionalidade.',
  '',
];

let count = 0;
for (const part of meta.parts) {
  const file = `${slug(part.name)}.md`;
  index.push(`## ${part.name}`, '', `Arquivo: \`${file}\``, '', '| Bloco | Aplica-se quando | Estágio | Tipo | Prova | Escopo |', '|---|---|---|---|---|---|');
  const body = [`# ${part.name}`, '', '<!-- Gerado por scripts/build-blocks.mjs a partir de scripts/blocks-meta.json. Edite aquele arquivo, não este. -->', ''];
  for (const b of part.blocks) {
    const scope = b.scope && b.scope !== 'feature' ? b.scope : '';
    index.push(`| ${b.name} | ${b.applies} | ${b.stage} | ${b.kind} | ${b.proof || ''} | ${scope} |`);
    body.push(`### ${b.name}`, `- O que é: ${sentence(b.what)}`, `- Aplica-se quando: ${sentence(b.applies)}`, `- Estágio: ${b.stage}`, `- Tipo: ${b.kind}`);
    if (scope) body.push(`- Escopo: ${scope}`);
    if (b.check) body.push(`- Prova: ${b.proof}`, `- Concluído quando: ${b.check}`);
    body.push('');
    count++;
  }
  index.push('');
  files.set(file, body.join('\n'));
}
files.set('index.md', index.join('\n'));

if (args.includes('--check')) {
  const norm = (s) => s.replace(/\r\n/g, '\n');
  let bad = false;
  for (const [i, outDir] of outDirs.entries()) {
    const existing = existsSync(outDir) ? readdirSync(outDir) : [];
    const stale = [...files].filter(([f, c]) => !existsSync(join(outDir, f)) || norm(readFileSync(join(outDir, f), 'utf8')) !== norm(c)).map(([f]) => f);
    const extra = existing.filter((f) => !files.has(f));
    if (stale.length || extra.length) {
      bad = true;
      console.log(`Desatualizado em ${BLOCK_SKILLS[i]}/blocks: ${[...stale, ...extra.map((f) => `${f} (não deveria existir)`)].join(', ')}`);
    }
  }
  if (bad) process.exit(1);
  console.log(`blocks/ está atualizado nas ${BLOCK_SKILLS.length} skills.`);
  process.exit(0);
}

for (const outDir of outDirs) {
  rmSync(outDir, { recursive: true, force: true });
  mkdirSync(outDir, { recursive: true });
  for (const [f, c] of files) writeFileSync(join(outDir, f), c);
}
console.log(`Gravados ${count} blocos em ${meta.parts.length} partes na pasta blocks/ de ${BLOCK_SKILLS.join(', ')}`);
