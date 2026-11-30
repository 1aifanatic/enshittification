import { copyFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { tables } from '#lib/server/tables.ts';

mkdirSync('dataset', { recursive: true });
for (const [name, table] of Object.entries(tables())) writeFileSync(`dataset/${name}.csv`, table);
copyFileSync('scripts/dataset.md', 'dataset/README.md');
