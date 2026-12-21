import test from 'node:test';
import assert from 'node:assert/strict';
import { read, exists } from './helpers.mjs';

for (const [lang, other] of [['es','en'],['en','es']]) {
  test(`inicio ${lang} existe con WhatsApp y enlace a ${other}`, () => {
    assert.ok(exists(`${lang}/index.html`));
    const html = read(`${lang}/index.html`);
    assert.match(html, /href="https:\/\/wa\.me\//);
    assert.match(html, new RegExp(`href="/${other}/"`));
  });
}
test('raíz redirige a /es/', () => {
  assert.match(read('index.html'), /\/es\//);
});
