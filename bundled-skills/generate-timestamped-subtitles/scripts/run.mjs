#!/usr/bin/env node
/**
 * 时间码字幕生成工具 3.0 · 跨平台 Skill 入口（与小滕视频风格 7.0 模板共享引擎与模型）
 * 用法：node scripts/run.mjs "<音频或视频>" "<当期中文主题>" [输出目录] [--fps 30] [--zip] [--audio-stream N]
 */
import fs from 'node:fs';
import path from 'node:path';
import {pathToFileURL, fileURLToPath} from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const skillDir = path.resolve(__dirname, '..');

function parseArgs(argv) {
  const positional = [];
  let fps = 30;
  let zip = false;
  let audioStreamIndex = null;
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--zip') zip = true;
    else if (a === '--fps') fps = Number(argv[++i]) || 30;
    else if (a === '--audio-stream') audioStreamIndex = Number(argv[++i]);
    else if (!a.startsWith('--')) positional.push(a);
  }
  return {positional, fps, zip, audioStreamIndex};
}

async function main() {
  const {positional, fps, zip, audioStreamIndex} = parseArgs(process.argv.slice(2));
  const inputPath = positional[0];
  const name = positional[1];
  const outputDir = path.resolve(positional[2] || path.join(process.cwd(), 'subtitles'));

  if (!inputPath || !name) {
    console.error('用法：node scripts/run.mjs "<音频或视频绝对路径>" "<当期中文主题>" [输出目录] [--fps 30] [--zip]');
    process.exit(1);
  }
  if (!fs.existsSync(inputPath)) {
    throw new Error(`找不到输入文件：${inputPath}`);
  }

  // Locate shared 7.0 template engine via engine.json (written by install-skills.mjs) or relative repo layout
  let templateRoot = null;
  const engineCfg = path.join(skillDir, 'engine.json');
  if (fs.existsSync(engineCfg)) {
    const cfg = JSON.parse(fs.readFileSync(engineCfg, 'utf8'));
    if (cfg.templateRoot && fs.existsSync(path.join(cfg.templateRoot, 'tools/subtitle3/pipeline.mjs'))) {
      templateRoot = cfg.templateRoot;
    }
  }
  if (!templateRoot) {
    const sibling = path.resolve(skillDir, '..', 'xiaoteng-style-template-7-0');
    const parentRepo = path.resolve(skillDir, '..', '..');
    if (fs.existsSync(path.join(sibling, 'tools/subtitle3/pipeline.mjs'))) templateRoot = sibling;
    else if (fs.existsSync(path.join(parentRepo, 'tools/subtitle3/pipeline.mjs'))) templateRoot = parentRepo;
  }
  if (!templateRoot) {
    throw new Error('未定位到 xiaoteng-style-template-7-0 引擎目录，请重新运行 npm run install:skills。');
  }

  const {resolveWhisper} = await import(pathToFileURL(path.join(templateRoot, 'scripts/whisper.mjs')).href);
  const {transcribe} = await import(pathToFileURL(path.join(templateRoot, 'tools/subtitle3/pipeline.mjs')).href);

  const {whisperExecutable, modelPath} = await resolveWhisper(templateRoot, false);
  fs.mkdirSync(outputDir, {recursive: true});

  const result = transcribe({
    inputPath: path.resolve(inputPath),
    name,
    outputDir,
    fps,
    zip,
    audioStreamIndex,
    whisperExecutable,
    modelPath,
  });

  console.log(`✓ 字幕 3.0 生成完成（${result.timeline.length} 句 / ${result.manifest.composition.durationInFrames} 帧 @ ${fps}fps）：`);
  for (const f of result.files) console.log(`  - ${f}`);
}

main().catch((err) => {
  console.error('✗ 字幕 3.0 执行失败:', err.message);
  process.exit(1);
});
