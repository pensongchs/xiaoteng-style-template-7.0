import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const checker = path.join(__dirname, 'plan-check.mjs');

function runCheck(ep, extraArgs = []) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'xt70-qa-'));
  const epPath = path.join(dir, 'ep.json');
  fs.writeFileSync(epPath, JSON.stringify(ep, null, 2));
  const res = spawnSync(process.execPath, [checker, '--episode', epPath, ...extraArgs], {encoding: 'utf8'});
  fs.rmSync(dir, {recursive: true, force: true});
  return res;
}

function validDemoBlueprint() {
  return {
    schemaVersion: '7.0.0',
    episodeId: 'test_ok',
    title: '测试样片',
    fps: 30,
    totalFrames: 900,
    isDemo: true,
    brand: {tagline: '理性判断'},
    audio: {
      bgmStages: [
        {startSec: 0, endSec: 15, track: 'urban_groove', gain: 0.2},
        {startSec: 15, endSec: 30, track: 'epic_uplift', gain: 0.22},
      ],
      sfxEvents: [
        {frame: 2, cat: 'cinematic_riser'},
        {frame: 160, cat: 'card_deal'},
        {frame: 780, cat: 'sub_boom'},
      ],
    },
    chapters: [],
    scenes: [
      {id: 's0', module: 'hookSplitDuel', startFrame: 0, endFrame: 150, primarySurface: 'bronze', props: {title: '为什么差距这么大', leftTag: {at: 10}, rightTag: {at: 60}}},
      {id: 's1', module: 'photoCalloutStage', startFrame: 150, endFrame: 285, primarySurface: 'obsidian', props: {title: '采光与楼间距拆解', callouts: [{at: 170}]}},
      {id: 's2', module: 'pipSlideSheet', startFrame: 285, endFrame: 420, primarySurface: 'ivory', props: {title: '关键账目对照', sheetAt: 310, points: [{at: 340}]}},
      {id: 's3', module: 'accordionGallery', startFrame: 420, endFrame: 540, primarySurface: 'jade', props: {title: '三个实景细节', items: [{at: 430}, {at: 480}]}},
      {id: 's4', module: 'swissPressureGauge', startFrame: 540, endFrame: 660, primarySurface: 'bronze', props: {title: '压力表盘评估', bullets: [{at: 560}], gauge: {at: 560, peakAt: 610}}},
      {id: 's5', module: 'causalArcFlow', startFrame: 660, endFrame: 765, primarySurface: 'obsidian', props: {title: '资金流转因果链', leftNode: {at: 670}, midNode: {at: 690}, rightNode: {at: 710}, flowAt: 685}},
      {id: 's6', module: 'ivoryMagazineOutro', startFrame: 765, endFrame: 900, primarySurface: 'ivory', props: {title: '看清信号做决策', previewCard: {at: 780}, likeButton: {at: 790, clickAt: 820}}},
    ],
    captions: [{id: 1, startFrame: 10, endFrame: 90, text: '看清真实信号 理性判断', hl: ['真实信号']}],
  };
}

test('7.0 合格示范蓝图通过全部 16 项导演门禁', () => {
  const res = runCheck(validDemoBlueprint());
  assert.equal(res.status, 0, res.stdout + '\n' + res.stderr);
  assert.match(res.stdout, /16 项/);
});

test('拦截连续使用居中纯文字模块 (13-ANTI-PPT-OPENING)', () => {
  const ep = validDemoBlueprint();
  ep.scenes[0].module = 'openingHook';
  ep.scenes[1].module = 'kineticStatement';
  const res = runCheck(ep);
  assert.notEqual(res.status, 0);
  assert.match(res.stderr, /13-ANTI-PPT-OPENING/);
});

test('拦截前 45 秒居中文字占比过高 (13-ANTI-PPT-OPENING)', () => {
  const ep = validDemoBlueprint();
  ep.scenes[0].module = 'openingHook';
  ep.scenes[0].endFrame = 360;
  ep.scenes[1].startFrame = 360;
  ep.scenes[1].endFrame = 420;
  ep.scenes.splice(2, 1);
  const res = runCheck(ep);
  assert.notEqual(res.status, 0);
  assert.match(res.stderr, /13-ANTI-PPT-OPENING/);
});

test('拦截相邻两幕撞在同一视觉赛道 (14-FIVE-TRACK-VARIETY)', () => {
  const ep = validDemoBlueprint();
  ep.scenes[1].module = 'photoCalloutStage';
  ep.scenes[2].module = 'accordionGallery'; // both track2_gallery
  const res = runCheck(ep);
  assert.notEqual(res.status, 0);
  assert.match(res.stderr, /14-FIVE-TRACK-VARIETY/);
});

test('拦截标题中的中文逗号 (16-TYPOGRAPHY-CLEAN)', () => {
  const ep = validDemoBlueprint();
  ep.scenes[1].props.title = '采光不好，楼间距太近';
  const res = runCheck(ep);
  assert.notEqual(res.status, 0);
  assert.match(res.stderr, /16-TYPOGRAPHY-CLEAN/);
});

test('拦截未知 BGM 曲目与旧 schemaVersion', () => {
  const ep = validDemoBlueprint();
  ep.schemaVersion = '6.5.0';
  ep.audio.bgmStages[0].track = 'silent_descent';
  const res = runCheck(ep);
  assert.notEqual(res.status, 0);
  assert.match(res.stderr, /01-SCHEMA/);
  assert.match(res.stderr, /09-BGM-TRACK/);
});

test('12 款新增房产专属 MG 模块全部在 TRACK_MAP 注册且遵循防撞赛道门禁', () => {
  const newMods = [
    'buildingElevationLab', 'sunlightSpacingLab', 'windAcousticFlow', 'districtRadiusRadar', 'commuteTimeVsSpace',
    'areaEfficiencyBreakdown', 'costLayerWallet', 'radarScoreDuel', 'negotiationPriceLadder', 'housingLifecycleCurve',
    'inspectionChecklistBoard', 'radialMythFlip',
  ];
  const ep = validDemoBlueprint();
  // Replace with alternating real estate modules across tracks 3 -> 4 -> 5
  ep.scenes[2].module = newMods[0]; // track3_mg
  ep.scenes[4].module = newMods[5]; // track4_data
  ep.scenes[5].module = newMods[1]; // track3_mg
  ep.scenes[6].module = newMods[10]; // track5_editorial
  const okRes = runCheck(ep);
  assert.equal(okRes.status, 0, okRes.stdout + '\n' + okRes.stderr);

  // Verify consecutive same-track real estate MG triggers 14-FIVE-TRACK-VARIETY
  const bad = validDemoBlueprint();
  bad.scenes[4].module = 'areaEfficiencyBreakdown'; // track4_data
  bad.scenes[5].module = 'costLayerWallet'; // track4_data
  const badRes = runCheck(bad);
  assert.notEqual(badRes.status, 0);
  assert.match(badRes.stderr, /14-FIVE-TRACK-VARIETY/);

  // Verify mythText comma triggers 16-TYPOGRAPHY-CLEAN
  const badComma = validDemoBlueprint();
  badComma.scenes[6].module = 'radialMythFlip';
  badComma.scenes[6].props = {kicker: '反转', mythText: '买得早，就一定赚', truthText: '看清现金流'};
  const commaRes = runCheck(badComma);
  assert.notEqual(commaRes.status, 0);
  assert.match(commaRes.stderr, /16-TYPOGRAPHY-CLEAN/);
});

test('4 款新增空间画廊与图表模块全部在 TRACK_MAP 注册且遵循 media-plan slot 解析', async () => {
  const {slots} = await import('./media-plan.mjs');
  const ep = validDemoBlueprint();
  ep.scenes[1].module = 'spatialGallery3D'; // track2_gallery
  ep.scenes[3].module = 'fanDeckShowcase'; // track2_gallery
  ep.scenes[4].module = 'donutBreakdownChart'; // track4_data
  ep.scenes[6].module = 'groupedBarCompare3D'; // track4_data
  ep.scenes[6].props = {title: '两套房方案对比'};
  // Keep alternating tracks: 0:track1, 1:track2, 2:track3, 3:track2, 4:track4, 5:track3, 6:track4
  const okRes = runCheck(ep);
  assert.equal(okRes.status, 0, okRes.stdout + '\n' + okRes.stderr);

  assert.equal(
    slots({module: 'spatialGallery3D', props: {items: [{title: 'A', sub: '1'}, {title: 'B', sub: '2'}]}}).length,
    2,
  );
  assert.equal(
    slots({module: 'fanDeckShowcase', props: {cards: [{title: 'A', sub: '1'}, {title: 'B', sub: '2'}, {title: 'C', sub: '3'}]}}).length,
    3,
  );
});

test('archiveDiff 双图背景槽位与航拍视频背景自动规划', async () => {
  const {slots, planMedia} = await import('./media-plan.mjs');
  const diffSlots = slots({
    module: 'archiveDiff',
    props: {
      leftSheet: {highlightText: '容积率3.2', imageBrief: '高密老小区'},
      rightSheet: {highlightText: '容积率2.0', imageBrief: '低密公园洋房'},
    },
  });
  assert.equal(diffSlots.length, 3); // backdrop + left + right

  const ep = {
    fps: 30,
    episodeId: 'aerial_test',
    captions: [
      {text: '核心板块城市天际线', startFrame: 0, endFrame: 90},
      {text: '高杠杆风险分析', startFrame: 90, endFrame: 180},
    ],
    scenes: [
      {id: 'a1', module: 'causalArcFlow', startFrame: 0, endFrame: 90, primarySurface: 'jade', props: {}},
      {id: 'a2', module: 'brassBalanceScale', startFrame: 90, endFrame: 180, primarySurface: 'bronze', props: {}},
    ],
  };
  const jobs = planMedia(ep);
  assert.equal(jobs[0].kind, 'video');
  assert.equal(jobs[1].kind, 'video');
});
