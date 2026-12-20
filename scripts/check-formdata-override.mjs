import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const readJson = path => JSON.parse(readFileSync(path, 'utf8'));
const hasDomException = packages =>
  Object.keys(packages).some(path => path.endsWith('node_modules/node-domexception'));

// Resolve only the SDK's original range, without the project's override or lock.
function resolveFormData(range) {
  const cwd = mkdtempSync(join(tmpdir(), 'pic-formdata-'));
  try {
    const manifest = { private: true, dependencies: { 'formdata-node': range } };
    writeFileSync(join(cwd, 'package.json'), JSON.stringify(manifest));
    execFileSync(process.execPath, [
      process.env.npm_execpath, 'install', '--package-lock-only', '--ignore-scripts',
      '--no-audit', '--no-fund', '--prefer-online',
    ], { cwd, stdio: 'inherit' });
    return readJson(join(cwd, 'package-lock.json')).packages;
  } finally {
    rmSync(cwd, { recursive: true, force: true });
  }
}

const { overrides = {} } = readJson('package.json');
const { packages } = readJson('package-lock.json');
const sdkKeys = Object.keys(overrides).filter(key =>
  key.startsWith('cloudflare@') && overrides[key]['formdata-node']);

if (hasDomException(packages)) {
  console.error('Das Projekt-Lockfile enthält node-domexception. Prüfe den Abhängigkeitspfad mit npm explain node-domexception.');
  process.exitCode = 1;
} else if (!sdkKeys.length) {
  console.log('Kein Cloudflare-Override für formdata-node und kein node-domexception im Lockfile.');
}

for (const key of sdkKeys) {
  const sdk = Object.entries(packages).find(([path, pkg]) =>
    path.endsWith('node_modules/cloudflare') && key === `cloudflare@${pkg.version}`);
  const range = sdk?.[1].dependencies?.['formdata-node'];
  if (!range) {
    console.error(`Override für ${key} greift nicht mehr. Entferne ihn und prüfe das Lockfile.`);
    process.exitCode = 1;
    continue;
  }

  const resolved = resolveFormData(range);
  const version = resolved['node_modules/formdata-node'].version;
  console.log(`${key} ohne Override: formdata-node ${range} ergibt ${version}.`);
  if (hasDomException(resolved)) {
    console.log('Override weiterhin nötig. Die Abhängigkeit enthält node-domexception.');
  } else {
    console.error('Override kann entfallen. Entferne ihn, aktualisiere das Lockfile und prüfe npm run verify.');
    process.exitCode = 1;
  }
}
