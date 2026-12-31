/**
 * 小滕视频风格 7.0 模板 · 声明式单期工程蓝图 Schema (src/episode.json)
 * ---------------------------------------------------------------------
 * 融合邦泰 V9.0 高定丝绒光影美学 × 五赛道反重复导演引擎 × 按文案多生图 ×
 * 律动开场/激昂升华片尾 × 24 类微变调实录音效 × 融合字幕 3.0。
 * 全模板 46 款声明式模块（零人物片头/片尾，片尾自带醒目点赞+关注双互动点击）。
 */

import type {RealEstateIconName} from '../components/RealEstateIcons';

export type MaterialSurface = 'ivory' | 'bronze' | 'jade' | 'obsidian' | 'vermilion';

export type TransitionKind =
  | 'none'
  | 'opticalZoomIn'
  | 'opticalZoomOut'
  | 'slideLeft'
  | 'slideUp'
  | 'cameraPush'
  | 'materialWipe'
  | 'irisExpand';

export type MotionStyle = 'editorial' | 'appleSpring' | 'slam' | 'focusSlide' | 'cardFlip' | 'hardCut';

export type VisualTrack =
  | 'track1_opening'
  | 'track2_gallery'
  | 'track3_mg'
  | 'track4_data'
  | 'track5_editorial';

export type ImageStylePreset = 'editorialPhoto' | 'isometricCutaway' | 'conceptualVisual';

export type ScrimKind =
  | 'none'
  | 'subtleBottom'
  | 'leftWarm'
  | 'balancedCenter'
  | 'topBottomSoft'
  | 'warmDarkStage'
  | 'lightOutro';

export type AccentTone = 'gold' | 'jade' | 'vermilion' | 'teal' | 'amber';

export type BgmTrackKey =
  | 'urban_groove'
  | 'urban_pulse'
  | 'driving_strings'
  | 'hazy_beat'
  | 'investigative_piano'
  | 'epic_uplift'
  | 'rousing_anthem'
  | 'warm_uplift';

export type SfxCategory =
  | 'impact_slam'
  | 'bass_drop'
  | 'drum_stamp'
  | 'water_splash'
  | 'paper_flip'
  | 'coin_sparkle'
  | 'magic_sweep'
  | 'gear_lock'
  | 'type_tick'
  | 'mouse_click'
  | 'fast_swoosh'
  | 'whoosh_air'
  | 'glass_tick'
  | 'shutter_snap'
  | 'chime_ok'
  | 'alert_buzz'
  | 'pop_bubble'
  | 'cinematic_riser'
  | 'vault_lock'
  | 'paper_tear'
  | 'card_deal'
  | 'camera_zoom'
  | 'sub_boom'
  | 'countdown_tick';

export interface MediaBackdrop {
  /** 相对 public/ 的路径，例如 "video/v_01_skyline.mp4" 或 "images/img_renewal.jpg" */
  src: string;
  kind: 'video' | 'image' | 'mg';
  zoomFrom?: number;
  zoomTo?: number;
  panXFrom?: number;
  panXTo?: number;
  panYFrom?: number;
  panYTo?: number;
  brightness?: number;
  contrast?: number;
  saturate?: number;
  scrim?: ScrimKind;
  /** 视频起播偏移帧（全正放，严禁倒放） */
  startFromVideoFrame?: number;
}

export interface ImpactCue {
  /** 全局帧号 */
  at: number;
  power?: number;
  dur?: number;
}

export interface SfxEvent {
  cue?: string;
  /** 全局帧号（峰值对齐 ±1 帧） */
  frame: number;
  cat: SfxCategory;
  /** 建议 0.40 - 1.10 */
  gain?: number;
  note?: string;
}

export interface AudioDropCue {
  startFrame: number;
  endFrame: number;
  cueStart?: string;
  cueEnd?: string;
  /** 压低分贝数（正数代表压低幅度，默认 12 dB） */
  db?: number;
  label?: string;
}

export interface BgmStage {
  startSec: number;
  endSec: number;
  /** 8 首实听精选免费商用 Mixkit 录音室配乐 */
  track: BgmTrackKey;
  /** 曲内起播偏移秒 */
  offsetSec?: number;
  /** 底床响度基准增益，建议 0.14 - 0.24 */
  gain?: number;
  label?: string;
}

export interface CaptionEntry {
  id: number;
  startFrame: number;
  endFrame: number;
  /** 单行无标点，自然停顿用单空格隔开，≤24 字 */
  text: string;
  /** 每句 1-2 个重点词（必须是 text 中的原词） */
  hl: string[];
}

export interface ChapterNavItem {
  id: string;
  /** 如 "01 核心真相"（4-6 字，空串表示片头/片尾不进顶部导航） */
  navLabel: string;
  startFrame: number;
  endFrame: number;
  accentTone?: AccentTone;
}

export interface BrandProfile {
  /** 可选栏目/专题名称（默认留空，不强制展示任何个人 ID） */
  name?: string;
  /** 一句话定位口号 / 片尾收尾金句 */
  tagline?: string;
  /** 顶部片头主题角标文字 */
  openingBadge?: string;
}

export interface SceneBase {
  sync?: Record<string, string>;
  id: string;
  /** 全局起始帧（含） */
  startFrame: number;
  /** 全局结束帧（不含） */
  endFrame: number;
  inTransition?: TransitionKind;
  outTransition?: TransitionKind;
  motionStyle?: MotionStyle;
  /** 场景主材质（用于 plan:check 五材质交替多样性校验） */
  primarySurface: MaterialSurface;
  /** 是否开启暖象牙浅色字幕样式（片尾等亮底段设为 true） */
  lightSubtitle?: boolean;
  /** 字幕高亮色语义 */
  subtitleTone?: AccentTone;
  impacts?: ImpactCue[];
  /** 主实景背景 */
  mediaRole?: 'auto' | 'video' | 'image' | 'mg';
  mediaTopic?: 'city' | 'home' | 'office' | 'building' | 'road' | 'night';
  imageStyle?: ImageStylePreset;
  imageBrief?: string;
  backdrop?: MediaBackdrop;
  /** 审片抽帧偏移（绝对帧号，默认自动取 72% 稳态帧） */
  previewAtFrame?: number;
}

/** 在实际成片坐标上标注图片。 */
export interface ImageCallout {
  at: number;
  outAt?: number;
  x: number;
  y: number;
  labelX: number;
  labelY: number;
  label: string;
  /** 可选高亮取景框（1920×1080 像素坐标） */
  box?: {x: number; y: number; w: number; h: number};
  tone?: AccentTone;
}

/* ================= 赛道一：开场与叙事锚点（01, 04, 06, 21, 22） ================= */

export interface OpeningTitleBeat {
  at: number;
  outAt?: number;
  eyebrow?: string;
  leadLine?: string;
  title: string;
  accentWord?: string;
  tone?: AccentTone;
  fontStyle?: 'serif' | 'black';
  fontSize?: number;
  showRule?: boolean;
  subPlate?: {
    at?: number;
    text: string;
    surface?: MaterialSurface;
    tone?: AccentTone;
    strikeAt?: number;
  };
  stamp?: {
    at: number;
    text: string;
    variant?: 'vermilion' | 'gold' | 'jade' | 'ice';
    icon?: 'cross' | 'check' | 'warn' | 'bolt' | 'seal' | 'none';
    tiltDeg?: number;
  };
}

/** 01. 电影级片头分拍大标题（无人物、无药丸，硬锁 ≤ 10 秒） */
export interface OpeningHookScene extends SceneBase {
  module: 'openingHook';
  props: {
    topBadge?: string;
    titleBeats?: OpeningTitleBeat[];
    heroSlam?: {
      at: number;
      kicker?: string;
      title: string;
      accentWord?: string;
      tone?: AccentTone;
      fontSize?: number;
      subTag?: string;
      subPill?: string;
      subSurface?: MaterialSurface;
      stamp?: {
        at: number;
        text: string;
        variant?: 'vermilion' | 'gold' | 'jade' | 'ice';
        icon?: 'cross' | 'check' | 'warn' | 'bolt' | 'seal' | 'none';
        tiltDeg?: number;
      };
    };
    beats?: Array<{at: number; label: string; surface?: MaterialSurface; tone?: AccentTone}>;
    pulsePill?: {at: number; outAt?: number; label: string; surface?: MaterialSurface};
  };
}

/** 21. 【7.0 新增】开场痛点 3 镜快闪蒙太奇＋主标题砸落（无人物） */
export interface HookMontageScene extends SceneBase {
  module: 'hookMontage';
  props: {
    eyebrow?: string;
    shots: Array<{
      at: number;
      label: string;
      sub?: string;
      tone?: AccentTone;
      image: MediaBackdrop;
      imageBrief?: string;
    }>;
    heroSlam: {
      at: number;
      kicker?: string;
      title: string;
      accentWord?: string;
      tone?: AccentTone;
      subTag?: string;
      subSurface?: MaterialSurface;
    };
  };
}

/** 22. 【7.0 新增】开场 0 秒斜切金光双图对决（无人物，同一像素坐标源防错位） */
export interface HookSplitDuelScene extends SceneBase {
  module: 'hookSplitDuel';
  props: {
    eyebrow?: string;
    title: string;
    accentWord?: string;
    leftBackdrop: MediaBackdrop;
    rightBackdrop: MediaBackdrop;
    leftBrief?: string;
    rightBrief?: string;
    leftTag: {at: number; badge: string; title: string; surface?: MaterialSurface};
    rightTag: {at: number; badge: string; title: string; surface?: MaterialSurface};
    verdictStamp?: {at: number; text: string; variant?: 'vermilion' | 'gold' | 'jade'};
    splitOffset?: number;
  };
}

/** 04. 无框动感大字爆点快切（2–4 秒转折桥接，严禁连续使用） */
export interface KineticStatementScene extends SceneBase {
  module: 'kineticStatement';
  props: {
    callouts?: ImageCallout[];
    eyebrow?: string;
    bigLine1: string;
    bigLine2?: string;
    accentTone?: AccentTone;
    subPills?: Array<{at: number; label: string; surface: MaterialSurface; icon?: string}>;
  };
}

/** 06. 暖象牙杂志专题开篇卡（无人物纯排版） */
export interface HostMagazineCardScene extends SceneBase {
  module: 'hostMagazineCard';
  props: {
    name?: string;
    eyebrow?: string;
    rolePill: string;
    subtitle: string;
    surface?: MaterialSurface;
  };
}

/* ================= 赛道二：定制图文画廊与靶点标图（09, 23, 24, 25, 27, 30） ================= */

/** 09. 全幅 50/50 写实双屏摄影对决 + 印章与结论胶囊 */
export interface SplitPhotoDuelScene extends SceneBase {
  module: 'splitPhotoDuel';
  props: {
    callouts?: ImageCallout[];
    leftBackdrop: MediaBackdrop;
    rightBackdrop: MediaBackdrop;
    leftHeader: {at: number; title: string; badge: string; surface?: MaterialSurface};
    rightHeader: {at: number; title: string; badge: string; surface?: MaterialSurface};
    leftStamp?: {at: number; text: string; subtext?: string};
    rightPills?: Array<{at: number; label: string; icon?: string; surface?: MaterialSurface}>;
    centerVerdict?: {at: number; label: string};
  };
}

/** 23. 【7.0 新增】定制配图＋动态光学靶点引线标图舞台 */
export interface PhotoCalloutStageScene extends SceneBase {
  module: 'photoCalloutStage';
  props: {
    kicker: string;
    title: string;
    accentWord?: string;
    badge?: string;
    illustrative?: boolean;
    callouts: ImageCallout[];
    summaryTag?: {at: number; text: string; surface?: MaterialSurface; tone?: AccentTone};
  };
}

/** 24. 【7.0 新增】手风琴多图展开画廊（3–4 张定制配图随口播丝滑聚焦展开） */
export interface AccordionGalleryScene extends SceneBase {
  module: 'accordionGallery';
  props: {
    kicker: string;
    title: string;
    accentWord?: string;
    items: Array<{
      at: number;
      num: string;
      title: string;
      sub: string;
      surface?: MaterialSurface;
      tone?: AccentTone;
      image: MediaBackdrop;
      imageBrief?: string;
    }>;
  };
}

/** 25. 【7.0 新增】3D 翻面揭秘卡组（正面定制配图表象 → 翻面核心真相/数据） */
export interface FlipRevealCardsScene extends SceneBase {
  module: 'flipRevealCards';
  props: {
    kicker: string;
    title: string;
    accentWord?: string;
    cards: Array<{
      at: number;
      flipAt: number;
      frontLabel: string;
      frontSub?: string;
      frontImage: MediaBackdrop;
      imageBrief?: string;
      backTag: string;
      backTitle: string;
      backSub: string;
      backMetric?: string;
      backSurface?: MaterialSurface;
      tone?: AccentTone;
    }>;
  };
}

/** 27. 【7.0 新增】3D 翻盖档案夹展开＋3 张带缩略图证据卷宗抽出 */
export interface DossierFolderScene extends SceneBase {
  module: 'dossierFolder';
  props: {
    kicker: string;
    title: string;
    accentWord?: string;
    folderLabel: string;
    folderCode?: string;
    openAt: number;
    files: Array<{
      at: number;
      num: string;
      title: string;
      sub: string;
      surface?: MaterialSurface;
      tone?: AccentTone;
      image?: MediaBackdrop;
      imageBrief?: string;
    }>;
  };
}

/** 30. 【7.0 新增】实景图卡排雷/撕票清单（具象实体配高清缩略图＋朱砂封条/撕票划除） */
export interface ShredEvidenceListScene extends SceneBase {
  module: 'shredEvidenceList';
  props: {
    kicker: string;
    title: string;
    accentWord?: string;
    items: Array<{
      at: number;
      strikeAt?: number;
      tag: string;
      title: string;
      sub: string;
      stampText?: string;
      surface?: MaterialSurface;
      image?: MediaBackdrop;
      imageBrief?: string;
    }>;
  };
}

/* ================= 赛道三：动态 MG 机理与因果空间（05, 11, 16, 18, 26, 28, 29） ================= */

/** 05. 无框发光棱镜分叉光带 */
export interface PrismForkRibbonsScene extends SceneBase {
  module: 'prismForkRibbons';
  props: {
    kicker: string;
    title: string;
    accentWord?: string;
    originLabel: string;
    originSub?: string;
    forkAt: number;
    upperBranch: {at: number; title: string; sub: string; tone?: 'jade' | 'gold' | 'teal'};
    lowerBranch: {at: number; title: string; sub: string; tone?: 'vermilion' | 'amber'};
  };
}

/** 11. 暖象牙 + 拉丝黄铜四维罗盘联动拓扑 */
export interface PolicyCompassOrbitScene extends SceneBase {
  module: 'policyCompassOrbit';
  props: {
    kicker: string;
    title: string;
    accentWord?: string;
    hubTopLabel: string;
    hubMainLabel: string;
    connectAt: number;
    nodes: [
      {at: number; num: string; title: string; sub: string; accentHex?: string},
      {at: number; num: string; title: string; sub: string; accentHex?: string},
      {at: number; num: string; title: string; sub: string; accentHex?: string},
      {at: number; num: string; title: string; sub: string; accentHex?: string},
    ];
  };
}

/** 16. 实景直叠无框金色着陆轨迹 + 全宽翡翠激光底线横梁 */
export interface FramelessFloorLaserScene extends SceneBase {
  module: 'framelessFloorLaser';
  props: {
    kicker: string;
    title: string;
    accentWord?: string;
    curveAt: number;
    ceilingAt: number;
    ceilingPill: string;
    landingPill: string;
    floorLabel: string;
  };
}

/** 18. 无框拉丝黄铜物理倾斜平衡天平 */
export interface BrassBalanceScaleScene extends SceneBase {
  module: 'brassBalanceScale';
  props: {
    kicker: string;
    title: string;
    accentWord?: string;
    topPills?: Array<{at: number; label: string; surface: MaterialSurface}>;
    warningPill?: {at: number; label: string};
    weights: Array<{at: number; label: string; tone?: 'vermilion' | 'amber' | 'bronze'}>;
    rightPlaque: {title: string; sub: string};
  };
}

/** 26. 【7.0 新增】电影级画中画拉焦分页（底层让位压暗＋侧滑丝绒数据/图文分页） */
export interface PipSlideSheetScene extends SceneBase {
  module: 'pipSlideSheet';
  props: {
    kicker: string;
    title: string;
    accentWord?: string;
    side?: 'right' | 'left';
    sheetAt: number;
    closeAt?: number;
    sheetEyebrow: string;
    sheetTitle: string;
    sheetSurface?: MaterialSurface;
    sheetImage?: MediaBackdrop;
    sheetImageBrief?: string;
    metric?: {value: string; label: string; tone?: AccentTone};
    points: Array<{at: number; label: string; value?: string; tone?: AccentTone}>;
    baseLabel?: {at: number; text: string; surface?: MaterialSurface};
  };
}

/** 28. 【7.0 新增】邦泰底置拉丝黄铜彗星轨时间轴（露出 65%–70% 完整底图） */
export interface CometTimelineScene extends SceneBase {
  module: 'cometTimeline';
  props: {
    kicker: string;
    title: string;
    accentWord?: string;
    nodes: Array<{
      at: number;
      step: string;
      title: string;
      sub: string;
      tone?: AccentTone;
    }>;
  };
}

/** 29. 【7.0 新增】邦泰发光贝塞尔流光因果链（支持红闸拦截与翡翠通路分流） */
export interface CausalArcFlowScene extends SceneBase {
  module: 'causalArcFlow';
  props: {
    kicker: string;
    title: string;
    accentWord?: string;
    leftNode: {at: number; tag: string; title: string; sub: string; surface?: MaterialSurface};
    midNode: {at: number; tag: string; title: string; sub: string; surface?: MaterialSurface};
    rightNode: {at: number; tag: string; title: string; sub: string; surface?: MaterialSurface};
    blockedBranch?: {at: number; label: string; reason: string};
    flowAt: number;
  };
}

/* ================= 赛道四：精雕数据可视化（08, 10, 12, 13, 15, 17） ================= */

/** 08. 无框 3D 挤出立体正负零轴柱状图 */
export interface DivergingBar3DScene extends SceneBase {
  module: 'divergingBar3D';
  props: {
    titleBeforeTwist: string;
    accentBeforeTwist?: string;
    titleAfterTwist?: string;
    accentAfterTwist?: string;
    sourceBadge: string;
    twistAt?: number;
    contrastBadges?: {at: number; negLabel: string; posLabel: string};
    takeawayCard?: {at: number; title: string; sub: string};
    bars: Array<{at: number; title: string; sub: string; value: number; unit?: string}>;
    illustrative?: boolean;
  };
}

/** 10. 烟熏古铜外壳 + 暖象牙 180° 上半圆零压字精密压力表 */
export interface SwissPressureGaugeScene extends SceneBase {
  module: 'swissPressureGauge';
  props: {
    kicker: string;
    title: string;
    accentWord?: string;
    bullets: Array<{at: number; label: string; sub?: string; surface: MaterialSurface; icon?: string; vectorIcon?: RealEstateIconName}>;
    gauge: {
      at: number;
      peakAt: number;
      header: string;
      earlyStatus: string;
      peakStatus: string;
      subtext: string;
      baseRatio?: number;
      peakDelta?: number;
      illustrative?: boolean;
    };
  };
}

/** 12. 紧致暖象牙曲线瀑布 + 矿物翡翠对比减压双卡 */
export interface RateWaterfallPairScene extends SceneBase {
  module: 'rateWaterfallPair';
  props: {
    kicker: string;
    title: string;
    accentWord?: string;
    topPills?: Array<{at: number; label: string; surface: MaterialSurface; icon?: string}>;
    leftCurve: {
      at: number;
      title: string;
      subtitle: string;
      badge: string;
      midLabel: string;
      endPill: string;
      direction?: 'down' | 'up';
      illustrative?: boolean;
    };
    rightCompare: {
      at: number;
      title: string;
      subtitle: string;
      beforeLabel: string;
      afterLabel: string;
      beforeRatio?: number;
      afterRatio?: number;
    };
  };
}

/** 13. 烟熏古铜建筑感财政/资金流向桑基图 */
export interface FiscalSankeyFlowScene extends SceneBase {
  module: 'fiscalSankeyFlow';
  props: {
    kicker: string;
    title: string;
    accentWord?: string;
    sourceCard: {at: number; eyebrow: string; title: string; sub: string};
    targets: [
      {at: number; title: string; sub: string; surface: MaterialSurface},
      {at: number; title: string; sub: string; surface: MaterialSurface},
    ];
    footerBanner: {at: number; label: string};
  };
}

/** 15. 全幅无遮挡双城/双轨分屏 + 底角紧致宝石感曲线 HUD */
export interface DualCitySparkHudScene extends SceneBase {
  module: 'dualCitySparkHud';
  props: {
    leftBackdrop: MediaBackdrop;
    rightBackdrop: MediaBackdrop;
    leftTitle: string;
    leftPills: Array<{at: number; label: string; surface: MaterialSurface; icon?: string}>;
    leftHud: {at: number; title: string; trendLabel: string; direction: 'up' | 'down'};
    rightAt: number;
    rightTitle: string;
    rightPills: Array<{at: number; label: string; surface: MaterialSurface; icon?: string}>;
    rightHud: {at: number; title: string; trendLabel: string; direction: 'up' | 'down'};
    centerBadge: {at: number; label: string};
  };
}

/** 17. 《经济学人》风暖象牙纸卡 3D 阶梯递减/递增柱状图 */
export interface EconomistLadder3DScene extends SceneBase {
  module: 'economistLadder3D';
  props: {
    title: string;
    accentWord?: string;
    accentTone?: AccentTone;
    sheetHeader: string;
    bars: Array<{
      at: number;
      label: string;
      sub: string;
      value: number;
      displayValue: string;
      tone: 'jade' | 'amber' | 'vermilion' | 'teal';
      connectorToNext?: string;
    }>;
    illustrative?: boolean;
  };
}

/* ================= 赛道五：档案对照与激昂升华片尾（02, 03, 07, 14, 19, 20） ================= */

/** 02. 暖象牙报刊通稿卡 + 朱砂印章重击 */
export interface NewsprintCommuniqueScene extends SceneBase {
  module: 'newsprintCommunique';
  props: {
    kicker: string;
    title: string;
    accentWord?: string;
    cardAt: number;
    headerTag: string;
    headline: string;
    bodyLines: string[];
    stamp: {
      at: number;
      text: string;
      subtext?: string;
      variant?: 'vermilion' | 'gold' | 'jade' | 'ice';
      icon?: 'cross' | 'check' | 'warn' | 'bolt' | 'seal' | 'none';
    };
  };
}

/** 03. 双页暖象牙档案逐字激光对照 + 倾斜蜡印 */
export interface ArchiveDiffScene extends SceneBase {
  module: 'archiveDiff';
  props: {
    kicker: string;
    title: string;
    accentWord?: string;
    scanAt: number;
    leftSheet: {
      at: number;
      dateLabel: string;
      tag: string;
      highlightText: string;
      footnote: string;
      /** 可选：融入文字框底层的对应实景配图 */
      image?: MediaBackdrop;
      imageBrief?: string;
    };
    rightSheet: {
      at: number;
      dateLabel: string;
      tag: string;
      subLabel: string;
      highlightText: string;
      footnote: string;
      /** 可选：融入文字框底层的对应实景配图 */
      image?: MediaBackdrop;
      imageBrief?: string;
    };
    centerBadge: string;
    seal?: {at: number; text: string; subtext?: string; variant?: 'vermilion' | 'gold' | 'jade'};
  };
}

/** 07. 多材质编号横幅 */
export interface MaterialBannersScene extends SceneBase {
  module: 'materialBanners';
  props: {
    kicker: string;
    title: string;
    accentWord?: string;
    accentTone?: AccentTone;
    items: Array<{at: number; num: string; title: string; accentWord?: string; sub: string; surface: MaterialSurface}>;
  };
}

/** 14. 暖象牙旧共识朱砂划除卡 */
export interface SlashedConsensusScene extends SceneBase {
  module: 'slashedConsensus';
  props: {
    kicker: string;
    title: string;
    accentWord?: string;
    accentTone?: AccentTone;
    introStamp?: {at: number; outAt: number; text: string; variant?: 'ice' | 'vermilion' | 'gold'};
    cardAt: number;
    cardEyebrow: string;
    slashedText: string;
    slashAt: number;
    verdictPill: {at: number; label: string};
  };
}

/** 19. 三材质承重柱托起暖象牙底座横梁 */
export interface ThreeMaterialPillarsScene extends SceneBase {
  module: 'threeMaterialPillars';
  props: {
    kicker: string;
    title: string;
    accentWord?: string;
    topRightPills?: Array<{at: number; label: string; surface: MaterialSurface; icon?: string}>;
    beamAt: number;
    beamTitle: string;
    pillars: [
      {at: number; num: string; title: string; sub: string; surface?: MaterialSurface},
      {at: number; num: string; title: string; sub: string; surface?: MaterialSurface},
      {at: number; num: string; title: string; sub: string; surface?: MaterialSurface},
    ];
  };
}

/** 20. 7.0 全新无人物激昂升华杂志片尾（左栏核心结论宣言 + 右栏下期预告与点赞/关注双按钮光标点击星爆） */
export interface IvoryMagazineOutroScene extends SceneBase {
  module: 'ivoryMagazineOutro';
  props: {
    kicker: string;
    title: string;
    accentWord?: string;
    previewCard: {
      at: number;
      title: string;
      badge: string;
      items: Array<{label: string; surface: MaterialSurface}>;
    };
    /** 醒目独立「点赞收藏」主互动按钮（必配） */
    likeButton?: {
      at: number;
      clickAt: number;
      beforeLabel: string;
      afterLabel: string;
    };
    /** 「关注」互动按钮 */
    followButton?: {
      at: number;
      clickAt: number;
      beforeLabel: string;
      afterLabel: string;
    };
    /** @deprecated 兼容旧版 6.5 单按钮字段 */
    ctaButton?: {
      at: number;
      clickAt: number;
      beforeLabel: string;
      afterLabel: string;
      secondaryPill?: string;
    };
    closingNote?: string;
    summaryCard?: {
      eyebrow: string;
      quote: string;
      sub: string;
      points?: string[];
      footerLabel?: string;
    };
    fallbackRightCard?: {
      eyebrow: string;
      quote: string;
      sub: string;
      points?: string[];
      footerLabel?: string;
    };
  };
}

/* ================= 7.0 房产专属 MG 组件（31–42：12 款 0.5 秒自解释可视化） ================= */

/** 31. 楼栋立面与楼层选筹剖面 MG（赛道三） */
export interface BuildingElevationLabScene extends SceneBase {
  module: 'buildingElevationLab';
  props: {
    kicker: string;
    title: string;
    accentWord?: string;
    mode: 'equipment' | 'waist' | 'golden' | 'top' | 'bottom';
    highlightAt: number;
    badge?: string;
    floors?: Array<{label: string; sub?: string; id: string}>;
    notes: Array<{at: number; title: string; sub: string; surface?: MaterialSurface; tone?: AccentTone; icon?: RealEstateIconName}>;
    stamp?: {at: number; text: string; variant?: 'vermilion' | 'gold' | 'jade'};
  };
}

/** 32. 楼间距与冬至日照采光模拟 MG（赛道三） */
export interface SunlightSpacingLabScene extends SceneBase {
  module: 'sunlightSpacingLab';
  props: {
    kicker: string;
    title: string;
    accentWord?: string;
    riseAt: number;
    angleDeg?: number;
    spacingLabel: string;
    ratioLabel?: string;
    blockedLabel?: string;
    litLabel?: string;
    notes: Array<{at: number; label: string; value: string; tone?: AccentTone}>;
    illustrative?: boolean;
  };
}

/** 33. 户型穿堂风 / 室内声学隔音物理模拟 MG（赛道三） */
export interface WindAcousticFlowScene extends SceneBase {
  module: 'windAcousticFlow';
  props: {
    kicker: string;
    title: string;
    accentWord?: string;
    mode: 'wind' | 'acoustic';
    upgradeAt: number;
    leftLabel: string;
    leftSub: string;
    rightLabel: string;
    rightSub: string;
    metricBefore?: string;
    metricAfter?: string;
    verdictTag?: {at: number; text: string; surface?: MaterialSurface; tone?: AccentTone};
    illustrative?: boolean;
  };
}

/** 34. 板块配套 15 分钟生活圈与嫌恶设施辐射半径 MG（赛道三） */
export interface DistrictRadiusRadarScene extends SceneBase {
  module: 'districtRadiusRadar';
  props: {
    kicker: string;
    title: string;
    accentWord?: string;
    centerLabel: string;
    ringLabels?: [string, string, string];
    nodes: Array<{
      at: number;
      label: string;
      sub?: string;
      angleDeg: number;
      ring: 1 | 2 | 3;
      kind: 'positive' | 'risk' | 'neutral';
      icon?: RealEstateIconName;
    }>;
    illustrative?: boolean;
  };
}

/** 35. 有限预算双轴博弈滑块 MG（赛道三） */
export interface CommuteTimeVsSpaceScene extends SceneBase {
  module: 'commuteTimeVsSpace';
  props: {
    kicker: string;
    title: string;
    accentWord?: string;
    budgetLabel: string;
    shiftAt: number;
    /** 0 = 偏向左端（近市区小房）, 1 = 偏向右端（远郊大房） */
    fromRatio?: number;
    toRatio?: number;
    leftTitle: string;
    leftMetrics: Array<{label: string; fromVal: string; toVal: string; fromPct: number; toPct: number}>;
    rightTitle: string;
    rightMetrics: Array<{label: string; fromVal: string; toVal: string; fromPct: number; toPct: number}>;
    verdict?: {at: number; text: string; tone?: AccentTone};
  };
}

/** 36. 得房率 / 公摊 / 赠送面积 2.5D 矩阵切片 MG（赛道四） */
export interface AreaEfficiencyBreakdownScene extends SceneBase {
  module: 'areaEfficiencyBreakdown';
  props: {
    kicker: string;
    title: string;
    accentWord?: string;
    grossAreaLabel: string;
    netRatioLabel: string;
    segments: Array<{
      at: number;
      label: string;
      sub?: string;
      pct: number;
      tone: 'vermilion' | 'amber' | 'jade' | 'gold';
      isBonus?: boolean;
    }>;
    summaryTitle: string;
    summarySub: string;
    illustrative?: boolean;
  };
}

/** 37. 买房全账本资金叠卡揭示 MG（赛道四） */
export interface CostLayerWalletScene extends SceneBase {
  module: 'costLayerWallet';
  props: {
    kicker: string;
    title: string;
    accentWord?: string;
    totalLabel: string;
    unit?: string;
    layers: Array<{
      at: number;
      label: string;
      sub?: string;
      amount: number;
      displayAmount: string;
      surface?: MaterialSurface;
      icon?: RealEstateIconName;
    }>;
    warningNote?: {at: number; text: string};
    illustrative?: boolean;
  };
}

/** 38. 多维选房 5–6 维蛛网雷达图双盘 PK MG（赛道四） */
export interface RadarScoreDuelScene extends SceneBase {
  module: 'radarScoreDuel';
  props: {
    kicker: string;
    title: string;
    accentWord?: string;
    axes: string[];
    optionA: {at: number; name: string; scores: number[]; tone?: 'vermilion' | 'amber'};
    optionB: {at: number; name: string; scores: number[]; tone?: 'jade' | 'teal'};
    verdict: {at: number; text: string; sub: string};
    illustrative?: boolean;
  };
}

/** 39. 售楼部报价剥洋葱 / 砍价优惠阶梯 MG（赛道四） */
export interface NegotiationPriceLadderScene extends SceneBase {
  module: 'negotiationPriceLadder';
  props: {
    kicker: string;
    title: string;
    accentWord?: string;
    savedLabel: string;
    unit?: string;
    steps: Array<{
      at: number;
      label: string;
      price: number;
      displayPrice: string;
      cutLabel?: string;
      isFinal?: boolean;
      icon?: RealEstateIconName;
    }>;
    illustrative?: boolean;
  };
}

/** 40. 住宅 30 年生命周期与流通性衰减曲线 MG（赛道四） */
export interface HousingLifecycleCurveScene extends SceneBase {
  module: 'housingLifecycleCurve';
  props: {
    kicker: string;
    title: string;
    accentWord?: string;
    yAxisLabel?: string;
    stages: Array<{
      at: number;
      yearLabel: string;
      title: string;
      sub: string;
      valuePct: number;
      tone: 'jade' | 'gold' | 'amber' | 'vermilion';
    }>;
    illustrative?: boolean;
  };
}

/** 41. 验房 / 签约 / 看房避坑核对清单板 MG（赛道五） */
export interface InspectionChecklistBoardScene extends SceneBase {
  module: 'inspectionChecklistBoard';
  props: {
    kicker: string;
    title: string;
    accentWord?: string;
    boardHeader: string;
    boardCode?: string;
    checks: Array<{
      at: number;
      markAt: number;
      title: string;
      sub: string;
      status: 'pass' | 'risk';
      badge?: string;
    }>;
    finalStamp?: {at: number; text: string; variant?: 'vermilion' | 'gold' | 'jade'};
  };
}

/** 42. 核心房产认知大反转圆弧舞台 MG（赛道五） */
export interface RadialMythFlipScene extends SceneBase {
  module: 'radialMythFlip';
  props: {
    kicker: string;
    mythLabel?: string;
    mythText: string;
    mythSub: string;
    flipAt: number;
    truthLabel?: string;
    truthText: string;
    truthSub: string;
    leftBar?: {label: string; value: string; tone?: AccentTone};
    rightBar?: {label: string; value: string; tone?: AccentTone};
  };
}

/* ================= 7.0 空间画廊与精雕数据图表新增（43–46） ================= */

/** 43. 3D 纵深立体画廊空间舞台（赛道二） */
export interface SpatialGallery3DScene extends SceneBase {
  module: 'spatialGallery3D';
  props: {
    kicker: string;
    title: string;
    accentWord?: string;
    items: Array<{
      at: number;
      tag: string;
      title: string;
      sub: string;
      metric?: string;
      icon?: RealEstateIconName;
      surface?: MaterialSurface;
      tone?: AccentTone;
      image: MediaBackdrop;
      imageBrief?: string;
    }>;
  };
}

/** 44. 3D 扇形展开实体相片卡组（赛道二） */
export interface FanDeckShowcaseScene extends SceneBase {
  module: 'fanDeckShowcase';
  props: {
    kicker: string;
    title: string;
    accentWord?: string;
    cards: Array<{
      at: number;
      num: string;
      title: string;
      sub: string;
      badge?: string;
      icon?: RealEstateIconName;
      surface?: MaterialSurface;
      tone?: AccentTone;
      image: MediaBackdrop;
      imageBrief?: string;
    }>;
    summaryCard?: {at: number; title: string; sub: string; surface?: MaterialSurface};
  };
}

/** 45. 3D 厚切发光环形饼状图＋配套图标占比图例（赛道四） */
export interface DonutBreakdownChartScene extends SceneBase {
  module: 'donutBreakdownChart';
  props: {
    kicker: string;
    title: string;
    accentWord?: string;
    centerLabel: string;
    centerValue: string;
    centerSub?: string;
    segments: Array<{
      at: number;
      label: string;
      sub?: string;
      pct: number;
      displayValue?: string;
      tone: 'gold' | 'jade' | 'vermilion' | 'teal' | 'amber';
      icon?: RealEstateIconName;
    }>;
    verdict?: {at: number; text: string; tone?: AccentTone};
    illustrative?: boolean;
  };
}

/** 46. 3D 双方案分组对比柱状图＋差值徽章（赛道四） */
export interface GroupedBarCompare3DScene extends SceneBase {
  module: 'groupedBarCompare3D';
  props: {
    kicker: string;
    title: string;
    accentWord?: string;
    seriesA: {name: string; tone?: 'vermilion' | 'amber' | 'gold'};
    seriesB: {name: string; tone?: 'jade' | 'teal' | 'gold'};
    unit?: string;
    groups: Array<{
      at: number;
      label: string;
      icon?: RealEstateIconName;
      valA: number;
      displayA: string;
      valB: number;
      displayB: string;
      deltaBadge?: string;
    }>;
    takeaway?: {at: number; title: string; sub: string; surface?: MaterialSurface};
    illustrative?: boolean;
  };
}

export type EpisodeScene =
  | OpeningHookScene
  | HookMontageScene
  | HookSplitDuelScene
  | NewsprintCommuniqueScene
  | ArchiveDiffScene
  | KineticStatementScene
  | PrismForkRibbonsScene
  | HostMagazineCardScene
  | MaterialBannersScene
  | DivergingBar3DScene
  | SplitPhotoDuelScene
  | PhotoCalloutStageScene
  | AccordionGalleryScene
  | FlipRevealCardsScene
  | SpatialGallery3DScene
  | FanDeckShowcaseScene
  | PipSlideSheetScene
  | DossierFolderScene
  | CometTimelineScene
  | CausalArcFlowScene
  | ShredEvidenceListScene
  | SwissPressureGaugeScene
  | PolicyCompassOrbitScene
  | RateWaterfallPairScene
  | FiscalSankeyFlowScene
  | SlashedConsensusScene
  | DualCitySparkHudScene
  | FramelessFloorLaserScene
  | EconomistLadder3DScene
  | BrassBalanceScaleScene
  | ThreeMaterialPillarsScene
  | IvoryMagazineOutroScene
  | BuildingElevationLabScene
  | SunlightSpacingLabScene
  | WindAcousticFlowScene
  | DistrictRadiusRadarScene
  | CommuteTimeVsSpaceScene
  | AreaEfficiencyBreakdownScene
  | CostLayerWalletScene
  | DonutBreakdownChartScene
  | GroupedBarCompare3DScene
  | RadarScoreDuelScene
  | NegotiationPriceLadderScene
  | HousingLifecycleCurveScene
  | InspectionChecklistBoardScene
  | RadialMythFlipScene;

export interface EpisodeBlueprint {
  voiceHash?: string;
  schemaVersion: '7.0.0';
  episodeId: string;
  title: string;
  fps: number;
  totalFrames: number;
  /** 是否为版式参考（正式成片必须设为 false） */
  isDemo?: boolean;
  /** 无生图能力环境的显式降级开关（仍保留五赛道反重复检查） */
  noImages?: boolean;
  brand: BrandProfile;
  audio: {
    voiceoverSrc?: string;
    musicSfxBedSrc?: string;
    /** 渲染混音时是否开启广播级人声精修链（默认 true） */
    polishVoice?: boolean;
    /** 金句停顿 BGM 抽离区间 */
    audioDrops?: AudioDropCue[];
    bgmStages: BgmStage[];
    sfxEvents: SfxEvent[];
  };
  chapters: ChapterNavItem[];
  scenes: EpisodeScene[];
  captions: CaptionEntry[];
  voiceLevels?: number[];
}
