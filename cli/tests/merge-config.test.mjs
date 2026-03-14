import { describe, it, beforeEach, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, rm, writeFile, readFile, mkdir } from 'node:fs/promises';
import { join } from 'node:path';
import { tmpdir } from 'node:os';

import {
  deepMergeObjects,
  unionArrays,
  mergeJsonFile,
  copyIfNewer,
} from '../src/merge-config.mjs';

// ─── deepMergeObjects ────────────────────────────────────────────────

describe('deepMergeObjects', () => {
  it('adds new keys without removing existing ones', () => {
    const existing = { a: 1, b: 2 };
    const incoming = { c: 3 };
    const result = deepMergeObjects(existing, incoming);
    assert.deepStrictEqual(result, { a: 1, b: 2, c: 3 });
  });

  it('does not overwrite existing keys', () => {
    const existing = { a: 'original' };
    const incoming = { a: 'replaced' };
    const result = deepMergeObjects(existing, incoming);
    assert.equal(result.a, 'original');
  });

  it('deep merges nested objects', () => {
    const existing = { outer: { keep: true } };
    const incoming = { outer: { add: true } };
    const result = deepMergeObjects(existing, incoming);
    assert.deepStrictEqual(result, { outer: { keep: true, add: true } });
  });

  it('does not overwrite nested existing keys', () => {
    const existing = { outer: { key: 'old' } };
    const incoming = { outer: { key: 'new', extra: 1 } };
    const result = deepMergeObjects(existing, incoming);
    assert.equal(result.outer.key, 'old');
    assert.equal(result.outer.extra, 1);
  });

  it('handles empty incoming gracefully', () => {
    const existing = { a: 1 };
    assert.deepStrictEqual(deepMergeObjects(existing, {}), { a: 1 });
    assert.deepStrictEqual(deepMergeObjects(existing, null), { a: 1 });
    assert.deepStrictEqual(deepMergeObjects(existing, undefined), { a: 1 });
  });

  it('handles empty existing gracefully', () => {
    const incoming = { a: 1 };
    assert.deepStrictEqual(deepMergeObjects({}, incoming), { a: 1 });
    assert.deepStrictEqual(deepMergeObjects(null, incoming), { a: 1 });
    assert.deepStrictEqual(deepMergeObjects(undefined, incoming), { a: 1 });
  });

  it('returns a new object (immutability)', () => {
    const existing = { a: 1 };
    const incoming = { b: 2 };
    const result = deepMergeObjects(existing, incoming);
    assert.notStrictEqual(result, existing);
    assert.notStrictEqual(result, incoming);
  });
});

// ─── unionArrays ─────────────────────────────────────────────────────

describe('unionArrays', () => {
  it('adds new items without duplicating existing', () => {
    const result = unionArrays(['a', 'b'], ['b', 'c']);
    assert.deepStrictEqual(result, ['a', 'b', 'c']);
  });

  it('handles empty source', () => {
    assert.deepStrictEqual(unionArrays(['a'], []), ['a']);
    assert.deepStrictEqual(unionArrays(['a'], null), ['a']);
  });

  it('handles empty target', () => {
    assert.deepStrictEqual(unionArrays([], ['a']), ['a']);
    assert.deepStrictEqual(unionArrays(null, ['a']), ['a']);
  });

  it('deduplicates object items by a key field', () => {
    const existing = [{ name: 'skill-a', version: '1.0' }];
    const incoming = [
      { name: 'skill-a', version: '2.0' },
      { name: 'skill-b', version: '1.0' },
    ];
    const result = unionArrays(existing, incoming, 'name');
    assert.equal(result.length, 2);
    assert.equal(result[0].version, '1.0'); // existing preserved
    assert.equal(result[1].name, 'skill-b');
  });
});

// ─── mergeJsonFile ───────────────────────────────────────────────────

describe('mergeJsonFile', () => {
  let tempDir;

  beforeEach(async () => {
    tempDir = await mkdtemp(join(tmpdir(), 'corex-merge-'));
  });

  afterEach(async () => {
    await rm(tempDir, { recursive: true, force: true });
  });

  it('creates file with incoming data when target does not exist', async () => {
    const target = join(tempDir, 'config.json');
    const incoming = { mcpServers: { foo: { command: 'bar' } } };
    await mergeJsonFile(target, incoming);
    const result = JSON.parse(await readFile(target, 'utf8'));
    assert.deepStrictEqual(result, incoming);
  });

  it('merges incoming into existing without overwriting', async () => {
    const target = join(tempDir, 'config.json');
    await writeFile(target, JSON.stringify({ mcpServers: { existing: { command: 'keep' } } }));
    const incoming = { mcpServers: { newServer: { command: 'add' } } };
    await mergeJsonFile(target, incoming);
    const result = JSON.parse(await readFile(target, 'utf8'));
    assert.equal(result.mcpServers.existing.command, 'keep');
    assert.equal(result.mcpServers.newServer.command, 'add');
  });

  it('preserves existing keys not present in incoming', async () => {
    const target = join(tempDir, 'config.json');
    await writeFile(target, JSON.stringify({ custom: true, mcpServers: {} }));
    await mergeJsonFile(target, { mcpServers: { s: {} } });
    const result = JSON.parse(await readFile(target, 'utf8'));
    assert.equal(result.custom, true);
  });
});

// ─── copyIfNewer ─────────────────────────────────────────────────────

describe('copyIfNewer', () => {
  let tempDir;

  beforeEach(async () => {
    tempDir = await mkdtemp(join(tmpdir(), 'corex-copy-'));
  });

  afterEach(async () => {
    await rm(tempDir, { recursive: true, force: true });
  });

  it('copies file when target does not exist', async () => {
    const src = join(tempDir, 'src.txt');
    const dest = join(tempDir, 'sub', 'dest.txt');
    await writeFile(src, 'hello');
    const copied = await copyIfNewer(src, dest);
    assert.equal(copied, true);
    assert.equal(await readFile(dest, 'utf8'), 'hello');
  });

  it('does not overwrite when target is newer', async () => {
    const src = join(tempDir, 'src.txt');
    const dest = join(tempDir, 'dest.txt');
    await writeFile(src, 'old');
    // small delay so dest is newer
    await new Promise(r => setTimeout(r, 50));
    await writeFile(dest, 'newer');
    const copied = await copyIfNewer(src, dest);
    assert.equal(copied, false);
    assert.equal(await readFile(dest, 'utf8'), 'newer');
  });
});
