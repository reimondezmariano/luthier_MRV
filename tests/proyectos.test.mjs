import test from 'node:test';
import assert from 'node:assert/strict';
import { read, exists } from './helpers.mjs';

const slugs = ['restauracion-giovanni-capalbo', 'violin-julio-2026', 'violin-agosto-2026'];

test('índice ES lista los 3 proyectos con su tipo', () => {
  const html = read('es/proyectos/index.html');
  for (const s of slugs) assert.match(html, new RegExp(`href="/es/proyectos/${s}/"`));
  assert.match(html, /data-tipo="violin"/);
  assert.match(html, /data-tipo="restauracion"/);
});

test('filtro es mejora progresiva: botones ocultos sin JS y tarjetas visibles', () => {
  const html = read('es/proyectos/index.html');
  assert.match(html, /<div[^>]*class="filtro"[^>]*hidden/);
  assert.doesNotMatch(html, /<article[^>]*hidden/);
});

test('ficha de violín tiene al menos 4 imágenes y detalles', () => {
  assert.ok(exists('es/proyectos/violin-julio-2026/index.html'));
  const html = read('es/proyectos/violin-julio-2026/index.html');
  assert.ok((html.match(/<img/g) || []).length >= 4);
  assert.match(html, /Madera/);
});

test('selector de idioma de la ficha apunta a la traducción', () => {
  const html = read('es/proyectos/violin-julio-2026/index.html');
  assert.match(html, /href="\/en\/proyectos\/violin-julio-2026\/"/);
});

test('ficha EN existe en inglés', () => {
  const html = read('en/proyectos/violin-agosto-2026/index.html');
  assert.match(html, /Wood/);
});

test('ficha de violín tiene botón "Agendar visita para prueba" a WhatsApp con el nombre del instrumento', () => {
  const html = read('es/proyectos/violin-julio-2026/index.html');
  assert.match(html, /class="btn solid cta"[^>]*href="https:\/\/wa\.me\/\d+\?text=[^"]*Viol%C3%ADn%20julio%202026/);
  assert.match(html, />Agendar visita para prueba</);
});

test('ficha de restauración tiene botón de reparación y puesta a punto', () => {
  assert.match(read('es/proyectos/restauracion-giovanni-capalbo/index.html'), />Consultar reparación o puesta a punto</);
  assert.match(read('en/proyectos/restauracion-giovanni-capalbo/index.html'), />Ask about a repair or setup</);
  assert.match(read('en/proyectos/violin-julio-2026/index.html'), />Book a trial visit</);
});
