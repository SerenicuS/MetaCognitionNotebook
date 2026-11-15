import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { deriveRpmVersionConfig } from '../scripts/rpm-version.mjs';

test('deriveRpmVersionConfig maps pre-release semver to RPM version and release', () => {
  assert.deepEqual(deriveRpmVersionConfig('0.8.0-beta.4'), {
    version: '0.8.0',
    bundle: { linux: { rpm: { release: '0.beta.4' } } },
  });
});

test('deriveRpmVersionConfig maps stable semver to release 1 and sanitizes extra hyphens', () => {
  assert.deepEqual(deriveRpmVersionConfig('0.8.0'), {
    version: '0.8.0',
    bundle: { linux: { rpm: { release: '1' } } },
  });
  assert.deepEqual(deriveRpmVersionConfig('1.2.3-rc-1+build.9'), {
    version: '1.2.3',
    bundle: { linux: { rpm: { release: '0.rc.1' } } },
  });
});

test('rpm-version.mjs CLI emits valid JSON matching package.json version', () => {
  const repoRoot = path.resolve(import.meta.dirname, '..');
  const pkg = JSON.parse(fs.readFileSync(path.join(repoRoot, 'package.json'), 'utf8'));
  const stdout = execFileSync(process.execPath, [path.join(repoRoot, 'scripts/rpm-version.mjs')], {
    encoding: 'utf8',
  });
  const parsed = JSON.parse(stdout);
  assert.deepEqual(parsed, deriveRpmVersionConfig(pkg.version));
  assert.ok(!parsed.version.includes('-'));
  assert.ok(!parsed.bundle.linux.rpm.release.includes('-'));
});
