// Copia cada arquivo de shared/ para a pasta de cada skill de cada plugin.
//
//   node scripts/sync-shared.mjs           grava as cópias
//   node scripts/sync-shared.mjs --check   sai com 1 se alguma cópia estiver faltando ou desatualizada
//
// Uma skill pode ser instalada sozinha (por exemplo com `npx skills add`), e então ela lê apenas
// a própria pasta. Por isso tudo o que várias skills precisam fica uma vez em shared/ e é copiado
// para cada skill. Edite o arquivo em shared/, depois rode este script.
// Fins de linha são ignorados na comparação, para um checkout no Windows não parecer desatualizado.

import { readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const sharedDir = join(root, 'shared');
const pluginsDir = join(root, 'plugins');
const check = process.argv.includes('--check');
const norm = (s) => s.replace(/\r\n/g, '\n');
const dirsIn = (dir) => readdirSync(dir, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name);

const skillDirs = dirsIn(pluginsDir).flatMap((plugin) => {
  const skills = join(pluginsDir, plugin, 'skills');
  return existsSync(skills) ? dirsIn(skills).map((skill) => `plugins/${plugin}/skills/${skill}`) : [];
});
const files = readdirSync(sharedDir, { withFileTypes: true }).filter((d) => d.isFile()).map((d) => d.name);
let stale = 0;

for (const file of files) {
  const note = `<!-- Copiado de shared/${file} por scripts/sync-shared.mjs. Edite aquele arquivo, não este. -->\n\n`;
  const content = note + norm(readFileSync(join(sharedDir, file), 'utf8'));
  for (const skillDir of skillDirs) {
    const target = join(root, skillDir, file);
    const current = existsSync(target) ? norm(readFileSync(target, 'utf8')) : null;
    if (current === content) continue;
    stale++;
    if (check) console.log(`Desatualizado: ${skillDir}/${file}`);
    else {
      writeFileSync(target, content);
      console.log(`Gravado ${skillDir}/${file}`);
    }
  }
}

// Frontmatter que um parser YAML estrito aceita. O Claude Code lê de forma tolerante, mas
// o `npx skills` pula uma skill cujo frontmatter não faz parse, por exemplo um valor com
// ": " que não está entre aspas.
let badFrontmatter = 0;
for (const skillDir of skillDirs) {
  const name = skillDir.split('/').pop();
  const text = norm(readFileSync(join(root, skillDir, 'SKILL.md'), 'utf8'));
  const block = text.match(/^---\n([\s\S]*?)\n---\n/);
  const problems = [];
  if (!block) problems.push('sem frontmatter');
  else {
    const fields = Object.fromEntries(block[1].split('\n').map((l) => [l.slice(0, l.indexOf(':')), l.slice(l.indexOf(':') + 1).trim()]));
    if (fields.name !== name) problems.push(`name é "${fields.name}", não o nome da pasta "${name}"`);
    if (!fields.description) problems.push('sem description');
    for (const [key, value] of Object.entries(fields)) {
      if (!/^["']/.test(value) && value.includes(': ')) problems.push(`${key} tem ": " e não está entre aspas`);
    }
  }
  if (problems.length) {
    badFrontmatter++;
    console.log(`Frontmatter em ${skillDir}/SKILL.md: ${problems.join('; ')}`);
  }
}

if (badFrontmatter || (check && stale)) process.exit(1);
if (!stale) console.log(`Todos os arquivos de shared estão atualizados nas ${skillDirs.length} skills, e todo frontmatter é válido.`);
