import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { spawnSync } from 'node:child_process';
import YAML from 'yaml';

test('.pages.yml define las 4 colecciones con los campos requeridos', () => {
  const cfg = YAML.parse(fs.readFileSync('.pages.yml', 'utf8'));
  const byName = Object.fromEntries(cfg.content.map((c) => [c.name, c]));
  const req = {
    proyectos: ['title', 'tipo', 'fecha', 'resumen', 'fotos', 'traduccion', 'body'],
    blog: ['title', 'fecha', 'resumen', 'traduccion', 'body'],
  };
  for (const coll of ['proyectos', 'blog']) {
    for (const lang of ['es', 'en']) {
      const c = byName[`${coll}-${lang}`];
      assert.ok(c, `falta ${coll}-${lang}`);
      assert.equal(c.path, `src/content/${coll}/${lang}`);
      const names = c.fields.map((f) => f.name);
      for (const r of req[coll]) assert.ok(names.includes(r), `${coll}-${lang} sin campo ${r}`);
    }
  }
  assert.ok(byName['datos'], 'falta el archivo de datos del sitio');
});

test('build con BASE de subruta prefija enlaces e imágenes', () => {
  const r = spawnSync('npx', ['astro', 'build', '--outDir', '/tmp/dist-base'], {
    encoding: 'utf8', env: { ...process.env, BASE: '/web-luthier/' },
  });
  assert.equal(r.status, 0, r.stderr);
  const html = fs.readFileSync('/tmp/dist-base/es/index.html', 'utf8');
  assert.match(html, /href="\/web-luthier\/es\/proyectos\/"/);
  assert.match(html, /src="\/web-luthier\/_astro\//);
  assert.doesNotMatch(html, /href="\/es\//);
});

test('el deploy toma la subruta de GitHub Pages (sirve también para <usuario>.github.io)', () => {
  const wf = fs.readFileSync('.github/workflows/deploy.yml', 'utf8');
  assert.match(wf, /actions\/configure-pages@v5/);
  assert.match(wf, /BASE: \$\{\{ steps\.pages\.outputs\.base_path \}\}\//);
  assert.doesNotMatch(wf, /github\.event\.repository\.name/);
});
