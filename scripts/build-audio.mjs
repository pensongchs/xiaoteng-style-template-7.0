#!/usr/bin/env node
/**
 * 小滕视频风格 7.0 · 律动开场 × 激昂升华片尾 × 24 类微变调实录音效混音引擎
 * --------------------------------------------------------------------------
 * 1. 自动按需下载并全局缓存 24 类实听精选 Mixkit 音效（~/.cache/xiaoteng-template-7-0/audio/）
 * 2. 自动按需下载并全局缓存 8 首实听精选 Mixkit 纯音乐（律动开场 / 推进解析 / 激昂升华片尾）
 * 3. 双段人声口袋避让 EQ（350Hz -2.0dB + 2.4kHz -4.2dB）+ 60ms 前瞻平滑侧链压低（说话稳托不打架，气口律动立刻弹出）
 * 4. 支持 audioDrops 金句停顿抽离（-12dB 制造呼吸顿挫）
 * 5. 同类连续音效施加 0.94×–1.06× 确定性微变调防腻 + 10ms RMS 峰值 ±1 帧精准对齐
 * 6. 输出说话段人声 vs BGM 清晰余量检测日志
 */
import {alignEpisode, readTiming} from './sync.mjs';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const cacheAudioDir = path.join(os.homedir(), '.cache', 'xiaoteng-template-7-0', 'audio');
const sfxCacheDir = path.join(cacheAudioDir, 'sfx');
const musicCacheDir = path.join(cacheAudioDir, 'music');
fs.mkdirSync(sfxCacheDir, {recursive: true});
fs.mkdirSync(musicCacheDir, {recursive: true});

const episodePath = path.join(rootDir, 'src/episode.json');
const episode = JSON.parse(fs.readFileSync(episodePath, 'utf8'));
if (!episode.isDemo) alignEpisode(episode, readTiming(rootDir));
const FPS = episode.fps || 30;
const TOTAL_FRAMES = episode.totalFrames;
const SR = 48000;
const durationSec = TOTAL_FRAMES / FPS;
const N = Math.ceil(durationSec * SR);

export const BGM_LIBRARY = {
  urban_groove: {
    id: 'mixkit_738',
    name: 'Hip Hop 02 (Mixkit 738 · 利落鼓点＋温润电钢 · 默认开场首选)',
    url: 'https://assets.mixkit.co/music/738/738.mp3',
  },
  urban_pulse: {
    id: 'mixkit_623',
    name: 'Deep Urban (Mixkit 623 · 都市律动脉动 · 备选开场)',
    url: 'https://assets.mixkit.co/music/623/623.mp3',
  },
  driving_strings: {
    id: 'mixkit_32',
    name: 'Driving Ambition (Mixkit 32 · 律动钢琴与推进弦乐)',
    url: 'https://assets.mixkit.co/music/32/32.mp3',
  },
  hazy_beat: {
    id: 'mixkit_132',
    name: 'Hazy After Hours (Mixkit 132 · 现代节奏解析)',
    url: 'https://assets.mixkit.co/music/132/132.mp3',
  },
  investigative_piano: {
    id: 'mixkit_614',
    name: 'Silent Descent (Mixkit 614 · 冷静反转/泼冷水专用)',
    url: 'https://assets.mixkit.co/music/614/614.mp3',
  },
  epic_uplift: {
    id: 'mixkit_680',
    name: 'Epic Uplift (Mixkit 680 · 现代电子交响激昂升华 · 默认片尾首选)',
    url: 'https://assets.mixkit.co/music/680/680.mp3',
  },
  rousing_anthem: {
    id: 'mixkit_676',
    name: 'Epical Drums 01 (Mixkit 676 · 史诗震撼鼓点推进 · 备选片尾)',
    url: 'https://assets.mixkit.co/music/676/676.mp3',
  },
  warm_uplift: {
    id: 'mixkit_31',
    name: 'Dreaming Big (Mixkit 31 · 暖心钢琴收束 · 温情选题)',
    url: 'https://assets.mixkit.co/music/31/31.mp3',
  },
};

export const SFX_SPECS = {
  // 17 proven categories from 6.5
  impact_slam: {mixkitId: '788', maxKeep: 0.92, eq: 'highpass=f=36,equalizer=f=80:t=q:w=1.0:g=4.4,equalizer=f=3200:t=q:w=1.2:g=2.5'},
  bass_drop: {mixkitId: '2298', maxKeep: 1.05, eq: 'highpass=f=32,lowpass=f=1800,equalizer=f=68:t=q:w=1.0:g=5.0'},
  drum_stamp: {mixkitId: '488', maxKeep: 0.70, eq: 'highpass=f=45,equalizer=f=110:t=q:w=1.1:g=4.0,equalizer=f=2800:t=q:w=1.2:g=2.5'},
  water_splash: {mixkitId: '1311', maxKeep: 0.90, eq: 'highpass=f=220,equalizer=f=4500:t=q:w=1.1:g=3.5'},
  paper_flip: {mixkitId: '1104', maxKeep: 0.45, eq: 'highpass=f=260,equalizer=f=3800:t=q:w=1.2:g=3.5'},
  coin_sparkle: {mixkitId: '1993', maxKeep: 0.80, eq: 'highpass=f=420,equalizer=f=5200:t=q:w=1.2:g=3.0'},
  magic_sweep: {mixkitId: '2350', maxKeep: 0.98, eq: 'highpass=f=340,equalizer=f=4200:t=q:w=1.2:g=2.8'},
  gear_lock: {mixkitId: '1131', maxKeep: 0.34, eq: 'highpass=f=220,equalizer=f=3400:t=q:w=1.1:g=3.5'},
  type_tick: {mixkitId: '1386', maxKeep: 0.24, eq: 'highpass=f=300,equalizer=f=4000:t=q:w=1.2:g=3.8'},
  mouse_click: {mixkitId: '1113', maxKeep: 0.28, eq: 'highpass=f=280,equalizer=f=4200:t=q:w=1.2:g=4.0'},
  fast_swoosh: {mixkitId: '1486', maxKeep: 0.60, eq: 'highpass=f=160,equalizer=f=2600:t=q:w=1.1:g=2.5'},
  whoosh_air: {mixkitId: '1492', maxKeep: 0.82, eq: 'highpass=f=110,equalizer=f=240:t=q:w=1.1:g=2.5,equalizer=f=3200:t=q:w=1.2:g=2.0'},
  glass_tick: {mixkitId: '2568', maxKeep: 0.28, eq: 'highpass=f=240,equalizer=f=4200:t=q:w=1.2:g=3.5'},
  shutter_snap: {mixkitId: '1430', maxKeep: 0.38, eq: 'highpass=f=200,equalizer=f=3800:t=q:w=1.2:g=3.2'},
  chime_ok: {mixkitId: '2354', maxKeep: 0.72, eq: 'highpass=f=280,equalizer=f=4400:t=q:w=1.2:g=3.0'},
  alert_buzz: {mixkitId: '2182', maxKeep: 0.62, eq: 'highpass=f=55,lowpass=f=3400,equalizer=f=115:t=q:w=1.1:g=3.8'},
  pop_bubble: {mixkitId: '2358', maxKeep: 0.32, eq: 'highpass=f=160,equalizer=f=3200:t=q:w=1.2:g=3.2'},
  // 7 new ear-verified categories for 7.0
  cinematic_riser: {mixkitId: '1088', maxKeep: 1.65, eq: 'highpass=f=180,equalizer=f=3600:t=q:w=1.2:g=2.6'},
  vault_lock: {mixkitId: '2858', maxKeep: 0.65, eq: 'highpass=f=110,equalizer=f=2600:t=q:w=1.2:g=3.2'},
  paper_tear: {mixkitId: '2380', maxKeep: 0.75, eq: 'highpass=f=320,equalizer=f=4400:t=q:w=1.2:g=3.4'},
  card_deal: {mixkitId: '2002', maxKeep: 0.48, eq: 'highpass=f=240,equalizer=f=3800:t=q:w=1.2:g=3.0'},
  camera_zoom: {mixkitId: '772', maxKeep: 0.78, eq: 'highpass=f=140,equalizer=f=3000:t=q:w=1.2:g=2.4'},
  sub_boom: {mixkitId: '2908', maxKeep: 1.35, eq: 'highpass=f=30,lowpass=f=2400,equalizer=f=64:t=q:w=1.0:g=4.6'},
  countdown_tick: {mixkitId: '1059', maxKeep: 0.32, eq: 'highpass=f=380,equalizer=f=4200:t=q:w=1.2:g=3.4'},
};

async function ensureMusicTrack(trackKey) {
  const t = BGM_LIBRARY[trackKey];
  if (!t) throw new Error(`未知配乐曲目：${trackKey}（可选：${Object.keys(BGM_LIBRARY).join(' | ')}）`);
  const dst = path.join(musicCacheDir, `${t.id}.mp3`);
  if (fs.existsSync(dst) && fs.statSync(dst).size > 200000) return {path: dst, meta: t};
  console.log(`↓ 下载录音室配乐 ${t.name}...`);
  const res = await fetch(t.url, {headers: {'User-Agent': 'Mozilla/5.0'}, signal: AbortSignal.timeout(45000)});
  if (!res.ok) throw new Error(`下载配乐失败 HTTP ${res.status}: ${t.url}`);
  fs.writeFileSync(dst, Buffer.from(await res.arrayBuffer()));
  return {path: dst, meta: t};
}

async function ensureStudioSFX(catName) {
  const spec = SFX_SPECS[catName];
  if (!spec) throw new Error(`未知音效类别：${catName}`);
  const cleanWav = path.join(sfxCacheDir, `v70_${catName}.wav`);
  if (fs.existsSync(cleanWav) && fs.statSync(cleanWav).size > 2000) {
    return {wav: cleanWav, source: `Mixkit SFX #${spec.mixkitId}`};
  }
  const tmpMp3 = path.join(sfxCacheDir, `${catName}_${spec.mixkitId}.mp3`);
  if (!fs.existsSync(tmpMp3) || fs.statSync(tmpMp3).size < 800) {
    const mp3Url = `https://assets.mixkit.co/active_storage/sfx/${spec.mixkitId}/${spec.mixkitId}-preview.mp3`;
    const res = await fetch(mp3Url, {headers: {'User-Agent': 'Mozilla/5.0'}, signal: AbortSignal.timeout(20000)});
    if (!res.ok) throw new Error(`下载音效失败 HTTP ${res.status}: ${mp3Url}`);
    fs.writeFileSync(tmpMp3, Buffer.from(await res.arrayBuffer()));
  }
  const fadeOutSt = Math.max(0.04, spec.maxKeep - 0.08).toFixed(3);
  execFileSync('ffmpeg', [
    '-y', '-v', 'error', '-i', tmpMp3,
    '-t', String(spec.maxKeep),
    '-af', `silenceremove=start_periods=1:start_threshold=-45dB:start_duration=0.008,${spec.eq},afade=t=in:d=0.004,afade=t=out:st=${fadeOutSt}:d=0.08,loudnorm=I=-13.5:TP=-1.0:LRA=7`,
    '-ar', String(SR), '-ac', '2', '-c:a', 'pcm_s16le', cleanWav,
  ]);
  return {wav: cleanWav, source: `Mixkit SFX #${spec.mixkitId}`};
}

function decodeAudioToStereoFloat(filePath, extraFilter = '') {
  const args = ['-v', 'error', '-i', filePath];
  if (extraFilter) args.push('-af', extraFilter);
  args.push('-ac', '2', '-ar', String(SR), '-f', 'f32le', '-');
  const buf = execFileSync('ffmpeg', args, {maxBuffer: 256 * 1024 * 1024});
  const f32 = new Float32Array(buf.buffer, buf.byteOffset, buf.byteLength / 4);
  const frames = f32.length / 2;
  const L = new Float32Array(frames);
  const R = new Float32Array(frames);
  for (let i = 0; i < frames; i++) {
    L[i] = f32[i * 2];
    R[i] = f32[i * 2 + 1];
  }
  return {L, R, frames};
}

function parseWavStereoFloat(filePath) {
  const buf = fs.readFileSync(filePath);
  let pos = 12;
  let channels = 2;
  let dataOffset = 44;
  let dataSize = buf.length - 44;
  while (pos + 8 <= buf.length) {
    const id = buf.toString('ascii', pos, pos + 4);
    const size = buf.readUInt32LE(pos + 4);
    if (id === 'fmt ') channels = buf.readUInt16LE(pos + 10);
    else if (id === 'data') {
      dataOffset = pos + 8;
      dataSize = Math.min(size, buf.length - dataOffset);
      break;
    }
    pos += 8 + size + (size % 2);
  }
  const frames = Math.floor(dataSize / (2 * channels));
  const L = new Float32Array(frames);
  const R = new Float32Array(frames);
  for (let i = 0; i < frames; i++) {
    const o = dataOffset + i * 2 * channels;
    const vl = buf.readInt16LE(o) / 32768;
    const vr = channels > 1 ? buf.readInt16LE(o + 2) / 32768 : vl;
    L[i] = vl;
    R[i] = vr;
  }
  return {L, R, frames};
}

function findRmsPeakOffset(L, R) {
  const win = Math.floor(0.01 * SR);
  let maxE = -1;
  let peakIdx = 0;
  for (let i = 0; i < Math.min(L.length, Math.floor(0.32 * SR)); i += Math.floor(win / 2)) {
    let e = 0;
    const end = Math.min(L.length, i + win);
    for (let j = i; j < end; j++) e += L[j] * L[j] + R[j] * R[j];
    if (e > maxE) {
      maxE = e;
      peakIdx = i + Math.floor(win / 2);
    }
  }
  return peakIdx;
}

/** Deterministic linear resampling for subtle pitch variation (0.94×–1.06×) */
function sampleLinear(arr, pos) {
  const i = Math.floor(pos);
  if (i < 0 || i >= arr.length - 1) return 0;
  const f = pos - i;
  return arr[i] + (arr[i + 1] - arr[i]) * f;
}

function writeWavStereo(filePath, L, R) {
  const frames = L.length;
  const dataSize = frames * 4;
  const buf = Buffer.alloc(44 + dataSize);
  buf.write('RIFF', 0);
  buf.writeUInt32LE(36 + dataSize, 4);
  buf.write('WAVE', 8);
  buf.write('fmt ', 12);
  buf.writeUInt32LE(16, 16);
  buf.writeUInt16LE(1, 20);
  buf.writeUInt16LE(2, 22);
  buf.writeUInt32LE(SR, 24);
  buf.writeUInt32LE(SR * 4, 28);
  buf.writeUInt16LE(4, 32);
  buf.writeUInt16LE(16, 34);
  buf.write('data', 36);
  buf.writeUInt32LE(dataSize, 40);
  for (let i = 0; i < frames; i++) {
    const sl = Math.max(-1, Math.min(1, Math.tanh(L[i] * 0.96) / Math.tanh(0.96)));
    const sr = Math.max(-1, Math.min(1, Math.tanh(R[i] * 0.96) / Math.tanh(0.96)));
    buf.writeInt16LE(Math.round(sl * 32767), 44 + i * 4);
    buf.writeInt16LE(Math.round(sr * 32767), 44 + i * 4 + 2);
  }
  fs.mkdirSync(path.dirname(filePath), {recursive: true});
  fs.writeFileSync(filePath, buf);
}

async function main() {
  console.log(`=== 小滕视频风格 7.0 音频引擎 (${durationSec.toFixed(2)}s / ${TOTAL_FRAMES} 帧 @ 48kHz Stereo) ===`);

  const bgmL = new Float32Array(N);
  const bgmR = new Float32Array(N);
  const sfxL = new Float32Array(N);
  const sfxR = new Float32Array(N);

  // 1. Voiceover Envelope with 60ms Lookahead Smooth Sidechain Ducking
  const voiceEnv = new Float32Array(N);
  const rawVoicePeak = new Float32Array(N);
  let hasVoice = false;
  let voData = null;
  const voSrc = episode.audio?.voiceoverSrc ? path.join(rootDir, 'public', episode.audio.voiceoverSrc) : null;
  if (voSrc && fs.existsSync(voSrc)) {
    voData = parseWavStereoFloat(voSrc);
    hasVoice = true;
    const lookahead = Math.floor(0.06 * SR); // 60ms anticipation before narrator speaks!
    for (let i = 0; i < N; i++) {
      rawVoicePeak[i] = i < voData.frames ? Math.max(Math.abs(voData.L[i]), Math.abs(voData.R[i])) : 0;
    }
    let env = 0;
    const atk = 0.0045;
    const rel = 0.00016; // ~220ms smooth release so groove pops back naturally in pauses
    for (let i = 0; i < N; i++) {
      const lookIdx = Math.min(N - 1, i + lookahead);
      const target = Math.max(rawVoicePeak[i], rawVoicePeak[lookIdx]);
      env += (target > env ? atk : rel) * (target - env);
      voiceEnv[i] = Math.min(1, env * 5.4);
    }
    const spf = Math.floor(SR / FPS);
    const levels = [];
    for (let f = 0; f < TOTAL_FRAMES; f++) {
      const idx = Math.min(N - 1, f * spf + Math.floor(spf / 2));
      levels.push(Number(voiceEnv[idx].toFixed(3)));
    }
    episode.voiceLevels = levels;
    console.log(`✓ 已载入人声包络（含 60ms 前瞻侧链）并同步 ${levels.length} 帧音浪数据。`);
  } else {
    console.log('↷ 当前工程未配置真人原声 voiceover.wav（样片模式），跳过人声避让计算。');
  }

  // 2. Build Golden-Line Audio Drops Multiplier Curve
  const dropCurve = new Float32Array(N);
  dropCurve.fill(1.0);
  const audioDrops = episode.audio?.audioDrops ?? [];
  for (const d of audioDrops) {
    const s0 = Math.max(0, Math.floor((d.startFrame / FPS) * SR));
    const s1 = Math.min(N, Math.ceil((d.endFrame / FPS) * SR));
    const db = d.db ?? 12;
    const floorGain = Math.pow(10, -db / 20);
    const rampIn = Math.floor(0.08 * SR);
    const rampOut = Math.floor(0.14 * SR);
    for (let i = s0; i < s1; i++) {
      const local = i - s0;
      const remain = s1 - 1 - i;
      let mult = floorGain;
      if (local < rampIn) mult = 1 - (1 - floorGain) * (local / rampIn);
      else if (remain < rampOut) mult = 1 - (1 - floorGain) * (remain / rampOut);
      dropCurve[i] = Math.min(dropCurve[i], mult);
    }
  }
  if (audioDrops.length) console.log(`✓ 已配置 ${audioDrops.length} 处金句 audioDrop 抽离呼吸段。`);

  // 3. Render Multi-Stage Real Studio Rhythmic/Epic BGM (Dual-Band Vocal-Pocket EQ!)
  const bgmStages = episode.audio?.bgmStages ?? [];
  const loadedBgm = {};
  for (const st of bgmStages) {
    if (!loadedBgm[st.track]) {
      const {path: mp3Path, meta} = await ensureMusicTrack(st.track);
      const pcm = decodeAudioToStereoFloat(
        mp3Path,
        'highpass=f=42,equalizer=f=350:t=q:w=1.2:g=-2.0,equalizer=f=2400:t=q:w=1.0:g=-4.2,lowpass=f=15000',
      );
      loadedBgm[st.track] = {pcm, meta};
    }
    const {pcm} = loadedBgm[st.track];
    const s0 = Math.max(0, Math.floor(st.startSec * SR));
    const s1 = Math.min(N, Math.ceil(st.endSec * SR));
    const fadeSamples = Math.floor(1.2 * SR);
    const offsetSamples = Math.floor((st.offsetSec ?? 0) * SR);
    const baseGain = st.gain ?? 0.22;

    for (let i = s0; i < s1; i++) {
      const local = i - s0;
      const remain = s1 - 1 - i;
      let env = 1;
      if (local < fadeSamples) env = Math.min(env, local / fadeSamples);
      if (remain < fadeSamples) env = Math.min(env, remain / fadeSamples);
      // 60ms lookahead ducking: full groove energy on intro/pauses, clean 46% pocket duck under voice!
      const duck = 1 - 0.46 * voiceEnv[i];
      const srcIdx = (offsetSamples + local) % pcm.frames;
      const g = baseGain * env * duck * dropCurve[i];
      bgmL[i] += pcm.L[srcIdx] * g;
      bgmR[i] += pcm.R[srcIdx] * g;
    }
  }
  console.log(`✓ 已混入 ${bgmStages.length} 段 7.0 律动/激昂实录配乐。`);

  // 4. Mix 24-Category Studio SFX (Deterministic Pitch Variation 0.94×–1.06×, RMS Peak-Aligned ±1f)
  const sfxEvents = episode.audio?.sfxEvents ?? [];
  const usedCats = [...new Set(sfxEvents.map((e) => e.cat))];
  const loadedSfx = {};
  for (const cat of usedCats) {
    const info = await ensureStudioSFX(cat);
    const pcm = parseWavStereoFloat(info.wav);
    const peakOffset = findRmsPeakOffset(pcm.L, pcm.R);
    loadedSfx[cat] = {pcm, peakOffset, source: info.source};
  }

  const catCounts = {};
  for (const ev of sfxEvents) {
    const entry = loadedSfx[ev.cat];
    if (!entry) continue;
    const idxCount = catCounts[ev.cat] ?? 0;
    catCounts[ev.cat] = idxCount + 1;
    // Subtle deterministic pitch variation prevents mechanical fatigue across repeated cards/ticks
    const pitchSteps = [1.0, 1.045, 0.96, 1.025, 0.945, 1.06, 0.985];
    const noPitchCats = new Set(['bass_drop', 'sub_boom', 'impact_slam', 'water_splash', 'chime_ok']);
    const pitch = noPitchCats.has(ev.cat) ? 1.0 : pitchSteps[idxCount % pitchSteps.length];

    const scaledPeak = Math.round(entry.peakOffset / pitch);
    const targetSample = Math.round((ev.frame / FPS) * SR);
    const startSample = targetSample - scaledPeak;
    const isHeavy = ['impact_slam', 'bass_drop', 'sub_boom', 'drum_stamp', 'water_splash'].includes(ev.cat);
    const baseMult = isHeavy ? 0.84 : 0.72;
    const gain = (ev.gain ?? 0.72) * baseMult;
    const outLen = Math.floor(entry.pcm.frames / pitch);

    for (let j = 0; j < outLen; j++) {
      const idx = startSample + j;
      if (idx < 0 || idx >= N) continue;
      const srcPos = j * pitch;
      const sl = sampleLinear(entry.pcm.L, srcPos);
      const sr = sampleLinear(entry.pcm.R, srcPos);
      const duck = 1 - 0.14 * voiceEnv[idx];
      sfxL[idx] += sl * gain * duck;
      sfxR[idx] += sr * gain * duck;
    }
  }

  // Combine BGM + SFX bed
  const outL = new Float32Array(N);
  const outR = new Float32Array(N);
  for (let i = 0; i < N; i++) {
    outL[i] = bgmL[i] + sfxL[i];
    outR[i] = bgmR[i] + sfxR[i];
  }

  // 5. Optional Vocal-vs-BGM Headroom Sanity Check
  if (hasVoice && voData) {
    let vSum = 0;
    let bSum = 0;
    let cnt = 0;
    for (let i = 0; i < Math.min(N, voData.frames); i += 4) {
      if (voiceEnv[i] > 0.38) {
        vSum += 0.5 * (voData.L[i] * voData.L[i] + voData.R[i] * voData.R[i]);
        bSum += 0.5 * (bgmL[i] * bgmL[i] + bgmR[i] * bgmR[i]);
        cnt++;
      }
    }
    if (cnt > 100) {
      const vDb = 10 * Math.log10(Math.max(1e-9, vSum / cnt));
      const bDb = 10 * Math.log10(Math.max(1e-9, bSum / cnt));
      const margin = vDb - bDb;
      console.log(`♪ 人声清晰余量核查：说话段人声 ${vDb.toFixed(1)} dB vs BGM ${bDb.toFixed(1)} dB（净余量 ${margin.toFixed(1)} dB）`);
      if (margin < 10) {
        console.warn(`⚠ 提示：说话段 BGM 略响（余量 ${margin.toFixed(1)} dB < 10 dB），建议适当调低对应 bgmStages.gain。`);
      }
    }
  }

  const outWav = path.join(rootDir, 'public/audio/music_sfx_bed.wav');
  writeWavStereo(outWav, outL, outR);

  episode.audio = episode.audio || {};
  episode.audio.musicSfxBedSrc = 'audio/music_sfx_bed.wav';
  fs.writeFileSync(episodePath, JSON.stringify(episode, null, 2) + '\n');

  const manifest = {
    engine: 'xiaoteng-style-template-7.0',
    generatedAt: new Date().toISOString(),
    durationSec: Number(durationSec.toFixed(3)),
    bgmTracksUsed: Object.values(loadedBgm).map((x) => x.meta),
    sfxCategoriesUsed: Object.fromEntries(
      Object.entries(loadedSfx).map(([k, v]) => [k, {source: v.source, peakOffsetMs: Number(((v.peakOffset / SR) * 1000).toFixed(1))}]),
    ),
    sfxEventCount: sfxEvents.length,
    audioDropCount: audioDrops.length,
  };
  fs.writeFileSync(path.join(rootDir, 'public/audio/audio-manifest.json'), JSON.stringify(manifest, null, 2) + '\n');
  console.log(`✓ 已完成 ${sfxEvents.length} 处微变调实录音效混音（覆盖 ${usedCats.length} 类）-> public/audio/music_sfx_bed.wav`);
}

main().catch((err) => {
  console.error('✗ 音频合成失败:', err.message);
  process.exit(1);
});
