import assert from 'node:assert/strict';
import emotesJson from '../src/emotes.json';
import { buildKaomoji, categories, removeMarkdown } from '../src/core';

const emotes: Record<string, string[]> = emotesJson;

assert.deepEqual(categories, Object.keys(emotes));

for (const cat of categories) {
  const list = emotes[cat];
  const random = buildKaomoji(cat);
  assert.ok(random.ok && list.map(removeMarkdown).includes(random.content), `random ${cat}`);
  assert.deepEqual(buildKaomoji(cat, undefined, 1), { ok: true, content: removeMarkdown(list[0]) });
  assert.deepEqual(buildKaomoji(cat, undefined, list.length), {
    ok: true,
    content: removeMarkdown(list.at(-1)!),
  });
  assert.equal(buildKaomoji(cat, undefined, list.length + 1).ok, false);
  assert.equal(buildKaomoji(cat, undefined, 0).ok, false);
}

assert.deepEqual(buildKaomoji('  JoY ', ' hi there ', 1), {
  ok: true,
  content: `hi there ${removeMarkdown(emotes.joy[0])}`,
});
assert.equal(buildKaomoji('nope').ok, false);
assert.equal(removeMarkdown('<(￣︶￣)>'), '\\<(￣︶￣)\\>');

console.log(`ok: ${categories.length} categories`);
