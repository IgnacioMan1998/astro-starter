import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';

test('starter includes English default home, Spanish /es/ route, and sitemap', () => {
  assert.equal(existsSync('src/pages/index.astro'), true);
  assert.equal(existsSync('src/pages/es/index.astro'), true);
  assert.equal(existsSync('src/pages/sitemap.xml.ts'), true);
  assert.equal(existsSync('src/pages/robots.txt.ts'), true);
});
