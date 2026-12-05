import { copyFile, mkdir, readFile, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

// Build both source repositories first. Only these three explicit release files
// are read: never copy a plugin directory containing device settings or tokens.
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const definitions = [
  { id: 'mneme', repository: 'obsidian-mneme' },
  { id: 'github-app-sync', repository: 'obsidian-github-app-sync' },
];
const files = ['main.js', 'manifest.json', 'styles.css'];
const plugins = [];
for (const { id, repository } of definitions) {
  const source = resolve(root, '..', repository);
  const manifest = JSON.parse(await readFile(join(source, 'manifest.json'), 'utf8'));
  if (manifest.id !== id || !/^\d+\.\d+\.\d+$/.test(manifest.version)) {
    throw new Error(`Manifest incompatible: ${repository}`);
  }
  const target = join(root, '.obsidian', 'plugins', id);
  await mkdir(target, { recursive: true });
  const checksums = {};
  for (const file of files) {
    const bytes = await readFile(join(source, file));
    checksums[file] = createHash('sha256').update(bytes).digest('hex');
    await copyFile(join(source, file), join(target, file));
  }
  plugins.push({
    id, version: manifest.version, minAppVersion: manifest.minAppVersion,
    repository: `sangreprimitiva/${repository}`, tag: manifest.version, sha256: checksums,
  });
}
await writeFile(join(root, 'plugins.lock.json'), `${JSON.stringify({ formatVersion: 1, plugins }, null, 2)}\n`);
console.log('Plugins empaquetados desde las compilaciones locales; hashes actualizados.');
