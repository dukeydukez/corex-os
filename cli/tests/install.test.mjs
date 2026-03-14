import { describe, it, beforeEach, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, rm, writeFile, readFile, mkdir, readdir } from 'node:fs/promises';
import { join } from 'node:path';
import { tmpdir } from 'node:os';

import { resolveTargetPaths, runInstall } from '../src/install.mjs';

// ─── resolveTargetPaths ──────────────────────────────────────────────

describe('resolveTargetPaths', () => {
  it('maps skill files to ~/.claude/skills/<skill-name>/', () => {
    const homeDir = '/mock/home';
    const paths = resolveTargetPaths(
      { skills: ['writing-coach'], agents: [], rules: [] },
      homeDir,
    );
    assert.equal(paths.skills[0].target, join(homeDir, '.claude', 'skills', 'writing-coach'));
  });

  it('maps agent files to ~/.claude/agents/', () => {
    const homeDir = '/mock/home';
    const paths = resolveTargetPaths(
      { skills: [], agents: ['planner'], rules: [] },
      homeDir,
    );
    assert.equal(paths.agents[0].target, join(homeDir, '.claude', 'agents'));
  });

  it('maps rule files to ~/.claude/rules/', () => {
    const homeDir = '/mock/home';
    const paths = resolveTargetPaths(
      { skills: [], agents: [], rules: ['common'] },
      homeDir,
    );
    assert.equal(paths.rules[0].target, join(homeDir, '.claude', 'rules'));
  });
});

// ─── runInstall (integration-style with temp dirs) ───────────────────

describe('runInstall', () => {
  let tempHome;
  let tempPack;

  beforeEach(async () => {
    tempHome = await mkdtemp(join(tmpdir(), 'corex-home-'));
    tempPack = await mkdtemp(join(tmpdir(), 'corex-pack-'));

    // Scaffold a minimal pack structure
    await mkdir(join(tempPack, 'skills', 'demo-skill'), { recursive: true });
    await writeFile(join(tempPack, 'skills', 'demo-skill', 'skill.md'), '# Demo Skill');

    await mkdir(join(tempPack, 'agents'), { recursive: true });
    await writeFile(join(tempPack, 'agents', 'demo-agent.md'), '# Demo Agent');

    await mkdir(join(tempPack, 'rules', 'common'), { recursive: true });
    await writeFile(join(tempPack, 'rules', 'common', 'demo-rule.md'), '# Demo Rule');

    await writeFile(
      join(tempPack, 'manifest.json'),
      JSON.stringify({
        name: 'test-pack',
        version: '1.0.0',
        tier: 'free',
        skills: ['demo-skill'],
        agents: ['demo-agent.md'],
        rules: ['common'],
        mcpServers: {},
      }),
    );
  });

  afterEach(async () => {
    await rm(tempHome, { recursive: true, force: true });
    await rm(tempPack, { recursive: true, force: true });
  });

  it('skips license check for free packs', async () => {
    const result = await runInstall({
      packDir: tempPack,
      homeDir: tempHome,
      licenseKey: null,
      skipLicense: false,
    });
    assert.equal(result.success, true);
    assert.equal(result.licenseChecked, false);
  });

  it('refuses to install paid pack without valid key', async () => {
    // Update manifest to paid tier
    const manifest = JSON.parse(await readFile(join(tempPack, 'manifest.json'), 'utf8'));
    await writeFile(
      join(tempPack, 'manifest.json'),
      JSON.stringify({ ...manifest, tier: 'paid' }),
    );

    const result = await runInstall({
      packDir: tempPack,
      homeDir: tempHome,
      licenseKey: null,
      skipLicense: false,
    });
    assert.equal(result.success, false);
    assert.match(result.error, /license/i);
  });

  it('allows paid pack install with --skip-license flag', async () => {
    const manifest = JSON.parse(await readFile(join(tempPack, 'manifest.json'), 'utf8'));
    await writeFile(
      join(tempPack, 'manifest.json'),
      JSON.stringify({ ...manifest, tier: 'paid' }),
    );

    const result = await runInstall({
      packDir: tempPack,
      homeDir: tempHome,
      licenseKey: null,
      skipLicense: true,
    });
    assert.equal(result.success, true);
  });

  it('creates target directories if they do not exist', async () => {
    const result = await runInstall({
      packDir: tempPack,
      homeDir: tempHome,
      licenseKey: null,
      skipLicense: false,
    });
    assert.equal(result.success, true);

    const skillContent = await readFile(
      join(tempHome, '.claude', 'skills', 'demo-skill', 'skill.md'),
      'utf8',
    );
    assert.equal(skillContent, '# Demo Skill');
  });

  it('copies agent files to agents directory', async () => {
    await runInstall({
      packDir: tempPack,
      homeDir: tempHome,
      licenseKey: null,
      skipLicense: false,
    });

    const agentContent = await readFile(
      join(tempHome, '.claude', 'agents', 'demo-agent.md'),
      'utf8',
    );
    assert.equal(agentContent, '# Demo Agent');
  });

  it('copies rule directories to rules directory', async () => {
    await runInstall({
      packDir: tempPack,
      homeDir: tempHome,
      licenseKey: null,
      skipLicense: false,
    });

    const ruleContent = await readFile(
      join(tempHome, '.claude', 'rules', 'common', 'demo-rule.md'),
      'utf8',
    );
    assert.equal(ruleContent, '# Demo Rule');
  });

  it('logs installed items', async () => {
    const result = await runInstall({
      packDir: tempPack,
      homeDir: tempHome,
      licenseKey: null,
      skipLicense: false,
    });
    assert.ok(result.installed.skills.length > 0);
    assert.ok(result.installed.agents.length > 0);
    assert.ok(result.installed.rules.length > 0);
  });

  it('generates CLAUDE.md template if none exists', async () => {
    await runInstall({
      packDir: tempPack,
      homeDir: tempHome,
      licenseKey: null,
      skipLicense: false,
    });

    const claudeMd = await readFile(join(tempHome, '.claude', 'CLAUDE.md'), 'utf8');
    assert.ok(claudeMd.includes('Corex OS'));
  });

  it('does not overwrite existing CLAUDE.md', async () => {
    await mkdir(join(tempHome, '.claude'), { recursive: true });
    await writeFile(join(tempHome, '.claude', 'CLAUDE.md'), '# My Custom Config');

    await runInstall({
      packDir: tempPack,
      homeDir: tempHome,
      licenseKey: null,
      skipLicense: false,
    });

    const claudeMd = await readFile(join(tempHome, '.claude', 'CLAUDE.md'), 'utf8');
    assert.equal(claudeMd, '# My Custom Config');
  });
});
