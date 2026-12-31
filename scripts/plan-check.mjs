#!/usr/bin/env node
/**
 * 小滕视频风格 7.0 · 16 项导演级自动化分镜质检 (npm run plan:check)
 * -------------------------------------------------------------------
 * 在 6.5 全部 12 项工程底线基础上，新增 4 项反 PPT 导演硬门禁：
 *   13-ANTI-PPT-OPENING  ：片头 ≤ 11s、前 45s 纯居中文字 ≤ 35%、严禁连续居中标题、前 35s 必含图文/MG 变奏
 *   14-FIVE-TRACK-VARIETY：五赛道反重复（相邻不撞同赛道、单模块 ≤ 2 次、60s 以上覆盖 ≥ 4 赛道）
 *   15-VISUAL-IMAGES     ：按文案多生图密度校验（--no-images 或 noImages: true 可显式降级）
 *   16-TYPOGRAPHY-CLEAN  ：大标题/副标题/核心判断句零中文逗号
 */
import {alignEpisode, readTiming} from './sync.mjs';
import fs from 'node:fs';
import path from 'node:path';
import {checkReview} from './media-check.mjs';
import {slots} from './media-plan.mjs';
import {fileURLToPath} from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const argv = process.argv.slice(2);
const args = new Set(argv);
const forRender = args.has('--render');
const noImagesFlag = args.has('--no-images');
const epArgIdx = argv.indexOf('--episode');
const episodePath = epArgIdx >= 0 ? path.resolve(argv[epArgIdx + 1]) : path.join(rootDir, 'src/episode.json');

const VALID_SURFACES = new Set(['ivory', 'bronze', 'jade', 'obsidian', 'vermilion']);
const VALID_SFX = new Set([
  'impact_slam', 'bass_drop', 'drum_stamp', 'water_splash', 'paper_flip', 'coin_sparkle',
  'magic_sweep', 'gear_lock', 'type_tick', 'mouse_click', 'fast_swoosh', 'whoosh_air',
  'glass_tick', 'shutter_snap', 'chime_ok', 'alert_buzz', 'pop_bubble',
  'cinematic_riser', 'vault_lock', 'paper_tear', 'card_deal', 'camera_zoom', 'sub_boom', 'countdown_tick',
]);
const VALID_BGM = new Set([
  'urban_groove', 'urban_pulse', 'driving_strings', 'hazy_beat',
  'investigative_piano', 'epic_uplift', 'rousing_anthem', 'warm_uplift',
]);

export const TRACK_MAP = {
  // 赛道一：开场与叙事锚点
  openingHook: 'track1_opening',
  hookMontage: 'track1_opening',
  hookSplitDuel: 'track1_opening',
  kineticStatement: 'track1_opening',
  hostMagazineCard: 'track1_opening',
  // 赛道二：定制图文画廊与靶点标图
  splitPhotoDuel: 'track2_gallery',
  photoCalloutStage: 'track2_gallery',
  accordionGallery: 'track2_gallery',
  flipRevealCards: 'track2_gallery',
  spatialGallery3D: 'track2_gallery',
  fanDeckShowcase: 'track2_gallery',
  dossierFolder: 'track2_gallery',
  shredEvidenceList: 'track2_gallery',
  // 赛道三：动态 MG 机理与因果空间
  prismForkRibbons: 'track3_mg',
  policyCompassOrbit: 'track3_mg',
  framelessFloorLaser: 'track3_mg',
  brassBalanceScale: 'track3_mg',
  pipSlideSheet: 'track3_mg',
  cometTimeline: 'track3_mg',
  causalArcFlow: 'track3_mg',
  buildingElevationLab: 'track3_mg',
  sunlightSpacingLab: 'track3_mg',
  windAcousticFlow: 'track3_mg',
  districtRadiusRadar: 'track3_mg',
  commuteTimeVsSpace: 'track3_mg',
  // 赛道四：精雕数据可视化
  divergingBar3D: 'track4_data',
  swissPressureGauge: 'track4_data',
  rateWaterfallPair: 'track4_data',
  fiscalSankeyFlow: 'track4_data',
  dualCitySparkHud: 'track4_data',
  economistLadder3D: 'track4_data',
  areaEfficiencyBreakdown: 'track4_data',
  costLayerWallet: 'track4_data',
  donutBreakdownChart: 'track4_data',
  groupedBarCompare3D: 'track4_data',
  radarScoreDuel: 'track4_data',
  negotiationPriceLadder: 'track4_data',
  housingLifecycleCurve: 'track4_data',
  // 赛道五：档案对照与激昂升华片尾
  newsprintCommunique: 'track5_editorial',
  archiveDiff: 'track5_editorial',
  materialBanners: 'track5_editorial',
  slashedConsensus: 'track5_editorial',
  threeMaterialPillars: 'track5_editorial',
  ivoryMagazineOutro: 'track5_editorial',
  inspectionChecklistBoard: 'track5_editorial',
  radialMythFlip: 'track5_editorial',
};

const CENTER_TEXT_MODULES = new Set(['openingHook', 'kineticStatement', 'hostMagazineCard']);
const OPENING_HOOK_MODULES = new Set(['openingHook', 'hookMontage', 'hookSplitDuel']);
const BANNED_RE = /(必涨|稳赚|保本|绝对赚钱|零风险|抄底神器|100%涨|加微信|私信领|免费领取资料|国家级最佳|第一品牌)/;

const errors = [];
const warnings = [];
const fail = (code, msg) => errors.push(`[${code}] ${msg}`);
const warn = (code, msg) => warnings.push(`[${code}] ${msg}`);

if (!fs.existsSync(episodePath)) {
  console.error('✗ 缺少 src/episode.json');
  process.exit(1);
}
const ep = JSON.parse(fs.readFileSync(episodePath, 'utf8'));
const fps = ep.fps || 30;
const total = ep.totalFrames;
const durationSec = total / fps;
const noImages = noImagesFlag || Boolean(ep.noImages);

// 1. Basic Schema & Demo Guard
if (ep.schemaVersion !== '7.0.0') fail('01-SCHEMA', `schemaVersion 须为 "7.0.0"，当前：${ep.schemaVersion}`);
if (fps !== 30) fail('01-FPS', `固定 30fps，当前：${fps}`);
if (!Number.isInteger(total) || total < 90) fail('01-TOTAL', `totalFrames 不合法：${total}`);
if (forRender && ep.isDemo) {
  fail('01-DEMO', '当前仅有 7.0 示范样片，请先使用当期口播、字幕和分镜完成正式配置。');
}

// 2. Subtitle 3.0 Alignment Clock Lock
if (!ep.isDemo) {
  try {
    alignEpisode(ep, readTiming(rootDir));
  } catch (error) {
    fail('02-CLOCK', error.message);
  }
}

// 3. Scene Continuity & Module Validity
const scenes = ep.scenes ?? [];
if (!scenes.length) fail('03-SCENES', 'scenes 不能为空。');
let cursor = 0;
for (let i = 0; i < scenes.length; i++) {
  const s = scenes[i];
  if (!Object.hasOwn(TRACK_MAP, s.module)) fail('03-MODULE', `场景 ${s.id} 使用了未注册模块：${s.module}`);
  if (!VALID_SURFACES.has(s.primarySurface)) fail('03-SURFACE', `场景 ${s.id} primarySurface 非法：${s.primarySurface}`);
  if (s.startFrame !== cursor) fail('03-GAP', `场景 ${s.id} startFrame=${s.startFrame} 与上一幕 endFrame=${cursor} 未无缝衔接。`);
  if (s.endFrame <= s.startFrame) fail('03-LEN', `场景 ${s.id} 时长必须 > 0。`);
  cursor = s.endFrame;
}
if (scenes.length && cursor !== total) fail('03-END', `末幕 endFrame=${cursor} 必须等于 totalFrames=${total}。`);

// 4. First-60s Rapid Pacing Rule
const first60End = Math.min(total, 60 * fps);
const beatFrames = new Set([0]);
for (const s of scenes) {
  if (s.startFrame < first60End) beatFrames.add(s.startFrame);
  const walk = (obj) => {
    if (!obj || typeof obj !== 'object') return;
    if (Array.isArray(obj)) {
      obj.forEach(walk);
      return;
    }
    for (const [k, v] of Object.entries(obj)) {
      if (typeof v === 'number' && (k === 'at' || k.endsWith('At')) && v >= 0 && v < first60End) beatFrames.add(v);
      else if (typeof v === 'object') walk(v);
    }
  };
  walk(s.props);
}
const sortedBeats = [...beatFrames].sort((a, b) => a - b);
let maxEarlyGap = 0;
let worstGapPair = [0, 0];
for (let i = 1; i < sortedBeats.length; i++) {
  const gap = sortedBeats[i] - sortedBeats[i - 1];
  if (gap > maxEarlyGap) {
    maxEarlyGap = gap;
    worstGapPair = [sortedBeats[i - 1], sortedBeats[i]];
  }
}
if (maxEarlyGap > 165) {
  fail('04-PACE', `前 60 秒存在长达 ${(maxEarlyGap / fps).toFixed(1)}s 的静态空档（帧 ${worstGapPair[0]}→${worstGapPair[1]}），上限 5.5s。`);
} else if (maxEarlyGap > 135) {
  warn('04-PACE', `前 60 秒最大视觉间隔为 ${(maxEarlyGap / fps).toFixed(1)}s，建议控制在 4.5s 以内。`);
}

// 5. Five-Material Aesthetic Diversity Check
if (scenes.length >= 4) {
  const uniqueSurfaces = new Set(scenes.map((s) => s.primarySurface));
  if (uniqueSurfaces.size < 3) {
    fail('05-MATERIAL', `全片仅使用了 ${uniqueSurfaces.size} 种主材质，至少需交替使用 3 种以上五材质。`);
  }
  let streak = 1;
  for (let i = 1; i < scenes.length; i++) {
    if (scenes[i].primarySurface === scenes[i - 1].primarySurface) {
      streak++;
      if (streak >= 3 && scenes[i].primarySurface !== 'ivory') {
        fail('05-STREAK', `连续 3 幕使用同一种深色材质 (${scenes[i].primarySurface})，请在幕间交替拉开对比。`);
      }
    } else streak = 1;
  }
}

// 6. Subtitle Hygiene Check
const captions = ep.captions ?? [];
const forbiddenPunct = /[，。！？、；：“”‘’（）()《》【】\[\],!?;:]/;
for (const c of captions) {
  if (c.endFrame <= c.startFrame || c.startFrame < 0 || c.endFrame > total) {
    fail('06-SUB-TIME', `字幕 #${c.id} 时间范围越界。`);
  }
  if (forbiddenPunct.test(c.text)) {
    fail('06-SUB-PUNCT', `字幕 #${c.id} 包含禁止标点：“${c.text}”`);
  }
  if (c.text.replace(/\s+/g, '').length > 26) {
    warn('06-SUB-LEN', `字幕 #${c.id} 偏长：“${c.text}”`);
  }
  if (!Array.isArray(c.hl) || c.hl.length < 1 || c.hl.length > 2) {
    fail('06-SUB-HL', `字幕 #${c.id} 必须标注 1–2 个重点词 hl：“${c.text}”`);
  } else {
    for (const w of c.hl) {
      if (!c.text.includes(w)) fail('06-SUB-HL-MATCH', `字幕 #${c.id} 重点词 “${w}” 未出现在正文中。`);
    }
  }
}

// 7. Media Readiness Check
if (!ep.isDemo) {
  try {
    const jobs = checkReview(rootDir, ep);
    console.log('素材分工', ...['video', 'image', 'mg'].map((k) => k + ' ' + jobs.filter((j) => j.kind === k).length));
  } catch (e) {
    fail('07-MEDIA', e.message);
  }
}

// 8. SFX Catalog & Density Check
const sfxEvents = ep.audio?.sfxEvents ?? [];
if (!sfxEvents.length) warn('08-SFX-EMPTY', '尚未配置任何抓耳音效 sfxEvents。');
const sortedSfx = [...sfxEvents].sort((a, b) => a.frame - b.frame);
for (let i = 0; i < sortedSfx.length; i++) {
  const ev = sortedSfx[i];
  if (!VALID_SFX.has(ev.cat)) fail('08-SFX-CAT', `未知音效类别：${ev.cat}`);
  if (ev.frame < 0 || ev.frame >= total) fail('08-SFX-RANGE', `音效帧 ${ev.frame} (${ev.cat}) 超出总时长。`);
  let inWin = 1;
  for (let j = i + 1; j < sortedSfx.length && sortedSfx[j].frame - ev.frame < fps; j++) inWin++;
  if (inWin > 4) warn('08-SFX-DENSE', `帧 ${ev.frame} 附近 1 秒内叠加了 ${inWin} 条音效，建议 ≤3 条。`);
}

// 9. BGM Coverage & Track Validation
const bgm = ep.audio?.bgmStages ?? [];
if (!bgm.length) warn('09-BGM-EMPTY', '未配置录音室配乐分段 bgmStages。');
for (const st of bgm) {
  if (!VALID_BGM.has(st.track)) fail('09-BGM-TRACK', `未知 BGM 曲目键名：${st.track}`);
}

// 10. Compliance Check
const jsonStr = JSON.stringify({title: ep.title, scenes: ep.scenes, captions: ep.captions});
const bannedHit = jsonStr.match(BANNED_RE);
if (bannedHit) fail('10-COMPLIANCE', `检测到疑似高危违禁词 “${bannedHit[0]}”。`);

// 11. Fonts Ready Check
for (const f of ['HealthReg.ttf', 'HealthBold.ttf', 'PHBlack.woff2', 'JCSong.ttf']) {
  if (!fs.existsSync(path.join(rootDir, 'public/fonts', f))) {
    fail('11-FONT', `缺少字体 public/fonts/${f}，请先运行 npm run setup。`);
  }
}

// 12. Render Audio Ready Check
if (forRender) {
  if (!captions.length) fail('06-SUB', '缺少当期字幕。');
  if (!ep.audio?.voiceoverSrc) fail('12-VO', '请配置当期原声 audio.voiceoverSrc。');
  else if (!fs.existsSync(path.join(rootDir, 'public', ep.audio.voiceoverSrc))) fail('12-VO', `缺少原声文件 public/${ep.audio.voiceoverSrc}`);
  if (ep.audio?.musicSfxBedSrc && !fs.existsSync(path.join(rootDir, 'public', ep.audio.musicSfxBedSrc))) {
    fail('12-BED', `缺少混音底床 public/${ep.audio.musicSfxBedSrc}，请先运行 npm run build:audio。`);
  }
}

// 13. Anti-PPT Opening Gate (NEW 7.0)
if (scenes.length > 0 && OPENING_HOOK_MODULES.has(scenes[0].module)) {
  const openDur = scenes[0].endFrame - scenes[0].startFrame;
  if (openDur > 11 * fps) {
    fail('13-ANTI-PPT-OPENING', `片头场景 ${scenes[0].id} (${scenes[0].module}) 时长 ${(openDur / fps).toFixed(1)}s 超过上限 11s，请尽早切入图文或 MG！`);
  }
}
const first45End = Math.min(total, 45 * fps);
let centerTextFrames = 0;
let hasEarlyVisualVariety = false;
for (let i = 0; i < scenes.length; i++) {
  const s = scenes[i];
  const overlapStart = Math.max(0, s.startFrame);
  const overlapEnd = Math.min(first45End, s.endFrame);
  if (overlapEnd > overlapStart && CENTER_TEXT_MODULES.has(s.module)) {
    centerTextFrames += overlapEnd - overlapStart;
  }
  if (i > 0 && CENTER_TEXT_MODULES.has(s.module) && CENTER_TEXT_MODULES.has(scenes[i - 1].module)) {
    fail('13-ANTI-PPT-OPENING', `相邻两幕 ${scenes[i - 1].id} (${scenes[i - 1].module}) 与 ${s.id} (${s.module}) 连续使用纯居中文字模块，PPT 感过重！`);
  }
  if (s.startFrame < Math.min(total, 35 * fps)) {
    const tr = TRACK_MAP[s.module];
    if (tr === 'track2_gallery' || tr === 'track3_mg' || tr === 'track4_data') hasEarlyVisualVariety = true;
  }
}
if (first45End >= 20 * fps) {
  const ratio = centerTextFrames / first45End;
  if (ratio > 0.35) {
    fail('13-ANTI-PPT-OPENING', `前 45 秒纯居中文字模块占比高达 ${(ratio * 100).toFixed(1)}%（上限 35%），请替换部分幕为配图画廊或 MG 动画！`);
  }
}
if (total >= 30 * fps && !hasEarlyVisualVariety) {
  fail('13-ANTI-PPT-OPENING', '前 35 秒内必须至少包含 1 个「定制配图画廊/标图」或「动态 MG/数据」模块，严禁全片头纯文字！');
}

// 14. Five-Track Anti-Repetition Gate (NEW 7.0)
const moduleCounts = {};
const tracksUsed = new Set();
for (let i = 0; i < scenes.length; i++) {
  const s = scenes[i];
  const tr = TRACK_MAP[s.module];
  if (tr) tracksUsed.add(tr);
  moduleCounts[s.module] = (moduleCounts[s.module] ?? 0) + 1;
  if (moduleCounts[s.module] > 2) {
    fail('14-FIVE-TRACK-VARIETY', `模块 ${s.module} 全片使用了 ${moduleCounts[s.module]} 次（上限 2 次），请轮换其他模块保持新鲜感！`);
  }
  if (i > 0 && scenes[i].module === scenes[i - 1].module) {
    fail('14-FIVE-TRACK-VARIETY', `相邻两幕重复使用同一模块：${s.module}`);
  } else if (i > 0 && tr && TRACK_MAP[scenes[i - 1].module] === tr) {
    fail('14-FIVE-TRACK-VARIETY', `相邻两幕 ${scenes[i - 1].id} 与 ${s.id} 连续撞在同一视觉赛道（${tr}），请交错编排！`);
  }
}
if (durationSec >= 60 && tracksUsed.size < 4) {
  fail('14-FIVE-TRACK-VARIETY', `全片 ≥ 60s 时至少需覆盖 4 个视觉赛道，当前仅 ${tracksUsed.size} 个（${[...tracksUsed].join(', ')}）。`);
}

// 15. Custom Image Density Gate (NEW 7.0)
if (!ep.isDemo && !noImages && durationSec >= 45) {
  let imageSlotCount = 0;
  for (const s of scenes) {
    for (const [obj, key] of slots(s)) {
      if (obj[key]?.kind === 'image' && obj[key]?.src && !obj[key].src.startsWith('ambient:')) imageSlotCount++;
    }
  }
  const minImages = Math.max(3, Math.floor(durationSec / 25));
  if (imageSlotCount < minImages) {
    fail(
      '15-VISUAL-IMAGES',
      `当前 ${durationSec.toFixed(0)}s 视频仅规划了 ${imageSlotCount} 张定制配图（7.0 要求 ≥ ${minImages} 张，约 2 分钟 5–8 张）；无生图环境请显式传 --no-images 或设 "noImages": true。`,
    );
  }
}

// 16. Zero Chinese Comma in Headlines / Subtitles Gate (NEW 7.0)
for (const s of scenes) {
  const p = s.props ?? {};
  const titleFields = ['title', 'titleBeforeTwist', 'titleAfterTwist', 'bigLine1', 'bigLine2', 'sheetTitle', 'headline', 'mythText', 'truthText'];
  for (const k of titleFields) {
    if (typeof p[k] === 'string' && p[k].includes('，')) {
      fail('16-TYPOGRAPHY-CLEAN', `场景 ${s.id} 字段 props.${k} 包含中文逗号 “，”：“${p[k]}”（请改为空格或 · 分隔）。`);
    }
  }
  if (Array.isArray(p.titleBeats)) {
    for (const b of p.titleBeats) {
      if (typeof b.title === 'string' && b.title.includes('，')) {
        fail('16-TYPOGRAPHY-CLEAN', `场景 ${s.id} 片头标题包含中文逗号 “，”：“${b.title}”`);
      }
    }
  }
}

console.log(`=== 小滕视频风格 7.0 导演质检报告 (${ep.episodeId}) ===`);
console.log(
  `场景数：${scenes.length} ｜ 覆盖赛道：${tracksUsed.size}/5 ｜ 总帧数：${total} (${durationSec.toFixed(2)}s) ｜ 字幕：${captions.length} 句 ｜ 音效：${sfxEvents.length} 处`,
);
if (warnings.length) {
  console.log('\n提示 (Warnings):');
  warnings.forEach((w) => console.log(`  ⚠ ${w}`));
}
if (errors.length) {
  console.log('\n未通过 (Errors):');
  errors.forEach((e) => console.error(`  ✗ ${e}`));
  process.exit(1);
}
console.log('\n✓ 全部 16 项导演级自动化质检通过！');
