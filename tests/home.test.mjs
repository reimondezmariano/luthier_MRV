import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { read } from './helpers.mjs';

const site = JSON.parse(fs.readFileSync('src/data/site.json', 'utf8'));

test('inicio muestra hero, últimos proyectos y último post', () => {
  const html = read('es/index.html');
  assert.match(html, /class="hero"/);
  assert.equal((html.match(/data-tipo=/g) || []).length, 3);
  assert.match(html, /href="\/es\/blog\/sobre-mi\/"/);
});

test('contacto tiene mailto y wa.me', () => {
  const html = read('es/contacto/index.html');
  assert.match(html, new RegExp(`href="mailto:${site.email}"`));
  const digits = site.whatsapp.replace(/\D/g, '');
  assert.match(html, new RegExp(`href="https://wa\\.me/${digits}`));
});

test('ninguna cadena de UI en español aparece en las páginas EN', () => {
  for (const p of ['en/index.html', 'en/contacto/index.html', 'en/proyectos/index.html', 'en/blog/index.html']) {
    const html = read(p);
    for (const w of ['>Proyectos<', '>Contacto<', '>Inicio<', 'Escribime', 'Últimos proyectos']) {
      assert.ok(!html.includes(w), `${p} contiene "${w}"`);
    }
  }
});
