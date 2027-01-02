import fs from 'node:fs';
import assert from 'node:assert/strict';

const worker = fs.readFileSync('cloudflare/worker.js', 'utf8');
const start = worker.indexOf('const isProductRead=r.method===\'GET\'');
assert.notEqual(start, -1, 'Read-only admin product route gate must exist.');
const end = worker.indexOf("if(p==='/api/admin/products'&&r.method==='GET')", start);
assert.ok(end > start, 'Admin product GET handler must follow the route gate.');
const gate = worker.slice(start, end);
assert.match(gate, /r\.method==='GET'/);
assert.match(gate, /\/api\/admin\/products/);
assert.match(gate, /stats\$\/\.test\(p\)/);
assert.match(gate, /if\(!isProductRead[\s\S]*?ensureV55Schema\(e\)/);
assert.doesNotMatch(gate, /if\(p==='\/api\/admin\/products'\|\|[\s\S]*?ensureV55Schema\(e\);\s*$/);

const baseStart = worker.indexOf('async function ensureSchema');
const baseEnd = worker.indexOf('async function isAdmin', baseStart);
assert.ok(baseStart >= 0 && baseEnd > baseStart, 'Base schema function must be available.');
const base = worker.slice(baseStart, baseEnd);
for (const column of ['gallery_json','preview_video_url','free_buttons_json','sale_mode','free_link_mode','price_vnd']) {
  assert.ok(base.includes("addColumnSafe(e,'products','"+column+"'"), 'Base schema must provision '+column);
}
assert.ok(base.includes('CREATE TABLE IF NOT EXISTS view_daily'), 'Base schema must provision product stats table.');
console.log('PASS: admin product list and stats skip full tenant/V55 schema bootstrap; writes retain full schema initialization.');
