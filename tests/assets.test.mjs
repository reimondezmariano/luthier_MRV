import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const root = 'src/assets/proyectos';
const slugs = ['restauracion-giovanni-capalbo', 'violin-julio-2026', 'violin-agosto-2026'];

for (const slug of slugs) {
  test(`${slug} tiene fotos livianas`, async () => {
    const dir = path.join(root, slug);
    const files = fs.readdirSync(dir).filter((f) => f.endsWith('.jpg'));
    assert.ok(files.length >= 1);
    for (const f of files) {
      const p = path.join(dir, f);
      assert.ok(fs.statSync(p).size <= 600 * 1024, `${f} pesa más de 600 KB`);
      const { width, height } = await sharp(p).metadata();
      assert.ok(Math.max(width, height) <= 2000, `${f} supera 2000 px`);
    }
  });
}
