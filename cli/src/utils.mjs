import { readFile, writeFile, mkdir, stat } from 'node:fs/promises';
import { dirname } from 'node:path';

/**
 * Read and parse a JSON file. Returns null if file doesn't exist.
 */
export async function readJsonFile(filePath) {
  try {
    const content = await readFile(filePath, 'utf8');
    return JSON.parse(content);
  } catch (err) {
    if (err.code === 'ENOENT') return null;
    throw err;
  }
}

/**
 * Write an object as formatted JSON.
 */
export async function writeJsonFile(filePath, data) {
  await ensureDir(dirname(filePath));
  await writeFile(filePath, JSON.stringify(data, null, 2) + '\n', 'utf8');
}

/**
 * Ensure a directory exists (recursive).
 */
export async function ensureDir(dirPath) {
  await mkdir(dirPath, { recursive: true });
}

/**
 * Check if a file exists.
 */
export async function fileExists(filePath) {
  try {
    await stat(filePath);
    return true;
  } catch {
    return false;
  }
}

/**
 * Get file modification time. Returns null if file doesn't exist.
 */
export async function getModTime(filePath) {
  try {
    const s = await stat(filePath);
    return s.mtimeMs;
  } catch {
    return null;
  }
}

/**
 * Format a log line for the CLI output.
 */
export function log(message, level = 'info') {
  const prefix = {
    info: '\x1b[36m✓\x1b[0m',
    warn: '\x1b[33m⚠\x1b[0m',
    error: '\x1b[31m✗\x1b[0m',
    success: '\x1b[32m✓\x1b[0m',
  };
  console.log(`  ${prefix[level] || prefix.info} ${message}`);
}

/**
 * Print a header banner.
 */
export function banner(text) {
  console.log(`\n\x1b[1m  ${text}\x1b[0m\n`);
}
