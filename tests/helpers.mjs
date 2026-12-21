import fs from 'node:fs';
import path from 'node:path';
export const dist = path.resolve('dist');
export const read = (p) => fs.readFileSync(path.join(dist, p), 'utf8');
export const exists = (p) => fs.existsSync(path.join(dist, p));
