import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const kids=readFileSync(new URL('../app/KidsEditorial.tsx',import.meta.url),'utf8');
const editorial=readFileSync(new URL('../app/EditorialPages.tsx',import.meta.url),'utf8');
test('progress garden has image semantics for its accessible label',()=>{
 assert.match(kids,/className=\{styles\.bloomGarden\} role="img" aria-label=/);
});
test('optional visit question selector has a bilingual accessible name',()=>{
 assert.match(editorial,/<select aria-label=\{ar\?"[^"]+":"Choose an optional question"\} value=\{mentalPrompt\}/);
});
