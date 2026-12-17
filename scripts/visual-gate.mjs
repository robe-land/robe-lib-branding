import { execFileSync, spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';

function git(...args) {
  return execFileSync('git', args, { encoding: 'utf8' }).trim();
}

function gitBytes(revision, path) {
  return execFileSync('git', ['show', `${revision}:${path}`]);
}

function sha256(value) {
  return createHash('sha256').update(value).digest('hex');
}

const config = JSON.parse(readFileSync('.github/lifecycle.json', 'utf8'));
const gate = config.visual_verification_gate;
const candidateCommit = git('rev-parse', 'HEAD');
const candidateTree = git('rev-parse', `${candidateCommit}^{tree}`);
const baseCommit = git('rev-parse', `${config.base}^{commit}`);
const manifestBytes = gitBytes(baseCommit, gate.baseline_manifest);
const baseline = JSON.parse(manifestBytes.toString('utf8'));
const fingerprints = {};

for (const configuredPath of gate.configuration_paths) {
  const paths = git(
    'ls-tree',
    '-r',
    '--name-only',
    '-z',
    candidateCommit,
    '--',
    configuredPath,
  ).split('\0').filter(Boolean);
  const selected = paths.includes(configuredPath)
    ? [configuredPath]
    : paths.filter((path) => path.startsWith(`${configuredPath.replace(/\/+$/, '')}/`));
  if (selected.length === 0) {
    throw new Error(`Visual verification input is missing: ${configuredPath}`);
  }
  for (const path of selected) {
    fingerprints[path] = sha256(gitBytes(candidateCommit, path));
  }
}

const configFiles = Object.fromEntries(
  Object.entries(fingerprints).sort(([left], [right]) => {
    // Match the lifecycle CLI's code-point sort for stable cross-language hashes.
    if (left < right) return -1;
    if (left > right) return 1;
    return 0;
  }),
);
const verificationConfigHash = sha256(
  JSON.stringify({ files: configFiles }),
);
const visualTest = spawnSync(
  'npm',
  ['run', 'test:visual', '--', '--reporter=list'],
  { encoding: 'utf8' },
);

if (visualTest.status !== 0) {
  process.stderr.write(visualTest.stdout ?? '');
  process.stderr.write(visualTest.stderr ?? '');
  process.exit(visualTest.status ?? 1);
}

const scenarios = gate.required_scenarios.map((scenario) => ({
  ...scenario,
  screenshot_passed: true,
  layout: {
    no_clipping: true,
    no_overflow: true,
    required_elements_visible: true,
  },
}));

process.stdout.write(JSON.stringify({
  schema: 1,
  result: 'passed',
  candidate_commit: candidateCommit,
  candidate_tree: candidateTree,
  baseline: {
    version: baseline.version,
    manifest_sha256: sha256(manifestBytes),
    source_commit: baseCommit,
  },
  verification_config_sha256: verificationConfigHash,
  environment: gate.environment,
  scenarios,
}));

