import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const read = p => readFile(new URL('../' + p, import.meta.url), 'utf8');

test('curated directory is complete and internally consistent', async () => {
  const [raw, readme] = await Promise.all([read('resources.json'), read('README.md')]);
  const data = JSON.parse(raw);
  assert.equal(data.project, 'awesome-fiber');
  assert.match(data.scope, /fiber/i);
  assert.ok(data.resources.length >= 4);
  const urls = data.resources.map(resource => resource.url);
  assert.equal(new Set(urls).size, urls.length);
  for (const resource of data.resources) {
    assert.match(resource.url, /^https:\/\//);
    assert.ok(resource.title.length >= 3);
    assert.ok(resource.note.endsWith('.'));
    assert.match(resource.reviewed, /^\d{4}-\d{2}-\d{2}$/);
    assert.ok(readme.includes(resource.url));
  }
  for (const heading of ['## Practical exercise', '## Limitations', '## Contributing and security']) {
    assert.ok(readme.includes(heading));
  }
  for (const required of ['LICENSE', 'CONTRIBUTING.md', 'SECURITY.md', 'CODE_OF_CONDUCT.md']) {
    assert.ok((await read(required)).trim().length > 100);
  }
});
