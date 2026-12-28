import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const buildId=fs.readFileSync(path.join(root,'VERSION.txt'),'utf8').trim();
if(!/^v\d+\.\d+[a-z0-9.-]*$/i.test(buildId)) throw new Error('Invalid VERSION.txt build id');
const cacheId=buildId.match(/^v(\d+\.\d+)/i)?.[1];
if(!cacheId) throw new Error('Build id must start with vMAJOR.MINOR');
const workerPath=path.join(root,'cloudflare/worker.js');
const configPath=path.join(root,'frontend/assets/js/config.js');
function syncFile(file,transform){const before=fs.readFileSync(file,'utf8');const after=transform(before);if(process.argv.includes('--check')){if(before!==after){console.error('BUILD_ID mismatch:',path.relative(root,file));process.exitCode=1}}else if(before!==after)fs.writeFileSync(file,after)}
syncFile(workerPath,s=>s.replace(/const BUILD_VERSION='[^']*';/,`const BUILD_VERSION='${buildId}';`));
syncFile(configPath,s=>s.replace(/BUILD_VERSION:'[^']*'/,`BUILD_VERSION:'${buildId}'`));
const front=path.join(root,'frontend');
for(const name of fs.readdirSync(front)){if(!name.endsWith('.html'))continue;const file=path.join(front,name);syncFile(file,s=>{
  s=s.replace(/(<meta name="teo-(?:experience|visual|frontend)-version" content=")[^"]*(")/g,`$1${buildId}$2`);
  // Preserve explicit hotfix cache IDs newer than the base build identity.
  s=s.replace(/((?:href|src)=["'][^"']+\.(?:css|js))\?v=([^"']*)(["'])/gi,(all,prefix,existing,quote)=>{
    // Vendor library versions (for example GSAP 3.15.1 and Driver.js 1.14.0)
    // are package versions, not the application cache ID. Preserve them.
    if (/\/assets\/vendor\//i.test(prefix)) return all;
    const current=parseFloat(existing),base=parseFloat(cacheId);
    return Number.isFinite(current)&&Number.isFinite(base)&&current>base?all:`${prefix}?v=${cacheId}${quote}`;
  });
  return s;
});}
if(process.argv.includes('--check')&&process.exitCode){console.error('Run: node scripts/sync-build-id.mjs');}
else if(!process.argv.includes('--check'))console.log(`Synchronized ${buildId} / asset cache ${cacheId}`);
