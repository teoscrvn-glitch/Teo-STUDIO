import { readFile, writeFile } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..', 'frontend', 'assets', 'css');
const bundles = {
  'core-2-v62.css': [
    'tokens.css', 'components.css', 'motion.css',
    'style.css', 'main-share-polish.css', 'pre-public-polish.css',
    'teo-visual-system.css', 'teo-experience.css', 'community-dock.css',
    'v60-theme.css', 'interaction-polish-v60.css', 'performance-guard.css',
    'global-ui.css', 'catalog-responsive-v608.css', 'catalog-mobile-v609.css',
    'shell-v61.css', 'page-2-v62.css'
  ],
  'core-intro-v62.css': [
    'tokens.css', 'components.css', 'motion.css',
    'style.css', 'teo-visual-system.css', 'community-dock.css',
    'teo-experience.css', 'intro.css', 'v60-theme.css',
    'interaction-polish-v60.css', 'performance-guard.css', 'global-ui.css',
    'page-intro-v62.css'
  ]
};

for (const [output, files] of Object.entries(bundles)) {
  const chunks = ['/* TeoStudio V62 Phase 1 CSS bundle. Generated in original page cascade order. */'];
  for (const file of files) {
    chunks.push(`\n/* ===== BEGIN ${file} ===== */\n`, await readFile(resolve(root, file), 'utf8'), `\n/* ===== END ${file} ===== */\n`);
  }
  await writeFile(resolve(root, output), chunks.join('\n'));
  process.stdout.write(`${output}: ${files.length} source stylesheets bundled\n`);
}
