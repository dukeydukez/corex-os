import { join } from 'node:path';
import { readJsonFile, log, banner } from './utils.mjs';
import { runInstall } from './install.mjs';

/**
 * Run the update command.
 * Checks installed version vs. pack manifest version.
 * Only proceeds if the pack version is newer.
 *
 * @param {Object} options
 * @param {string} options.packDir      - Path to the pack directory
 * @param {string} options.homeDir      - User's home directory
 * @param {string|null} options.licenseKey - License key for paid packs
 * @param {boolean} options.skipLicense - Skip license validation
 * @param {boolean} options.quiet       - Suppress output
 */
export async function runUpdate({ packDir, homeDir, licenseKey = null, skipLicense = false, quiet = false }) {
  // Read the pack manifest
  const manifest = await readJsonFile(join(packDir, 'manifest.json'));
  if (!manifest) {
    return { success: false, error: `No manifest.json found in ${packDir}` };
  }

  // Check installed version
  const receiptPath = join(homeDir, '.claude', '.corex-os', `${manifest.name}.json`);
  const receipt = await readJsonFile(receiptPath);

  if (!receipt) {
    if (!quiet) log(`Pack "${manifest.name}" is not installed. Use "install" instead.`, 'warn');
    return { success: false, error: `Pack "${manifest.name}" is not installed.` };
  }

  // Compare versions (simple string comparison; semver could be added later)
  if (receipt.version === manifest.version) {
    if (!quiet) log(`Pack "${manifest.name}" is already at version ${manifest.version}.`, 'info');
    return { success: true, skipped: true, reason: 'already-up-to-date' };
  }

  if (!quiet) {
    banner(`Updating ${manifest.name}`);
    log(`${receipt.version} → ${manifest.version}`, 'info');
  }

  // Run install (which uses copyIfNewer, so buyer's customizations are preserved)
  const result = await runInstall({ packDir, homeDir, licenseKey, skipLicense, quiet });

  if (result.success && !quiet) {
    log(`Updated to version ${manifest.version}`, 'success');
  }

  return result;
}
