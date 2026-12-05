import { readFile, writeFile } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..', 'frontend', 'assets', 'css');
const bundles = {
  'core-home-v61.css': ['tokens.css','components.css','motion.css','page-home.css','global-ui.css','catalog-responsive-v608.css','catalog-mobile-v609.css'],
  'core-account-v61.css': ['tokens.css','components.css','motion.css','style.css','pre-public-polish.css','teo-visual-system.css','teo-experience.css','membership-commerce.css','community-dock.css','v60-theme.css','interaction-polish-v60.css','performance-guard.css','page-account.css','global-ui.css']
};
for (const [output, files] of Object.entries(bundles)) {
  const chunks = ['/* TeoStudio V61 Phase A CSS bundle. Generated in original stylesheet order. */'];
  for (const file of files) {
    chunks.push(`\n/* ===== BEGIN ${file} ===== */\n`, await readFile(resolve(root, file), 'utf8'), `\n/* ===== END ${file} ===== */\n`);
  }
  await writeFile(resolve(root, output), chunks.join('\n'));
  process.stdout.write(`${output}: ${files.length} source stylesheets bundled\n`);
}
