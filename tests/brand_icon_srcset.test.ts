import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { BRAND_SRCSETS, inferDisplaySizePx } from '../src/components/common/BrandIcon';

test('inferDisplaySizePx extracts Tailwind width classes accurately', () => {
  assert.equal(inferDisplaySizePx('w-6 h-6 rounded-md', 36), 24);
  assert.equal(inferDisplaySizePx('w-9 h-9 rounded-lg', 36), 36);
  assert.equal(inferDisplaySizePx('w-11 h-11 rounded-lg', 44), 44);
  assert.equal(inferDisplaySizePx('w-12 h-12 rounded-xl', 36), 48);
  assert.equal(inferDisplaySizePx('w-20 h-20 rounded-2xl', 36), 80);
  assert.equal(inferDisplaySizePx('w-32 h-32 rounded-3xl', 44), 128);
  assert.equal(inferDisplaySizePx('rounded-md', 64), 64);
});

test('BRAND_SRCSETS reference existing variant files and cover 1x/2x/3x sizes', () => {
  const repoRoot = path.resolve(import.meta.dirname, '..');
  const checkSet = (srcSet: string, expectedWidths: string[]) => {
    const entries = srcSet.split(',').map(s => s.trim());
    assert.equal(entries.length, expectedWidths.length);
    entries.forEach((entry, idx) => {
      const [urlStr, widthDescriptor] = entry.split(/\s+/);
      assert.equal(widthDescriptor, expectedWidths[idx]);
      const filename = path.basename(new URL(urlStr).pathname);
      const diskPath = path.join(repoRoot, 'src/assets/brand/variants', filename);
      assert.ok(fs.existsSync(diskPath), `Missing variant asset on disk: ${diskPath}`);
    });
  };

  for (const theme of ['dark', 'light'] as const) {
    checkSet(BRAND_SRCSETS[theme].studioPoetry, ['36w', '48w', '80w', '96w', '144w', '160w', '240w']);
    checkSet(BRAND_SRCSETS[theme].studioPhilosophy, ['36w', '48w', '80w', '96w', '144w', '160w', '240w']);
    checkSet(BRAND_SRCSETS[theme].studioLorebook, ['36w', '48w', '80w', '96w', '144w', '160w', '240w']);
    checkSet(BRAND_SRCSETS[theme].appIcon, ['36w', '48w', '88w', '128w', '256w', '384w']);
    checkSet(BRAND_SRCSETS[theme].vault, ['64w', '128w', '192w']);
  }
  checkSet(BRAND_SRCSETS.dark.logoHorizontal, ['165w', '330w', '495w']);
  checkSet(BRAND_SRCSETS.light.logoHorizontal, ['74w', '149w', '223w']);
});
