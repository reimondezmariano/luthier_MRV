import test from 'node:test';
import assert from 'node:assert/strict';
import { read } from './helpers.mjs';

test('índice ES lista sobre-mi; índice EN lista about-me y no sobre-mi', () => {
  assert.match(read('es/blog/index.html'), /href="\/es\/blog\/sobre-mi\/"/);
  const en = read('en/blog/index.html');
  assert.match(en, /href="\/en\/blog\/about-me\/"/);
  assert.doesNotMatch(en, /sobre-mi/);
});

test('fecha formateada según idioma', () => {
  assert.match(read('es/blog/sobre-mi/index.html'), /1 de diciembre de 2026/);
  assert.match(read('en/blog/about-me/index.html'), /December 1, 2026/);
});

test('post ES enlaza a su traducción EN', () => {
  assert.match(read('es/blog/sobre-mi/index.html'), /href="\/en\/blog\/about-me\/"/);
});
