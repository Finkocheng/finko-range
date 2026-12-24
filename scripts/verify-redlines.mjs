// 零依赖语法与红线核查脚本：供 GitHub Actions 与本地共用
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const strictFiles = process.env.CI === 'true' || process.argv.includes('--strict-files');

const srcDir = path.join(root, 'src');
const srcFiles = fs.readdirSync(srcDir)
  .filter((f) => f.endsWith('.js'))
  .sort()
  .map((f) => path.join(srcDir, f));

const bundlePath = path.join(root, 'game.bundle.js');
if (!fs.existsSync(bundlePath)) {
  console.error('MISSING_BUNDLE: game.bundle.js not found, run `node build.mjs` first.');
  process.exit(1);
}

// 1. 语法检查：src/*.js 与 game.bundle.js
const syntaxTargets = [...srcFiles, bundlePath];
for (const file of syntaxTargets) {
  execFileSync(process.execPath, ['--check', file], { stdio: 'inherit' });
}
console.log(`SYNTAX_OK count=${syntaxTargets.length}`);

// 2. 红线词与必保符号扫描
const scanTargets = [
  ...srcFiles,
  bundlePath,
  path.join(root, 'index.html'),
  path.join(root, 'styles.css'),
];

const forbiddenWords = [
  '奶蛙',
  '探路者',
  '恶灵',
  '动力小子',
  '寻血猎犬',
  '直布罗陀',
  '兴奋剂',
  '脉冲扫描',
  'R301',
  'R-301',
  'R99',
  'R-99',
  '和平捍卫者',
  '敖犬',
  'Apex',
  'APEX',
  'apex',
  '平行步枪',
  '小帮手',
  '转换者',
  '猎兽',
  '克莱伯',
  '沃特森',
  '__RANGE_GAME__',
];

const requiredSymbols = [
  'calcVerifyCode',
  'getInputAudit',
  'arenaGroup',
  'setCampaignArena',
];

let badHits = 0;
const foundSymbols = Object.fromEntries(requiredSymbols.map((s) => [s, []]));

for (const file of scanTargets) {
  const rel = path.relative(root, file).replace(/\\/g, '/');
  const text = fs.readFileSync(file, 'utf8');
  for (const kw of forbiddenWords) {
    if (text.includes(kw)) {
      console.error(`BAD_WORD [${rel}] matched "${kw}"`);
      badHits++;
    }
  }
  for (const sym of requiredSymbols) {
    if (text.includes(sym)) foundSymbols[sym].push(rel);
  }
}

let missingSymbols = 0;
for (const [sym, files] of Object.entries(foundSymbols)) {
  console.log(`REQ ${sym}: ${files.join(', ') || '(MISSING)'}`);
  if (files.length === 0) {
    console.error(`MISSING_SYMBOL: ${sym}`);
    missingSymbols++;
  }
}

// 3. 安全隔离检查：防止本机专用验真工具被误推入 GitHub
const verifierPath = path.join(root, '官号截图验真工具.html');
if (fs.existsSync(verifierPath)) {
  if (strictFiles) {
    console.error('SECURITY_FAIL: 官号截图验真工具.html must NOT exist in repository!');
    process.exit(1);
  } else {
    console.log('LOCAL_NOTE: 官号截图验真工具.html exists locally (allowed outside CI).');
  }
}

if (badHits > 0 || missingSymbols > 0) {
  console.error(`REDLINE_FAILED badHits=${badHits} missingSymbols=${missingSymbols}`);
  process.exit(1);
}

console.log('ALL_REDLINES_AND_SYNTAX_PASSED');
