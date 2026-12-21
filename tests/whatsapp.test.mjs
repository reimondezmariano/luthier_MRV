import test from 'node:test';
import assert from 'node:assert/strict';
import { waLink } from '../src/lib/whatsapp.js';

test('waLink deja solo dígitos', () => {
  assert.equal(waLink('+49 151-234 567'), 'https://wa.me/49151234567');
});
test('waLink codifica el texto', () => {
  assert.equal(waLink('+49 1', 'Hola, violín'), 'https://wa.me/491?text=Hola%2C%20viol%C3%ADn');
});
