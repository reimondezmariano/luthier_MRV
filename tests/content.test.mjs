import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { spawnSync } from 'node:child_process';

test('el schema rechaza un tipo de proyecto inválido', () => {
  const f = 'src/content/proyectos/es/__invalido.md';
  fs.writeFileSync(f, '---\ntitle: X\ntipo: otro\nfecha: 2026-01-01\nresumen: x\ntraduccion: x\n---\n');
  try {
    const r = spawnSync('npx', ['astro', 'sync'], { encoding: 'utf8' });
    assert.notEqual(r.status, 0, 'astro sync debería fallar');
    assert.match(r.stdout + r.stderr, /tipo/);
  } finally {
    fs.rmSync(f);
  }
});

test('el schema acepta portada y fotos vacías (null) como las deja el editor', () => {
  const f = 'src/content/proyectos/es/__vacio.md';
  fs.writeFileSync(f, '---\ntitle: X\ntipo: violin\nfecha: 2026-01-01\nresumen: x\nportada:\nfotos:\ntraduccion: x\n---\n');
  try {
    const r = spawnSync('npx', ['astro', 'sync'], { encoding: 'utf8' });
    assert.equal(r.status, 0, r.stdout + r.stderr);
  } finally {
    fs.rmSync(f);
  }
});
