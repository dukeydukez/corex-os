#!/usr/bin/env node

import { parseArgs } from 'node:util';
import { join } from 'node:path';
import { homedir } from 'node:os';
import { readdir } from 'node:fs/promises';
import { runInstall } from '../src/install.mjs';
import { runUpdate } from '../src/update.mjs';
import { readJsonFile, log, banner, fileExists } from '../src/utils.mjs';

// ─── CLI Configuration ──────────────────────────────────────────────

const PACKS_DIR = join(import.meta.dirname, '..', '..', 'packs');
const HOME_DIR = homedir();

// ─── Argument Parsing ───────────────────────────────────────────────

function parseCliArgs() {
  const { values, positionals } = parseArgs({
    allowPositionals: true,
    options: {
      pack: { type: 'string', short: 'p' },
      key: { type: 'string', short: 'k' },
      'skip-license': { type: 'boolean', default: false },
      help: { type: 'boolean', short: 'h', default: false },
      quiet: { type: 'boolean', short: 'q', default: false },
    },
  });

  return { command: positionals[0] || 'help', ...values };
}

// ─── Commands ───────────────────────────────────────────────────────

async function commandInstall(args) {
  if (!args.pack) {
    log('Missing --pack flag. Usage: corex-os install --pack <name>', 'error');
    process.exit(1);
  }

  const packDir = join(PACKS_DIR, args.pack);
  if (!(await fileExists(packDir))) {
    log(`Pack "${args.pack}" not found at ${packDir}`, 'error');
    process.exit(1);
  }

  banner(`Installing Corex OS Pack: ${args.pack}`);

  const result = await runInstall({
    packDir,
    homeDir: HOME_DIR,
    licenseKey: args.key || null,
    skipLicense: args['skip-license'],
    quiet: args.quiet,
  });

  if (!result.success) {
    log(result.error, 'error');
    process.exit(1);
  }

  console.log('');
  log(`Pack "${args.pack}" installed successfully.`, 'success');
}

async function commandUpdate(args) {
  if (!args.pack) {
    log('Missing --pack flag. Usage: corex-os update --pack <name>', 'error');
    process.exit(1);
  }

  const packDir = join(PACKS_DIR, args.pack);
  if (!(await fileExists(packDir))) {
    log(`Pack "${args.pack}" not found at ${packDir}`, 'error');
    process.exit(1);
  }

  banner(`Updating Corex OS Pack: ${args.pack}`);

  const result = await runUpdate({
    packDir,
    homeDir: HOME_DIR,
    licenseKey: args.key || null,
    skipLicense: args['skip-license'],
    quiet: args.quiet,
  });

  if (!result.success) {
    log(result.error, 'error');
    process.exit(1);
  }
}

async function commandList() {
  const receiptsDir = join(HOME_DIR, '.claude', '.corex-os');
  if (!(await fileExists(receiptsDir))) {
    log('No Corex OS packs installed.', 'info');
    return;
  }

  const files = await readdir(receiptsDir);
  const receipts = files.filter((f) => f.endsWith('.json'));

  if (receipts.length === 0) {
    log('No Corex OS packs installed.', 'info');
    return;
  }

  banner('Installed Corex OS Packs');

  for (const file of receipts) {
    const receipt = await readJsonFile(join(receiptsDir, file));
    if (receipt) {
      const skills = receipt.skills?.length || 0;
      const agents = receipt.agents?.length || 0;
      const rules = receipt.rules?.length || 0;
      console.log(`  ${receipt.name} v${receipt.version} (${receipt.tier})`);
      console.log(`    ${skills} skills, ${agents} agents, ${rules} rule sets`);
      console.log(`    Installed: ${receipt.installedAt}`);
      console.log('');
    }
  }
}

function commandHelp() {
  console.log(`
  \x1b[1mCorex OS CLI\x1b[0m — Install and manage Claude Code skill packs

  \x1b[1mUsage:\x1b[0m
    corex-os <command> [options]

  \x1b[1mCommands:\x1b[0m
    install   Install a skill pack
    update    Update an installed pack
    list      Show installed packs
    help      Show this help message

  \x1b[1mOptions:\x1b[0m
    --pack, -p <name>     Pack name (required for install/update)
    --key, -k <key>       License key (required for paid packs)
    --skip-license        Skip license validation (development only)
    --quiet, -q           Suppress output
    --help, -h            Show help

  \x1b[1mExamples:\x1b[0m
    corex-os install --pack free
    corex-os install --pack agency-ops --key LICENSE_KEY_HERE
    corex-os update --pack agency-ops --key LICENSE_KEY_HERE
    corex-os list
`);
}

// ─── Main ───────────────────────────────────────────────────────────

async function main() {
  const args = parseCliArgs();

  if (args.help && args.command === 'help') {
    commandHelp();
    return;
  }

  switch (args.command) {
    case 'install':
      await commandInstall(args);
      break;
    case 'update':
      await commandUpdate(args);
      break;
    case 'list':
      await commandList();
      break;
    case 'help':
      commandHelp();
      break;
    default:
      log(`Unknown command: "${args.command}". Run "corex-os help" for usage.`, 'error');
      process.exit(1);
  }
}

main().catch((err) => {
  log(`Fatal error: ${err.message}`, 'error');
  process.exit(1);
});
