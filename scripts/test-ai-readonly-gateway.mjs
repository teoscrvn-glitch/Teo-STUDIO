import fs from 'node:fs';
import assert from 'node:assert/strict';
const worker=fs.readFileSync(new URL('../cloudflare/worker.js',import.meta.url),'utf8');
const publicHtml=['index.html','intro.html','2.html','detail.html','product-detail-view.html','rankings.html','share.html','tenant-detail.html'];
for(const slug of ['chatgpt','claude','gemini','deepseek']) assert(worker.includes("'"+slug+"'"),`missing AI route ${slug}`);
assert(worker.includes('teoAiRender(r,e,aiSlug,aiPath)'), 'AI route dispatcher missing');
assert(worker.includes("if(!['GET','HEAD'].includes(method))"), 'AI route must reject writes');
assert(worker.includes('AI_READ_ONLY_API_NOT_AVAILABLE'), 'API allowlist missing');
assert(worker.includes("path==='/api/products'"), 'public product read endpoint missing');
assert(worker.includes("path==='/detail'||path==='/detail.html'"), 'main product detail view missing');
assert(worker.includes("path==='/tenant-detail'||path==='/tenant-detail.html'"), 'tenant detail view missing');
assert(worker.includes("path==='/rankings'||path==='/rankings.html'"), 'rankings view missing');
assert(worker.includes("p==='/llms.txt'"), 'llms discovery route missing');
assert(worker.includes("p==='/robots.txt'"), 'robots route missing');
assert(worker.includes("p==='/sitemap.xml'"), 'sitemap route missing');
for(const file of publicHtml){const html=fs.readFileSync(new URL('../frontend/'+file,import.meta.url),'utf8');assert(html.includes('teostudio-ai-fallback'),`AI discovery hint missing from ${file}`)}
console.log('PASS — AI read-only routes, restrictions, discovery hints and public page hints');
