import {createHash} from 'node:crypto';

export const digest = (data) => createHash('sha256').update(data).digest('hex');

export const themes = {
  road: 'cinematic aerial city highway interchange traffic drone',
  building: 'cinematic aerial construction cranes modern skyline drone',
  home: 'scenic modern residential apartment district park aerial drone',
  office: 'cinematic modern glass skyscraper financial district aerial drone',
  night: 'cinematic night city lights aerial skyline panorama drone',
  city: 'cinematic golden hour aerial city skyline drone',
};

export const IMAGE_STYLE_PROMPTS = {
  editorialPhoto:
    '高端建筑与财经杂志写实摄影风格，自然光影层次，暖中性高级色调，电影浅景深，材质真实细腻。',
  isometricCutaway:
    '写实 3D 建筑微缩剖面与空间构造渲染图，真实木地板、混凝土、玻璃与暖阳光影，严禁扁平线条框或卡通画法。',
  conceptualVisual:
    '高定杂志编辑部静物隐喻摄影，深暖炭/暖象牙/胡桃木/拉丝黄铜质感，克制高级，一眼看懂核心关系。',
};

function themeFor(text, module) {
  if (/通勤|道路|车流|路网|地铁|交通|高架|过江|出行|路口|分岔/.test(text) || module === 'prismForkRibbons')
    return 'road';
  if (/工地|开工|在建|施工|塔吊|停工|建设|交付|期房/.test(text)) return 'building';
  if (/社区|住宅|小区|楼间距|物业|宜居|学区|二手房|改善|居住|绿化/.test(text)) return 'home';
  if (/金融|产业|写字楼|商务|办公|商业|企业|融资|资金|利率|银行|贷款|经济/.test(text)) return 'office';
  if (/夜|风险|下行|下跌|压力|低迷|收缩|下滑/.test(text)) return 'night';
  return 'city';
}

export function slots(scene) {
  const p = scene.props ?? {};
  switch (scene.module) {
    case 'splitPhotoDuel':
    case 'dualCitySparkHud':
    case 'hookSplitDuel':
      return [
        [p, 'leftBackdrop', 'left', p.leftBrief],
        [p, 'rightBackdrop', 'right', p.rightBrief],
      ];
    case 'hookMontage':
      return (p.shots ?? []).map((sh, i) => [sh, 'image', `shot${i + 1}`, sh.imageBrief || sh.label]);
    case 'accordionGallery':
    case 'spatialGallery3D':
      return (p.items ?? []).map((it, i) => [it, 'image', `item${i + 1}`, it.imageBrief || `${it.title} ${it.sub}`]);
    case 'fanDeckShowcase':
      return (p.cards ?? []).map((c, i) => [c, 'image', `card${i + 1}`, c.imageBrief || `${c.title} ${c.sub}`]);
    case 'flipRevealCards':
      return (p.cards ?? []).map((c, i) => [c, 'frontImage', `card${i + 1}`, c.imageBrief || c.frontLabel]);
    case 'dossierFolder':
      return (p.files ?? []).map((f, i) => [f, 'image', `file${i + 1}`, f.imageBrief || `${f.title} ${f.sub}`]);
    case 'shredEvidenceList':
      return (p.items ?? []).map((it, i) => [it, 'image', `ev${i + 1}`, it.imageBrief || `${it.title} ${it.sub}`]);
    case 'pipSlideSheet': {
      const out = [[scene, 'backdrop', 'main', scene.imageBrief]];
      if (p.sheetImage || p.sheetImageBrief) out.push([p, 'sheetImage', 'sheet', p.sheetImageBrief]);
      return out;
    }
    case 'archiveDiff': {
      const out = [[scene, 'backdrop', 'main', scene.imageBrief]];
      if (p.leftSheet?.image || p.leftSheet?.imageBrief) out.push([p.leftSheet, 'image', 'left', p.leftSheet.imageBrief || p.leftSheet.highlightText]);
      if (p.rightSheet?.image || p.rightSheet?.imageBrief) out.push([p.rightSheet, 'image', 'right', p.rightSheet.imageBrief || p.rightSheet.highlightText]);
      return out;
    }
    default:
      return [[scene, 'backdrop', 'main', scene.imageBrief]];
  }
}

const isFile = (bd) =>
  bd?.src && !bd.src.startsWith('ambient:') && !/^(video|images)\/auto(65|70)-/.test(bd.src);

const CONCRETE_RE =
  /采光|遮挡|朝向|户型|动线|楼间距|渗水|漏水|裂缝|阳台|厨房|卫生间|精装|毛坯|噪音|楼道|外墙|客厅|窗户|电梯|车库|变电站|垃圾站|合同|沙盘|样板间|售楼部|装修|预算|现金|银行|学校|地铁|商圈|公园|医院|工地|塔吊|现房|期房|老小区|新房|二手房|高架|河流/;

function chooseRole(s, side, text, bd) {
  if (s.mediaRole && s.mediaRole !== 'auto') return s.mediaRole;
  if (isFile(bd)) return bd.kind;
  if (
    [
      'photoCalloutStage',
      'accordionGallery',
      'spatialGallery3D',
      'fanDeckShowcase',
      'flipRevealCards',
      'hookSplitDuel',
      'hookMontage',
      'dossierFolder',
      'shredEvidenceList',
    ].includes(s.module)
  ) {
    return 'image';
  }
  if (side !== 'main' || s.imageBrief || s.props?.callouts?.length) return 'image';
  // 高品质航拍视频动态背景池：让开场、叙事、因果链与档案对比不再是单一纯色黑底
  if (
    [
      'openingHook',
      'cometTimeline',
      'framelessFloorLaser',
      'prismForkRibbons',
      'materialBanners',
      'threeMaterialPillars',
      'causalArcFlow',
      'policyCompassOrbit',
      'brassBalanceScale',
      'slashedConsensus',
      'newsprintCommunique',
      'radialMythFlip',
    ].includes(s.module)
  ) {
    return 'video';
  }
  if (
    [
      'archiveDiff',
      'rateWaterfallPair',
      'swissPressureGauge',
      'divergingBar3D',
      'economistLadder3D',
      'fiscalSankeyFlow',
      'ivoryMagazineOutro',
      'hostMagazineCard',
      'buildingElevationLab',
      'sunlightSpacingLab',
      'windAcousticFlow',
      'districtRadiusRadar',
      'commuteTimeVsSpace',
      'areaEfficiencyBreakdown',
      'costLayerWallet',
      'donutBreakdownChart',
      'groupedBarCompare3D',
      'radarScoreDuel',
      'negotiationPriceLadder',
      'housingLifecycleCurve',
      'inspectionChecklistBoard',
    ].includes(s.module)
  ) {
    return 'mg';
  }
  if (CONCRETE_RE.test(text)) return 'image';
  return 'video';
}

export function planMedia(ep) {
  const jobs = [];
  const ids = new Set();
  for (const s of ep.scenes) {
    if (!s.id || ids.has(s.id)) throw Error('分镜编号缺失或重复：' + s.id);
    ids.add(s.id);
    const marks = s.props?.callouts ?? [];
    if (marks.length && !['splitPhotoDuel', 'kineticStatement', 'photoCalloutStage'].includes(s.module))
      throw Error(s.id + ' 请在 photoCalloutStage、splitPhotoDuel 或 kineticStatement 模块标图');
    for (const m of marks) {
      if (
        !m.label?.trim() ||
        m.label.length > 12 ||
        ![m.x, m.y, m.labelX, m.labelY].every(Number.isFinite) ||
        m.x < 30 ||
        m.x > 1890 ||
        m.y < 90 ||
        m.y > 905 ||
        m.labelY < 125 ||
        m.labelY > 865 ||
        Math.min(m.labelX, 1920 - m.labelX) < m.label.length * 16 + 50 ||
        !Number.isInteger(m.at) ||
        (m.outAt ?? s.endFrame) - m.at < 15
      )
        throw Error(s.id + ' 请检查标图文字、坐标，并给标注留足 15 帧入场和停留时间');
    }
    const text = (ep.captions ?? [])
      .filter((c) => c.startFrame < s.endFrame && c.endFrame > s.startFrame)
      .map((c) => c.text)
      .join(' ');
    const stylePreset =
      s.imageStyle ??
      (s.module === 'photoCalloutStage' || /户型|采光|楼间距|剖面|构造|动线/.test(text)
        ? 'isometricCutaway'
        : s.module === 'flipRevealCards' || s.module === 'dossierFolder'
          ? 'conceptualVisual'
          : 'editorialPhoto');

    for (const [obj, key, side, slotBrief] of slots(s)) {
      const old = obj[key] ?? {};
      const kind = chooseRole(s, side, text, old);
      if (!['mg', 'video', 'image'].includes(kind)) throw Error(s.id + ' 请指定 video、image 或 mg');
      if (marks.length && kind !== 'image' && side === 'main') throw Error(s.id + ' 固定标注需使用配图');
      const label =
        side === 'main'
          ? ''
          : s.props?.[side + 'Header']?.title ||
            s.props?.[side + 'Tag']?.title ||
            s.props?.[side + 'Title'] ||
            slotBrief ||
            side;
      const topic = s.mediaTopic ?? themeFor(label || text, s.module);
      if (!Object.hasOwn(themes, topic)) throw Error(s.id + ' 无效取材主题 ' + topic);
      const keep = kind !== 'mg' && isFile(old) && old.kind === kind;
      const seed = digest(JSON.stringify([ep.episodeId, s.id, side, text, label, topic, slotBrief])).slice(0, 14);
      const preset =
        {ivory: 'lightIvory', jade: 'emeraldNight', bronze: 'duskGold', vermilion: 'crimsonRain'}[
          s.primarySurface
        ] ?? 'warmCharcoal';
      const src = keep
        ? old.src
        : kind === 'mg'
          ? 'ambient:' + (s.module === 'ivoryMagazineOutro' ? 'lightIvory' : preset === 'lightIvory' ? 'warmCharcoal' : preset)
          : kind === 'video'
            ? 'video/auto70-' + seed + '.mp4'
            : 'images/auto70-' + seed + '.png';
      const bd = {...old, kind, src};
      if (kind === 'video') {
        bd.zoomFrom ??= 1.02;
        bd.zoomTo ??= 1.06;
        bd.scrim ??=
          s.module === 'openingHook' || s.module === 'kineticStatement' ? 'balancedCenter' : 'warmDarkStage';
      }
      if (kind === 'image' && s.props?.callouts?.length && side === 'main') {
        Object.assign(bd, {zoomFrom: 1, zoomTo: 1, panXFrom: 0, panXTo: 0, panYFrom: 0, panYTo: 0});
      }
      obj[key] = bd;
      const offset = kind === 'video' ? (bd.startFromVideoFrame ?? 0) : 0;
      if (!Number.isInteger(offset) || offset < 0) throw Error(s.id + ' 素材起播帧错误');
      const frames = s.endFrame - s.startFrame + (s.outTransition && s.outTransition !== 'none' ? 6 : 0);
      const job = {scene: s.id, side, kind, target: src, text, label, offset, frames, stylePreset};
      if (kind === 'video')
        Object.assign(job, {topic, query: themes[topic], durationSec: (frames + offset) / ep.fps});
      if (kind === 'image' && !keep) {
        const aspectHint =
          side === 'main'
            ? '16:9 横构图，为标题、标注和底部字幕预留干净留白。'
            : s.module === 'hookSplitDuel' || s.module === 'splitPhotoDuel'
              ? '左右对照使用统一机位、比例与光线。只生成单幅，核心主体留在中央 50% 区域。'
              : s.module === 'accordionGallery' || s.module === 'flipRevealCards'
                ? '4:5 或 16:9 精致构图，主体居中突出，四周留呼吸空间。'
                : '16:9 或 1:1 清晰主体构图，干净简洁。';
        job.prompt = [
          IMAGE_STYLE_PROMPTS[stylePreset] ?? IMAGE_STYLE_PROMPTS.editorialPhoto,
          '严格要求：画面干净，严禁生成任何文字、数字、字母、logo、标线、标签和水印。',
          aspectHint,
          label ? `当前主体：${label}。` : '',
          slotBrief || s.imageBrief || '按以下台词提炼最能直观说明问题的具体场景与细节：',
          text,
        ]
          .filter(Boolean)
          .join(' ');
      }
      jobs.push(job);
    }
  }
  return jobs;
}

export function verifyPlan(ep) {
  const copy = structuredClone(ep);
  const jobs = planMedia(copy);
  if (JSON.stringify(copy.scenes) !== JSON.stringify(ep.scenes))
    throw Error('取材与分镜不一致，请重新运行 npm run align');
  if (!ep.noImages && !jobs.some((j) => j.kind === 'video' || j.kind === 'image'))
    throw Error('全片缺少实景视频或定制配图。请在开篇或核心段落安排优质实景/配图。');
  return jobs;
}
