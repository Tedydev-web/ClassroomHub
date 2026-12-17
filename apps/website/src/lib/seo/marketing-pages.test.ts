import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

import { MARKETING_PAGES } from './marketing-pages.ts';

const routesDir = join(dirname(fileURLToPath(import.meta.url)), '../../routes');

function publishedPaths(dir: string, acc: string[] = []): string[] {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;

    const child = join(dir, entry.name);

    if (readdirSync(child).includes('+page.svelte')) {
      const rawSegments = relative(routesDir, child)
        .split('/')
        .filter((segment) => segment !== '[[lang=lang]]' && !segment.startsWith('('));

      if (!rawSegments.some((segment) => segment.startsWith('['))) {
        acc.push(`/${rawSegments.join('/')}`);
      }
    }

    publishedPaths(child, acc);
  }

  return acc;
}

test('the sitemap lists exactly the pages the site publishes', () => {
  assert.deepEqual([...MARKETING_PAGES].sort(), publishedPaths(routesDir).sort());
});
