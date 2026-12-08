import { readdir, readFile, lstat } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const notePattern = /^\d{4}-\d{2}-\d{2}-\d{2}-\d{2}-\d{2}\.md$/;
const required = ['app.json', 'appearance.json', 'core-plugins.json', 'hotkeys.json', 'community-plugins.json'];
const allowedRuntimeFiles = new Set(['main.js', 'manifest.json', 'styles.css']);
const json = async path => JSON.parse(await readFile(join(root, path), 'utf8'));
const lock = await json('plugins.lock.json');
const allowedFiles = new Set([
  '.gitattributes', '.gitignore', 'LICENSE', 'README.md', 'CONTRIBUTING.md', 'SECURITY.md',
  'package.json', 'plugins.lock.json', 'Adjuntos/mneme.svg', '.github/workflows/check.yml',
  'tools/refresh-plugins.mjs', 'tools/validate-template.mjs',
  'docs/assets/mneme.svg', 'docs/assets/mneme-overview.png', 'docs/assets/mneme-settings.png',
  ...required.map(name => `.obsidian/${name}`),
  ...lock.plugins.flatMap(plugin => [...allowedRuntimeFiles].map(name => `.obsidian/plugins/${plugin.id}/${name}`)),
]);
assert.equal(lock.formatVersion, 1);
assert.deepEqual(lock.plugins.map(p => p.id).sort(), ['github-app-sync', 'mneme']);
assert.deepEqual(await json('.obsidian/community-plugins.json'), ['github-app-sync', 'mneme']);
assert.equal((await json('.obsidian/app.json')).defaultViewMode, 'preview');
for (const name of required) await json(`.obsidian/${name}`);

async function inspect(directory = '') {
  for (const entry of await readdir(join(root, directory), { withFileTypes: true })) {
    if (entry.name === '.git') continue;
    const path = directory ? `${directory}/${entry.name}` : entry.name;
    assert.equal((await lstat(join(root, path))).isSymbolicLink(), false, `Symlink: ${path}`);
    assert.equal(notePattern.test(entry.name), false, `El template contiene una nota personal: ${path}`);
    assert.equal(/^(?:data\.json|delivery-base\.json|device-id|workspace.*\.json|\.env(?:\..*)?|\.npmrc|credentials.*|secret(?:s)?(?:\..*)?)$/i.test(entry.name), false, `Estado privado: ${path}`);
    assert.equal(/\.(?:pem|key|p12|pfx|kdbx)$/i.test(entry.name), false, `Archivo privado: ${path}`);
    assert.equal(/^\.(?:trash|.*sync-backups)$/.test(entry.name), false, `Recuperación privada: ${path}`);
    if (entry.isDirectory()) await inspect(path);
    else assert.ok(allowedFiles.has(path), `Archivo no previsto en el template: ${path}`);
  }
}
await inspect();
assert.deepEqual((await readdir(join(root, '.obsidian'))).sort(), [...required, 'plugins'].sort());
assert.deepEqual((await readdir(join(root, '.obsidian/plugins'))).sort(), ['github-app-sync', 'mneme']);
for (const plugin of lock.plugins) {
  const folder = `.obsidian/plugins/${plugin.id}`;
  assert.deepEqual(new Set(await readdir(join(root, folder))), allowedRuntimeFiles);
  const manifest = await json(`${folder}/manifest.json`);
  assert.equal(manifest.id, plugin.id);
  assert.equal(manifest.version, plugin.version);
  assert.equal(manifest.minAppVersion, plugin.minAppVersion);
  for (const name of allowedRuntimeFiles) {
    const hash = createHash('sha256').update(await readFile(join(root, folder, name))).digest('hex');
    assert.equal(hash, plugin.sha256[name], `Artefacto distinto del lock: ${folder}/${name}`);
  }
}
console.log('Template válido: dos plugins verificados, configuración portable y sin notas ni estado privado.');
