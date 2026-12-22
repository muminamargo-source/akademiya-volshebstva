const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.join(__dirname, '..');
const story = fs.readFileSync(path.join(root, 'story.js'), 'utf8');
const backgrounds = new Map([...story.matchAll(/^(\w+) file=(assets\/\S+) scroll/gm)].map(m => [m[1], m[2]]));
let shots = 0;
for (const [, id, pos, ms] of story.matchAll(/^\s*bg (\w+) scroll=([\d.]+) transition=fade transitionMs=(\d+)/gm)) {
  assert.ok(+pos >= 0 && +pos <= 1 && +ms > 0);
  assert.ok(backgrounds.has(id) && fs.existsSync(path.join(root, backgrounds.get(id))), id);
  shots++;
}
assert.ok(shots > 0);
for (const [id, file] of backgrounds) {
  if (!file.startsWith('assets/angles/')) continue;
  const original = backgrounds.get(id.replace(/_(left|right|center)$/, ''));
  assert.ok(original && file !== original, id);
}
console.log('Проверено переходов между ракурсами', shots);
