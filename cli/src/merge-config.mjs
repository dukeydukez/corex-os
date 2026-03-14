import { readFile, writeFile, copyFile, mkdir, stat } from 'node:fs/promises';
import { dirname } from 'node:path';
import { readJsonFile, writeJsonFile, ensureDir, getModTime } from './utils.mjs';

/**
 * Deep merge two objects. Existing keys are NEVER overwritten.
 * New keys from `incoming` are added. Nested objects are merged recursively.
 * Returns a new object (immutable).
 */
export function deepMergeObjects(existing, incoming) {
  const base = existing && typeof existing === 'object' ? existing : {};
  const overlay = incoming && typeof incoming === 'object' ? incoming : {};

  const result = { ...base };

  for (const key of Object.keys(overlay)) {
    if (!(key in result)) {
      // New key: add it
      result[key] = overlay[key];
    } else if (
      typeof result[key] === 'object' &&
      result[key] !== null &&
      !Array.isArray(result[key]) &&
      typeof overlay[key] === 'object' &&
      overlay[key] !== null &&
      !Array.isArray(overlay[key])
    ) {
      // Both are plain objects: recurse
      result[key] = deepMergeObjects(result[key], overlay[key]);
    }
    // Otherwise: existing value wins, skip
  }

  return result;
}

/**
 * Union two arrays. For primitive arrays, deduplicates by value.
 * For object arrays, deduplicates by `keyField` if provided.
 * Existing items are preserved; new items are appended.
 * Returns a new array (immutable).
 */
export function unionArrays(existing, incoming, keyField = null) {
  const base = Array.isArray(existing) ? existing : [];
  const overlay = Array.isArray(incoming) ? incoming : [];

  if (keyField) {
    const existingKeys = new Set(base.map((item) => item[keyField]));
    const newItems = overlay.filter((item) => !existingKeys.has(item[keyField]));
    return [...base, ...newItems];
  }

  const existingSet = new Set(base);
  const newItems = overlay.filter((item) => !existingSet.has(item));
  return [...base, ...newItems];
}

/**
 * Merge incoming JSON data into an existing JSON file.
 * Creates the file if it doesn't exist.
 * Uses deepMergeObjects so existing keys are never overwritten.
 */
export async function mergeJsonFile(targetPath, incomingData) {
  const existing = await readJsonFile(targetPath);

  if (existing === null) {
    await writeJsonFile(targetPath, incomingData);
    return { created: true, merged: false };
  }

  const merged = deepMergeObjects(existing, incomingData);
  await writeJsonFile(targetPath, merged);
  return { created: false, merged: true };
}

/**
 * Copy a file only if the target doesn't exist or the source is newer.
 * Creates parent directories as needed.
 * Returns true if the file was copied, false if skipped.
 */
export async function copyIfNewer(srcPath, destPath) {
  const destMod = await getModTime(destPath);

  if (destMod === null) {
    // Target doesn't exist, copy it
    await ensureDir(dirname(destPath));
    await copyFile(srcPath, destPath);
    return true;
  }

  const srcMod = await getModTime(srcPath);
  if (srcMod > destMod) {
    await copyFile(srcPath, destPath);
    return true;
  }

  return false;
}
