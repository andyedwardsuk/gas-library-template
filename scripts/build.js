#!/usr/bin/env node
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

function log(msg) { console.log(msg); }
function run(cmd, desc) { log(`\n${desc}...`); execSync(cmd, { stdio: 'inherit' }); }

(function main() {
  const dist = path.join(__dirname, '..', 'dist');
  if (fs.existsSync(dist)) fs.rmSync(dist, { recursive: true, force: true });
  fs.mkdirSync(dist, { recursive: true });

  // 1) Compile for GAS
  run('npx tsc -p tsconfig.gas.json', 'Building for GAS');

  // 2) Post-process compiled files
  const files = fs.readdirSync(dist).filter(f => f.endsWith('.js'));
  for (const f of files) {
    const p = path.join(dist, f);
    let c = fs.readFileSync(p, 'utf8');
    c = c.replace(/["']use strict["'];?\s*\n?/g, '');
    c = c.replace(/Object\.defineProperty\(exports,\s*"__esModule"[^)]*\);?\s*\n?/g, '');
    c = c.replace(/^export\s+\{[^}]*\};?\s*\n?/gm, '');
    c = c.replace(/^export\s+/gm, '');
    // Remove TypeScript helper declarations
    c = c.replace(/var __\w+\s*=.*?;\s*\n?/g, '');
    fs.writeFileSync(p, c);
  }

  // 3) Create single-file bundle
  const bundlePath = path.join(dist, 'LibraryBundle.js');
  const core = fs.existsSync(path.join(dist, 'core.js')) ? fs.readFileSync(path.join(dist, 'core.js'), 'utf8') : '';
  const index = fs.readFileSync(path.join(dist, 'index.js'), 'utf8');
  const version = require('../package.json').version;

  const bundle = `/**\n * GAS Library Bundle\n * Version: ${version}\n * Build: ${new Date().toISOString()}\n */\n\n// Version injection\n(globalThis || this).__LIB_VERSION__ = '${version}';\n\n// Core\n${core}\n\n// Index facade\n${index}\n`;

  fs.writeFileSync(bundlePath, bundle);
  // Remove individual compiled files to keep only bundle
  for (const f of ['core.js', 'index.js']) {
    const p = path.join(dist, f);
    if (fs.existsSync(p)) fs.unlinkSync(p);
  }
  log('\nBundle created: dist/LibraryBundle.js');
})();

