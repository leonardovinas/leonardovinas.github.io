const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
function read(file) {
  const content = fs.readFileSync(path.join(root, file), 'utf8');
  assert.ok(content.trim(), 'Archivo vacío: ' + file);
  return content;
}

test('La guía, las reglas y los documentos de trabajo están disponibles', () => {
  for (const file of ['README.md', 'AGENTS.md', 'MEMORY.md', 'docs/proyecto.md',
    'docs/constitution.md', 'docs/flujo.md', 'docs/testing.md', 'docs/security.md',
    'docs/deployment.md', 'templates/bugfix/informe.md']) read(file);
});

test('La memoria apunta a una función completa y existe un modelo limpio', () => {
  const active = read('MEMORY.md').match(/Carpeta activa: (specs\/\d{3}-[a-z0-9-]+)\/?\s*$/m);
  assert.ok(active, 'Revisá la línea Carpeta activa en MEMORY.md');
  for (const folder of [active[1], 'templates/feature']) {
    for (const name of ['spec', 'plan', 'tasks', 'validation']) read(folder + '/' + name + '.md');
  }
});

test('Los enlaces locales de la documentación tienen destino', () => {
  function check(file) {
    for (const match of read(file).matchAll(/\]\(([^)]+)\)/g)) {
      const link = match[1].split('#')[0];
      if (!link || /^(https?:|mailto:)/.test(link)) continue;
      const destination = path.resolve(root, path.dirname(file), link);
      assert.ok(fs.existsSync(destination), file + ' apunta a ' + link);
    }
  }
  for (const file of ['README.md', 'CONTRIBUTING.md', 'SECURITY.md']) check(file);
  for (const folder of ['docs', 'templates', 'specs']) {
    for (const file of fs.readdirSync(path.join(root, folder), {recursive: true})) {
      if (file.endsWith('.md')) check(path.join(folder, file));
    }
  }
});

test('Los perfiles y comandos conservan su encabezado', () => {
  for (const role of ['coordinator', 'planner', 'implementer', 'reviewer']) {
    const profile = read('.opencode/agents/' + role + '.md');
    assert.match(profile, /^mode: (primary|subagent)\r?$/m);
  }
  for (const command of ['feature', 'review']) {
    for (const folder of ['.codex/prompts', '.opencode/commands']) {
      assert.match(read(folder + '/' + command + '.md'), /^description: .+/m);
    }
  }
  for (const skill of ['sdd', 'testing', 'code-review', 'debugging', 'security-review']) {
    assert.ok(read('.agents/skills/' + skill + '/SKILL.md').includes('name: ' + skill));
  }
});

test('Claude Code importa las reglas y conserva las skills compartidas', () => {
  assert.match(read('CLAUDE.md'), /^@AGENTS\.md$/m);
  const bundled = ['sdd', 'plan-cambio', 'code-review', 'debugging', 'security-review', 'testing'];
  for (const skill of bundled) {
    assert.equal(
      read('.claude/skills/' + skill + '/SKILL.md'),
      read('.agents/skills/' + skill + '/SKILL.md'),
      'Sincronizá la skill ' + skill
    );
  }
});

test('Los roles comunes tienen perfiles para Codex, Claude Code y OpenCode', () => {
  for (const role of ['planner', 'implementer', 'reviewer']) {
    assert.match(read('.codex/agents/' + role + '.toml'), new RegExp('^name = "' + role + '"\\r?$', 'm'));
    assert.match(read('.claude/agents/' + role + '.md'), new RegExp('^name: ' + role + '\\r?$', 'm'));
    assert.match(read('.opencode/agents/' + role + '.md'), /^mode: subagent\r?$/m);
  }
});

test('Las tres configuraciones ofrecen Chrome DevTools', () => {
  const codex = read('.codex/config.toml');
  const claude = JSON.parse(read('.mcp.json')).mcpServers['chrome-devtools'];
  const opencode = JSON.parse(read('opencode.json')).mcp.servers['chrome-devtools'];
  assert.match(codex, /^\[mcp_servers\.chrome-devtools\]\r?$/m);
  assert.match(codex, /--no-usage-statistics/);
  assert.ok(claude.args.includes('--no-usage-statistics'));
  assert.ok(opencode.command.includes('--no-usage-statistics'));
});

