#!/usr/bin/env node
/**
 * Derives RPM-compatible `version` and `bundle.linux.rpm.release` from a semver string
 * and emits a Tauri `--config` JSON override so `package.json`, `Cargo.toml`, and
 * `tauri.conf.json` can keep their pre-release semver (e.g. `0.8.0-beta.4`).
 *
 * Usage:
 *   node scripts/rpm-version.mjs
 *   node scripts/rpm-version.mjs --version 0.8.0-beta.4
 *   node scripts/rpm-version.mjs --write /tmp/tauri.rpm.json
 *   npm run tauri -- build --bundles deb,rpm --config "$(node scripts/rpm-version.mjs)"
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export function deriveRpmVersionConfig(semver) {
  if (typeof semver !== 'string' || !semver.trim()) {
    throw new Error('Expected a non-empty semver string');
  }
  const withoutBuild = semver.trim().split('+', 1)[0];
  const dashIndex = withoutBuild.indexOf('-');
  if (dashIndex === -1) {
    return {
      version: withoutBuild,
      bundle: { linux: { rpm: { release: '1' } } },
    };
  }
  const baseVersion = withoutBuild.slice(0, dashIndex);
  const preRelease = withoutBuild.slice(dashIndex + 1).replace(/-/g, '.');
  if (!baseVersion || !preRelease) {
    throw new Error(`Invalid pre-release semver for RPM mapping: "${semver}"`);
  }
  return {
    version: baseVersion,
    bundle: { linux: { rpm: { release: `0.${preRelease}` } } },
  };
}

function main() {
  const args = process.argv.slice(2);
  let inputVersion = null;
  let writePath = null;

  for (let i = 0; i < args.length; i += 1) {
    if (args[i] === '--version' && args[i + 1]) {
      inputVersion = args[i + 1];
      i += 1;
    } else if (args[i] === '--write' && args[i + 1]) {
      writePath = args[i + 1];
      i += 1;
    }
  }

  if (!inputVersion) {
    const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
    const pkg = JSON.parse(fs.readFileSync(path.join(repoRoot, 'package.json'), 'utf8'));
    inputVersion = pkg.version;
  }

  const json = JSON.stringify(deriveRpmVersionConfig(inputVersion));
  if (writePath) {
    fs.writeFileSync(writePath, `${json}\n`, 'utf8');
  } else {
    process.stdout.write(`${json}\n`);
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main();
}
