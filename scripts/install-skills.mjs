#!/usr/bin/env node
/**
 * 小滕视频风格 7.0 模板 · 双 Skill 一键协同安装器
 * 同时安装/更新：
 *   1. xiaoteng-style-template-7-0（模板主 Skill）
 *   2. generate-timestamped-subtitles（时间码字幕生成工具 3.0 配套 Skill，共用模板引擎与模型）
 *
 * 用法：
 *   node scripts/install-skills.mjs [--target <skills目录>] [--setup] [--dry-run]
 */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const argv = process.argv.slice(2);
const dryRun = argv.includes('--dry-run');
const runSetup = argv.includes('--setup');
const targetIdx = argv.indexOf('--target');

function detectSkillsDir() {
  if (targetIdx >= 0 && argv[targetIdx + 1]) return path.resolve(argv[targetIdx + 1]);
  const codexDir = path.join(os.homedir(), '.codex', 'skills');
  const agentsDir = path.join(os.homedir(), '.agents', 'skills');
  if (fs.existsSync(codexDir)) return codexDir;
  if (fs.existsSync(agentsDir)) return agentsDir;
  return codexDir;
}

const EXCLUDE_NAMES = new Set(['node_modules', '.git', 'work', 'out', 'preview', 'preview_re_mg', '.DS_Store']);

function copyClean(src, dst) {
  fs.mkdirSync(dst, {recursive: true});
  for (const entry of fs.readdirSync(src, {withFileTypes: true})) {
    if (EXCLUDE_NAMES.has(entry.name)) continue;
    const s = path.join(src, entry.name);
    const d = path.join(dst, entry.name);
    if (entry.isDirectory()) {
      copyClean(s, d);
    } else if (entry.isFile()) {
      // Skip local font binaries & generated audio beds
      if (src.endsWith(path.join('public', 'fonts')) && /\.(ttf|otf|woff2)$/i.test(entry.name)) continue;
      if (src.endsWith(path.join('public', 'audio')) && /\.(wav|mp3)$/i.test(entry.name)) continue;
      fs.copyFileSync(s, d);
    }
  }
}

function main() {
  const skillsDir = detectSkillsDir();
  const mainDst = path.join(skillsDir, 'xiaoteng-style-template-7-0');
  const subSrc = path.join(rootDir, 'bundled-skills', 'generate-timestamped-subtitles');
  const subDst = path.join(skillsDir, 'generate-timestamped-subtitles');

  console.log('=== 小滕视频风格 7.0 双 Skill 一体安装 ===');
  console.log(`目标 Skills 目录：${skillsDir}`);
  console.log(`  1) 模板主 Skill   : ${mainDst}`);
  console.log(`  2) 字幕 3.0 Skill : ${subDst}`);

  if (!fs.existsSync(subSrc)) {
    throw new Error(`缺失内置字幕 Skill 包：${subSrc}`);
  }

  if (dryRun) {
    console.log('\n[DRY RUN] 已通过路径与内容检查，未执行实际写入。');
    console.log(`  - 主 Skill 入口存在：${fs.existsSync(path.join(rootDir, 'SKILL.md'))}`);
    console.log(`  - 字幕 Skill 入口存在：${fs.existsSync(path.join(subSrc, 'SKILL.md'))}`);
    console.log(`  - 字幕引擎入口存在：${fs.existsSync(path.join(subSrc, 'scripts/run.mjs'))}`);
    return;
  }

  fs.mkdirSync(skillsDir, {recursive: true});
  copyClean(rootDir, mainDst);
  copyClean(subSrc, subDst);

  // Bind subtitle skill directly to the installed 7.0 engine so they share Whisper.cpp & model cache
  fs.writeFileSync(
    path.join(subDst, 'engine.json'),
    JSON.stringify(
      {
        templateSkill: 'xiaoteng-style-template-7-0',
        templateRoot: mainDst,
        installedAt: new Date().toISOString(),
      },
      null,
      2,
    ) + '\n',
    'utf8',
  );

  console.log('\n✓ 双 Skill 安装完成！');
  if (runSetup) {
    console.log('→ 正在初始化共享运行包、字体、渲染浏览器与 Whisper.cpp 模型...');
    const res = spawnSync('npm', ['run', 'setup:whisper'], {cwd: mainDst, stdio: 'inherit', shell: process.platform === 'win32'});
    if (res.status !== 0) {
      throw new Error('依赖初始化未完成，请按上方提示补齐系统工具后重试 npm run setup:whisper。');
    }
  } else {
    console.log(`下一步：cd "${mainDst}" && npm run setup:whisper`);
  }
}

main();
