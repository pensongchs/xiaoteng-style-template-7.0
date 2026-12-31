import React from 'react';
import {
  AbsoluteFill,
  Freeze,
  Img,
  OffthreadVideo,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import type {
  AccentTone,
  ImageCallout,
  ImpactCue,
  MaterialSurface,
  MediaBackdrop,
  MotionStyle,
  TransitionKind,
} from '../types/episode';

export const TRANS_OVERLAP = 12;

export const FONT_SANS =
  '"AlibabaHealth", -apple-system, BlinkMacSystemFont, "PingFang SC", "Microsoft YaHei", sans-serif';
export const FONT_BLACK = '"PHBlack", "AlibabaHealth", "PingFang SC", sans-serif';
export const FONT_SERIF = '"JCSong", "PHBlack", "Songti SC", serif';

/**
 * 小滕视频风格 7.0 · 邦泰 V9.0 高定丝绒光影调色板与五材质体系
 * 彻底告别浑浊毛玻璃与 AI 泛蓝大框，严守 80/15/5 建筑编辑部克制美学。
 */
export const PALETTE = {
  bgCharcoal: '#141312',
  ivory: '#F6F1E7',
  ivoryDeep: '#E8DFCE',
  ink: '#181614',
  inkSoft: '#4E473E',
  gold: '#E5B454',
  goldBright: '#F6DFAA',
  goldDeep: '#9D7226',
  vermilion: '#C73B2E',
  vermilionBright: '#F6A092',
  vermilionStrong: '#E5483A',
  vermilionSoft: '#FCD5D0',
  jade: '#1A8565',
  jadeBright: '#96E8CA',
  jadeStrong: '#34D399',
  jadeSoft: '#C5F2E1',
  teal: '#1D8496',
  tealBright: '#67D4E0',
  amber: '#D47A14',
  amberBright: '#F7C266',
  white: '#FFFBF2',
  muted: '#A39A8E',
};

/** 6 套差异化物理动效性格（绝不千篇一律同速入场） */
export const MOTION_PRESETS: Record<MotionStyle, {damping: number; stiffness: number; mass: number}> = {
  editorial: {damping: 20, stiffness: 155, mass: 0.9},
  appleSpring: {damping: 22, stiffness: 165, mass: 0.88},
  slam: {damping: 11, stiffness: 230, mass: 0.72},
  focusSlide: {damping: 24, stiffness: 190, mass: 0.82},
  cardFlip: {damping: 18, stiffness: 140, mass: 0.95},
  hardCut: {damping: 32, stiffness: 360, mass: 0.5},
};

export function resolveToneColor(tone: AccentTone = 'gold', bright = true): string {
  switch (tone) {
    case 'jade':
      return bright ? PALETTE.jadeBright : PALETTE.jade;
    case 'vermilion':
      return bright ? PALETTE.vermilionBright : PALETTE.vermilion;
    case 'teal':
      return bright ? PALETTE.tealBright : PALETTE.teal;
    case 'amber':
      return bright ? PALETTE.amberBright : PALETTE.amber;
    case 'gold':
    default:
      return bright ? PALETTE.goldBright : PALETTE.gold;
  }
}

/**
 * 四层丝绒实体表面（172° 丝绒微光 + 棚拍天光晕 + 1.5px 顶棱高光 + 6px 内嵌细框 + 三层接地深影）
 * 零 backdrop-filter 闪跳，边框全部显式属性名便于安全覆盖。
 */
export const MATERIAL_STYLES: Record<
  MaterialSurface,
  {
    bg: string;
    zenithGlow: string;
    borderColor: string;
    innerFrame: string;
    shadow: string;
    topRim: string;
    textMain: string;
    textSub: string;
    isLight: boolean;
  }
> = {
  ivory: {
    bg: 'linear-gradient(172deg, #F8F3EA 0%, #EFE7D8 58%, #E6DCC8 100%)',
    zenithGlow: 'radial-gradient(ellipse at 50% 0%, rgba(255,255,255,0.85) 0%, transparent 62%)',
    borderColor: 'rgba(170, 138, 84, 0.48)',
    innerFrame: 'rgba(166, 121, 40, 0.16)',
    shadow:
      '0 2px 6px rgba(10,8,5,0.16), 0 14px 32px rgba(10,8,5,0.22), 0 28px 60px rgba(8,6,4,0.28), inset 0 1.5px 0 rgba(255,255,255,0.96)',
    topRim: 'linear-gradient(90deg, transparent, #C99A44 35%, #FFF6DF 50%, #C99A44 65%, transparent)',
    textMain: '#181614',
    textSub: '#544C42',
    isLight: true,
  },
  bronze: {
    bg: 'linear-gradient(172deg, #31251B 0%, #221912 56%, #18110C 100%)',
    zenithGlow: 'radial-gradient(ellipse at 50% 0%, rgba(246,223,170,0.16) 0%, transparent 58%)',
    borderColor: 'rgba(231, 193, 120, 0.36)',
    innerFrame: 'rgba(246, 223, 170, 0.10)',
    shadow:
      '0 2px 8px rgba(0,0,0,0.42), 0 16px 36px rgba(6,4,2,0.48), 0 30px 64px rgba(0,0,0,0.46), inset 0 1.5px 0 rgba(246,223,170,0.34)',
    topRim: 'linear-gradient(90deg, transparent, #D7AE5A 30%, #FFF2D2 50%, #D7AE5A 70%, transparent)',
    textMain: '#FFFBF2',
    textSub: '#E7D1A4',
    isLight: false,
  },
  jade: {
    bg: 'linear-gradient(172deg, #16362D 0%, #0F2620 56%, #0A1B16 100%)',
    zenithGlow: 'radial-gradient(ellipse at 50% 0%, rgba(150,232,202,0.16) 0%, transparent 58%)',
    borderColor: 'rgba(94, 212, 169, 0.36)',
    innerFrame: 'rgba(150, 232, 202, 0.10)',
    shadow:
      '0 2px 8px rgba(0,0,0,0.40), 0 16px 36px rgba(3,16,12,0.48), 0 30px 64px rgba(0,0,0,0.44), inset 0 1.5px 0 rgba(191,242,223,0.30)',
    topRim: 'linear-gradient(90deg, transparent, #34D399 30%, #D3FAEA 50%, #34D399 70%, transparent)',
    textMain: '#F6FCF9',
    textSub: '#B7EADB',
    isLight: false,
  },
  obsidian: {
    bg: 'linear-gradient(172deg, #23201D 0%, #181614 56%, #110F0E 100%)',
    zenithGlow: 'radial-gradient(ellipse at 50% 0%, rgba(255,244,218,0.10) 0%, transparent 56%)',
    borderColor: 'rgba(246, 223, 170, 0.24)',
    innerFrame: 'rgba(255, 248, 236, 0.08)',
    shadow:
      '0 2px 8px rgba(0,0,0,0.44), 0 16px 36px rgba(0,0,0,0.48), 0 30px 64px rgba(0,0,0,0.48), inset 0 1.5px 0 rgba(255,246,226,0.22)',
    topRim: 'linear-gradient(90deg, transparent, #E5B454 32%, #FFF3D4 50%, #E5B454 68%, transparent)',
    textMain: '#FFFBF2',
    textSub: '#D6CEC1',
    isLight: false,
  },
  vermilion: {
    bg: 'linear-gradient(172deg, #421916 0%, #2C100E 56%, #1F0A09 100%)',
    zenithGlow: 'radial-gradient(ellipse at 50% 0%, rgba(246,160,146,0.18) 0%, transparent 58%)',
    borderColor: 'rgba(242, 100, 87, 0.44)',
    innerFrame: 'rgba(252, 213, 208, 0.12)',
    shadow:
      '0 2px 8px rgba(0,0,0,0.44), 0 16px 36px rgba(24,4,4,0.52), 0 30px 64px rgba(0,0,0,0.48), inset 0 1.5px 0 rgba(252,213,208,0.28)',
    topRim: 'linear-gradient(90deg, transparent, #E55A4B 30%, #FFD6CF 50%, #E55A4B 70%, transparent)',
    textMain: '#FFFBF8',
    textSub: '#F8C4BC',
    isLight: false,
  },
};

/** 深凹机械仪槽底材（承载柱图、精密仪表盘与数字面板） */
export const RECESSED_WELL_STYLE: React.CSSProperties = {
  background: 'linear-gradient(180deg, rgba(10,9,8,0.68) 0%, rgba(18,16,14,0.52) 100%)',
  borderTop: '1px solid rgba(0,0,0,0.58)',
  borderRight: '1px solid rgba(255,248,236,0.08)',
  borderBottom: '1px solid rgba(255,248,236,0.12)',
  borderLeft: '1px solid rgba(0,0,0,0.42)',
  boxShadow: 'inset 0 6px 18px rgba(0,0,0,0.58), inset 0 -1px 0 rgba(255,248,236,0.06)',
};

export const GlobalFonts: React.FC = () => (
  <style>{`
    @font-face {
      font-family: 'PHBlack';
      src: url('${staticFile('fonts/PHBlack.woff2')}') format('woff2');
      font-weight: 900;
      font-style: normal;
    }
    @font-face {
      font-family: 'JCSong';
      src: url('${staticFile('fonts/JCSong.ttf')}') format('truetype');
      font-weight: 700;
      font-style: normal;
    }
    @font-face {
      font-family: 'AlibabaHealth';
      src: url('${staticFile('fonts/HealthReg.ttf')}') format('truetype');
      font-weight: 400;
      font-style: normal;
    }
    @font-face {
      font-family: 'AlibabaHealth';
      src: url('${staticFile('fonts/HealthBold.ttf')}') format('truetype');
      font-weight: 700;
      font-style: normal;
    }
    * { box-sizing: border-box; }
  `}</style>
);

export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const easeInOutCubic = (t: number) => {
  const x = clamp01(t);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
};
export const easeOutCubic = (t: number) => 1 - Math.pow(1 - clamp01(t), 3);
export const easeOutQuart = (t: number) => 1 - Math.pow(1 - clamp01(t), 4);
export const detRand = (seed: number) => {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

export function computeImpactShake(frame: number, impacts: ImpactCue[]) {
  let dx = 0;
  let dy = 0;
  let flash = 0;
  for (const imp of impacts) {
    const dt = frame - imp.at;
    const dur = imp.dur ?? 10;
    if (dt >= 0 && dt < dur) {
      const decay = Math.pow(1 - dt / dur, 1.5);
      const power = imp.power ?? 12;
      dx += (detRand(frame * 1.7 + imp.at) - 0.5) * 2 * power * decay;
      dy += (detRand(frame * 2.3 + imp.at + 9) - 0.5) * 1.4 * power * decay;
      if (dt < 5) flash = Math.max(flash, (1 - dt / 5) * 0.20);
    }
  }
  const active = Math.abs(dx) > 0.05 || Math.abs(dy) > 0.05;
  return {
    dx,
    dy,
    flash,
    transform: active ? `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)` : undefined,
  };
}

/** 显式四边边框辅助函数（绝不混用 shorthand border 与 borderLeft） */
export const explicitBorder = (width: number, color: string, style: 'solid' | 'dashed' = 'solid'): React.CSSProperties => ({
  borderTopWidth: width,
  borderRightWidth: width,
  borderBottomWidth: width,
  borderLeftWidth: width,
  borderTopStyle: style,
  borderRightStyle: style,
  borderBottomStyle: style,
  borderLeftStyle: style,
  borderTopColor: color,
  borderRightColor: color,
  borderBottomColor: color,
  borderLeftColor: color,
});

/**
 * 触感印章 / 红蜡砸落特效（朱砂 / 暗金 / 翡翠 / 冰蓝）
 */
export const EditorialStamp: React.FC<{
  frame: number;
  at: number;
  outAt?: number;
  x: number;
  y: number;
  text: string;
  subtext?: string;
  icon?: 'cross' | 'check' | 'warn' | 'bolt' | 'seal' | 'none';
  variant?: 'vermilion' | 'gold' | 'jade' | 'ice';
  size?: 'md' | 'lg' | 'xl';
  tiltDeg?: number;
}> = ({
  frame,
  at,
  outAt,
  x,
  y,
  text,
  subtext,
  icon = 'none',
  variant = 'vermilion',
  size = 'lg',
  tiltDeg = -4,
}) => {
  const {fps} = useVideoConfig();
  if (frame < at) return null;
  const fadeOut = outAt !== undefined ? 1 - clamp01((frame - outAt) / 10) : 1;
  if (fadeOut <= 0) return null;

  const pop = spring({frame: frame - at, fps, config: MOTION_PRESETS.slam});
  const ring = easeOutCubic(clamp01((frame - at) / 22));
  const settled = frame - at > 26;

  const scale = settled ? 1 : lerp(2.0, 1, pop);
  const rot = settled ? tiltDeg : lerp(tiltDeg - 12, tiltDeg, pop);
  const op = Math.min(1, pop * 1.6) * fadeOut;

  const themes = {
    vermilion: {border: '#E5483A', bg: 'linear-gradient(148deg, #B82B1E, #7F1912)', text: '#FFFBF5', sub: '#FFD6CF', glow: '#E5483A'},
    gold: {border: '#F6DFAA', bg: 'linear-gradient(148deg, #3D2D19, #21170C)', text: '#FFFBF2', sub: '#F6DFAA', glow: '#E5B454'},
    jade: {border: '#5EEAD4', bg: 'linear-gradient(148deg, #10493B, #092B22)', text: '#F7FFFC', sub: '#99F6E4', glow: '#34D399'},
    ice: {border: '#7DD3FC', bg: 'linear-gradient(148deg, #113245, #0B1F2C)', text: '#F0F9FF', sub: '#BAE6FD', glow: '#38BDF8'},
  }[variant];

  const fontSize = size === 'xl' ? 72 : size === 'lg' ? 52 : 38;
  const padX = size === 'xl' ? 44 : size === 'lg' ? 34 : 26;
  const padY = size === 'xl' ? 20 : size === 'lg' ? 14 : 10;

  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        transform: 'translate(-50%, -50%)',
        pointerEvents: 'none',
        zIndex: 55,
        opacity: fadeOut,
      }}
    >
      {ring < 1 && (
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: '50%',
            width: size === 'xl' ? 360 : 250,
            height: size === 'xl' ? 360 : 250,
            borderRadius: '50%',
            ...explicitBorder(3.5, themes.glow),
            transform: `translate(-50%, -50%) scale(${(0.45 + ring * 1.9).toFixed(3)})`,
            opacity: (1 - ring) * 0.85,
          }}
        />
      )}

      <div
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 16,
          padding: `${padY}px ${padX}px`,
          borderRadius: 12,
          ...explicitBorder(3, themes.border),
          background: themes.bg,
          boxShadow: `0 20px 48px rgba(0,0,0,0.48), 0 0 28px ${themes.glow}4D, inset 0 2px 0 rgba(255,255,255,0.34)`,
          transform: `scale(${scale.toFixed(4)}) rotate(${rot.toFixed(2)}deg)`,
          opacity: op,
          whiteSpace: 'nowrap',
        }}
      >
        {icon !== 'none' && (
          <div
            style={{
              width: fontSize * 0.86,
              height: fontSize * 0.86,
              borderRadius: icon === 'seal' ? 8 : '50%',
              background: 'rgba(255,255,255,0.16)',
              ...explicitBorder(2, themes.border),
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: FONT_BLACK,
              fontSize: fontSize * 0.52,
              color: themes.text,
              lineHeight: 1,
            }}
          >
            {icon === 'cross' ? '✕' : icon === 'check' ? '✓' : icon === 'bolt' ? '⚡' : icon === 'seal' ? '定' : '!'}
          </div>
        )}
        <div style={{display: 'flex', flexDirection: 'column', gap: 3}}>
          <span
            style={{
              fontFamily: FONT_BLACK,
              fontSize,
              color: themes.text,
              letterSpacing: '0.05em',
              lineHeight: 1.06,
              textShadow: '0 4px 12px rgba(0,0,0,0.42)',
            }}
          >
            {text}
          </span>
          {subtext && (
            <span style={{fontFamily: FONT_SANS, fontWeight: 700, fontSize: 28, color: themes.sub, letterSpacing: '0.04em'}}>
              {subtext}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

/**
 * 满幅 1080p 正放实景背景层，转场预览保留首帧，正文从指定素材帧起播。
 */
export const FullBleedVisual: React.FC<{
  backdrop?: MediaBackdrop;
  startFrame: number;
  endFrame: number;
  opacity?: number;
  overrideShiftX?: number;
  overrideScale?: number;
  darken?: number;
}> = ({backdrop, startFrame, endFrame, opacity = 1, overrideShiftX = 0, overrideScale = 1, darken = 0}) => {
  const frame = useCurrentFrame();
  const dur = Math.max(1, endFrame - startFrame);
  const p = clamp01((frame - startFrame) / dur);

  const src = backdrop?.src ?? 'ambient:warmCharcoal';
  const kind = backdrop?.kind ?? 'image';
  const zoomFrom = backdrop?.zoomFrom ?? 1.02;
  const zoomTo = backdrop?.zoomTo ?? 1.08;
  const panXFrom = backdrop?.panXFrom ?? 0;
  const panXTo = backdrop?.panXTo ?? 0;
  const panYFrom = backdrop?.panYFrom ?? 0;
  const panYTo = backdrop?.panYTo ?? 0;
  const brightness = backdrop?.brightness ?? 0.98;
  const contrast = backdrop?.contrast ?? 1.05;
  const saturate = backdrop?.saturate ?? 1.06;
  const scrim = backdrop?.scrim ?? 'subtleBottom';
  const startFromVideoFrame = backdrop?.startFromVideoFrame ?? 0;

  const sc = lerp(zoomFrom, zoomTo, p) * overrideScale;
  const px = lerp(panXFrom, panXTo, p) + overrideShiftX;
  const py = lerp(panYFrom, panYTo, p);

  const mediaStyle: React.CSSProperties = {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    transform: `scale(${sc.toFixed(4)}) translate3d(${px.toFixed(1)}px, ${py.toFixed(1)}px, 0)`,
    filter: `brightness(${brightness}) contrast(${contrast}) saturate(${saturate})`,
  };

  const scrimGradient: Record<string, string | undefined> = {
    none: undefined,
    subtleBottom:
      'linear-gradient(180deg, rgba(16,14,12,0.28) 0%, rgba(16,14,12,0.04) 30%, rgba(16,14,12,0.08) 66%, rgba(14,12,10,0.62) 100%)',
    leftWarm:
      'linear-gradient(90deg, rgba(18,15,12,0.74) 0%, rgba(18,15,12,0.36) 46%, rgba(18,15,12,0.08) 78%, rgba(18,15,12,0.16) 100%)',
    balancedCenter:
      'radial-gradient(ellipse at 50% 48%, rgba(18,15,12,0.30) 0%, rgba(18,15,12,0.18) 56%, rgba(14,12,10,0.48) 100%)',
    topBottomSoft:
      'linear-gradient(180deg, rgba(18,15,12,0.48) 0%, rgba(18,15,12,0.10) 28%, rgba(18,15,12,0.12) 70%, rgba(14,12,10,0.64) 100%)',
    warmDarkStage:
      'linear-gradient(180deg, rgba(16,14,12,0.62) 0%, rgba(16,14,12,0.44) 50%, rgba(12,10,9,0.72) 100%)',
    lightOutro:
      'linear-gradient(135deg, rgba(250,247,241,0.95) 0%, rgba(244,238,226,0.92) 52%, rgba(249,243,231,0.95) 100%)',
  };

  if (src.startsWith('ambient:')) {
    const preset = src.replace('ambient:', '');
    const ambientMap: Record<string, string> = {
      warmCharcoal: 'radial-gradient(ellipse at 72% 32%, #3B2D1F 0%, #1C1815 50%, #100E0C 100%)',
      duskGold: 'linear-gradient(135deg, #2D2218 0%, #191614 52%, #0F1316 100%)',
      emeraldNight: 'radial-gradient(ellipse at 30% 40%, #153D31 0%, #101A17 54%, #0B0D0C 100%)',
      crimsonRain: 'radial-gradient(ellipse at 50% 45%, #3E1A18 0%, #191314 55%, #0F0D0E 100%)',
      lightIvory: 'linear-gradient(135deg, #F8F4EC 0%, #EEE6D7 54%, #E4DAC8 100%)',
    };
    return (
      <AbsoluteFill style={{overflow: 'hidden', opacity, background: ambientMap[preset] ?? ambientMap.warmCharcoal}}>
        <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0, opacity: preset === 'lightIvory' ? 0.14 : 0.16}}>
          <g stroke={preset === 'lightIvory' ? '#9D7226' : '#F6DFAA'} strokeWidth={1}>
            {[240, 480, 720, 960, 1200, 1440, 1680].map((x) => (
              <line key={x} x1={x} y1={0} x2={x} y2={1080} strokeDasharray="4 10" />
            ))}
            {[220, 440, 660, 880].map((y) => (
              <line key={y} x1={0} y1={y} x2={1920} y2={y} strokeDasharray="4 10" />
            ))}
          </g>
        </svg>
        {darken > 0.005 && (
          <AbsoluteFill style={{background: `rgba(12,10,8,${clamp01(darken).toFixed(3)})`, pointerEvents: 'none'}} />
        )}
      </AbsoluteFill>
    );
  }

  const video = kind === 'video' && (
    <Sequence from={startFrame} layout="none">
      <OffthreadVideo src={staticFile(src)} startFrom={startFromVideoFrame} muted style={mediaStyle} />
    </Sequence>
  );

  return (
    <AbsoluteFill style={{overflow: 'hidden', opacity}}>
      {kind === 'video' ? (
        frame < startFrame ? <Freeze frame={startFrame}>{video}</Freeze> : video
      ) : (
        <Img src={staticFile(src)} style={mediaStyle} />
      )}
      {scrim !== 'none' && scrimGradient[scrim] && (
        <AbsoluteFill style={{background: scrimGradient[scrim], pointerEvents: 'none'}} />
      )}
      {darken > 0.005 && (
        <AbsoluteFill style={{background: `rgba(12,10,8,${clamp01(darken).toFixed(3)})`, pointerEvents: 'none'}} />
      )}
    </AbsoluteFill>
  );
};

/**
 * 编辑级浮空标题（预留安全 clipPath，无框建筑感眉标，零渐变黑字 Bug，字号 ≥ 28px）
 */
export const EditorialHeadline: React.FC<{
  frame: number;
  at: number;
  outAt?: number;
  title: string;
  accentWord?: string;
  accentColor?: string;
  kicker?: string;
  x?: number;
  y?: number;
  align?: 'left' | 'center' | 'right';
  fontSize?: number;
  serif?: boolean;
  darkInk?: boolean;
}> = ({
  frame,
  at,
  outAt,
  title,
  accentWord,
  accentColor = PALETTE.goldBright,
  kicker,
  x = 110,
  y = 104,
  align = 'left',
  fontSize = 64,
  serif = true,
  darkInk = false,
}) => {
  if (frame < at) return null;
  const inP = easeOutQuart(clamp01((frame - at) / 14));
  const outP = outAt !== undefined ? 1 - clamp01((frame - outAt) / 10) : 1;
  if (outP <= 0) return null;

  const lineW = easeOutQuart(clamp01((frame - at - 3) / 16));
  const settled = inP >= 0.999 && outP >= 0.999;
  const ty = settled ? 0 : (1 - inP) * 28;

  const renderTitle = () => {
    if (!accentWord || !title.includes(accentWord)) return title;
    const parts = title.split(accentWord);
    return (
      <>
        {parts[0]}
        <span style={{color: accentColor}}>{accentWord}</span>
        {parts.slice(1).join(accentWord)}
      </>
    );
  };

  const anchorTransform = align === 'center' ? 'translateX(-50%)' : align === 'right' ? 'translateX(-100%)' : undefined;

  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        transform: anchorTransform,
        textAlign: align,
        opacity: outP,
        zIndex: 38,
        pointerEvents: 'none',
      }}
    >
      {kicker && (
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 12,
            marginBottom: 10,
            opacity: easeOutCubic(clamp01((frame - at) / 8)),
            transform: settled ? undefined : `translate3d(0, ${(1 - inP) * 10}px, 0)`,
          }}
        >
          <span
            style={{
              width: 8,
              height: 8,
              borderRadius: 1.5,
              transform: 'rotate(45deg)',
              background: accentColor,
              boxShadow: darkInk ? 'none' : `0 0 10px ${accentColor}88`,
              flexShrink: 0,
            }}
          />
          <span
            style={{
              fontFamily: FONT_BLACK,
              fontSize: 28,
              fontWeight: 900,
              color: darkInk ? PALETTE.goldDeep : accentColor,
              letterSpacing: '0.08em',
              textShadow: darkInk ? 'none' : '0 3px 12px rgba(0,0,0,0.72)',
            }}
          >
            {kicker}
          </span>
        </div>
      )}

      <div
        style={{
          clipPath: settled ? undefined : 'inset(-20px -36px 0px -36px)',
        }}
      >
        <div
          style={{
            fontFamily: serif ? FONT_SERIF : FONT_BLACK,
            fontSize,
            lineHeight: 1.12,
            color: darkInk ? PALETTE.ink : PALETTE.white,
            letterSpacing: '0.03em',
            whiteSpace: 'nowrap',
            opacity: easeOutCubic(clamp01((frame - at) / 8)),
            transform: settled ? undefined : `translate3d(0, ${ty.toFixed(1)}px, 0)`,
            textShadow: darkInk ? 'none' : '0 6px 20px rgba(0, 0, 0, 0.72)',
          }}
        >
          {renderTitle()}
        </div>
      </div>

      <div
        style={{
          marginTop: 10,
          height: 3,
          width: `${Math.round(lineW * 260)}px`,
          marginLeft: align === 'center' ? 'auto' : align === 'right' ? 'auto' : 0,
          marginRight: align === 'center' ? 'auto' : 0,
          borderRadius: 2,
          background: `linear-gradient(90deg, ${accentColor}, transparent)`,
        }}
      />
    </div>
  );
};

/**
 * 邦泰 V9.0 四层丝绒实体卡片（零 backdrop-filter 闪跳，零简长写 border 冲突）
 */
export const MaterialCard: React.FC<{
  frame: number;
  at: number;
  outAt?: number;
  surface?: MaterialSurface;
  motion?: MotionStyle;
  style?: React.CSSProperties;
  showInnerFrame?: boolean;
  children: React.ReactNode;
}> = ({frame, at, outAt, surface = 'ivory', motion = 'appleSpring', style, showInnerFrame = true, children}) => {
  const {fps} = useVideoConfig();
  const visible = frame >= at;
  const inP = visible ? spring({frame: frame - at, fps, config: MOTION_PRESETS[motion]}) : 0;
  const outP = outAt !== undefined ? 1 - clamp01((frame - outAt) / 10) : 1;
  const op = Math.min(1, inP * 1.25) * outP;
  const settled = visible && frame - at > 26 && outP >= 0.999;
  const mat = MATERIAL_STYLES[surface];

  return (
    <div
      style={{
        position: 'relative',
        borderRadius: 16,
        background: mat.bg,
        ...explicitBorder(1.5, mat.borderColor),
        boxShadow: mat.shadow,
        opacity: op,
        visibility: op <= 0.001 ? 'hidden' : 'visible',
        transform: settled
          ? undefined
          : `translate3d(0, ${((1 - clamp01(inP)) * 20).toFixed(1)}px, 0) scale(${(0.96 + clamp01(inP) * 0.04).toFixed(4)})`,
        overflow: 'hidden',
        isolation: 'isolate',
        ...style,
      }}
    >
      {/* Shelf zenith light sheen (zIndex: -1 strictly behind card text/content) */}
      <div style={{position: 'absolute', inset: 0, background: mat.zenithGlow, pointerEvents: 'none', zIndex: -1}} />
      {/* 1.5px top rim highlight */}
      <div style={{position: 'absolute', top: 0, left: '8%', right: '8%', height: 2, background: mat.topRim, pointerEvents: 'none', zIndex: 2}} />
      {/* 6px inset architectural frame */}
      {showInnerFrame && (
        <div
          style={{
            position: 'absolute',
            inset: 6,
            borderRadius: 11,
            ...explicitBorder(1, mat.innerFrame),
            pointerEvents: 'none',
            zIndex: 2,
          }}
        />
      )}
      {children}
    </div>
  );
};

/**
 * 随内容有机生长容器（数值插值 width/height，杜绝 height: auto 抖动与空壳干等）
 */
export const OrganicGrowCard: React.FC<{
  frame: number;
  at: number;
  targetWidth: number;
  targetHeight: number;
  initialHeight?: number;
  initialWidth?: number;
  surface?: MaterialSurface;
  axis?: 'y' | 'x' | 'both';
  style?: React.CSSProperties;
  children: React.ReactNode;
}> = ({
  frame,
  at,
  targetWidth,
  targetHeight,
  initialHeight = 120,
  initialWidth = 220,
  surface = 'obsidian',
  axis = 'y',
  style,
  children,
}) => {
  const {fps} = useVideoConfig();
  const visible = frame >= at;
  const p = visible ? clamp01(spring({frame: frame - at, fps, config: MOTION_PRESETS.appleSpring})) : 0;
  const w = axis === 'x' || axis === 'both' ? Math.round(lerp(initialWidth, targetWidth, p)) : targetWidth;
  const h = axis === 'y' || axis === 'both' ? Math.round(lerp(initialHeight, targetHeight, p)) : targetHeight;
  const mat = MATERIAL_STYLES[surface];

  return (
    <div
      style={{
        position: 'relative',
        width: w,
        height: h,
        borderRadius: 16,
        background: mat.bg,
        ...explicitBorder(1.5, mat.borderColor),
        boxShadow: mat.shadow,
        opacity: visible ? Math.min(1, p * 1.4) : 0,
        visibility: visible ? 'visible' : 'hidden',
        overflow: 'hidden',
        ...style,
      }}
    >
      <div style={{position: 'absolute', inset: 0, background: mat.zenithGlow, pointerEvents: 'none'}} />
      <div style={{position: 'absolute', top: 0, left: '8%', right: '8%', height: 2, background: mat.topRim, pointerEvents: 'none'}} />
      <div style={{width: targetWidth, height: targetHeight, position: 'relative'}}>{children}</div>
    </div>
  );
};

/**
 * 建筑切角锐利标签（替代满屏泛滥椭圆小药丸，4px 微圆角＋左侧 3.5px 语义棱边，字号 ≥ 28px）
 */
export const EditorialPill: React.FC<{
  frame: number;
  at: number;
  outAt?: number;
  label: string;
  accent?: string;
  icon?: string;
  surface?: MaterialSurface;
  style?: React.CSSProperties;
  fontSize?: number;
}> = ({frame, at, outAt, label, accent = PALETTE.gold, icon, surface = 'obsidian', style, fontSize = 30}) => {
  if (frame < at) return null;
  const inP = easeOutQuart(clamp01((frame - at) / 12));
  const outP = outAt !== undefined ? 1 - clamp01((frame - outAt) / 10) : 1;
  if (outP <= 0) return null;
  const settled = inP >= 0.999 && outP >= 0.999;
  const mat = MATERIAL_STYLES[surface];

  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 12,
        padding: '11px 24px 11px 20px',
        borderRadius: 6,
        background: mat.bg,
        borderTopWidth: 1,
        borderRightWidth: 1,
        borderBottomWidth: 1,
        borderLeftWidth: 4,
        borderTopStyle: 'solid',
        borderRightStyle: 'solid',
        borderBottomStyle: 'solid',
        borderLeftStyle: 'solid',
        borderTopColor: mat.borderColor,
        borderRightColor: mat.borderColor,
        borderBottomColor: mat.borderColor,
        borderLeftColor: accent,
        boxShadow: mat.shadow,
        opacity: inP * outP,
        transform: settled ? undefined : `translate3d(0, ${((1 - inP) * 14).toFixed(1)}px, 0)`,
        whiteSpace: 'nowrap',
        ...style,
      }}
    >
      {icon && (
        <span style={{fontSize: Math.max(24, fontSize * 0.88), lineHeight: 1, color: accent, fontWeight: 900}}>{icon}</span>
      )}
      <span
        style={{
          fontFamily: FONT_SANS,
          fontWeight: 700,
          fontSize: Math.max(28, fontSize),
          color: mat.textMain,
          letterSpacing: '0.03em',
          lineHeight: 1.15,
        }}
      >
        {label}
      </span>
    </div>
  );
};

/** 因果逻辑转场容器（支持 opticalZoom / slide / cameraPush / materialWipe / irisExpand） */
export const SceneTransitionRig: React.FC<{
  startFrame: number;
  endFrame: number;
  inTransition?: TransitionKind;
  outTransition?: TransitionKind;
  impacts?: ImpactCue[];
  children: React.ReactNode;
}> = ({startFrame, endFrame, inTransition = 'none', outTransition = 'none', impacts = [], children}) => {
  const frame = useCurrentFrame();
  const half = TRANS_OVERLAP / 2;

  let op = 1;
  let tx = 0;
  let ty = 0;
  let sc = 1;
  let clipPath: string | undefined = undefined;
  let transitioning = false;

  if (inTransition !== 'none' && frame < startFrame + half) {
    transitioning = true;
    const p = easeInOutCubic(clamp01((frame - (startFrame - half)) / TRANS_OVERLAP));
    if (inTransition === 'materialWipe') {
      const xTop = lerp(115, 0, p);
      const xBot = lerp(135, 0, p);
      clipPath = `polygon(${xTop.toFixed(1)}% 0%, 100% 0%, 100% 100%, ${Math.max(0, xBot - 20).toFixed(1)}% 100%)`;
      op = Math.min(1, p * 1.4);
    } else if (inTransition === 'irisExpand') {
      const r = lerp(8, 125, p);
      clipPath = `circle(${r.toFixed(1)}% at 50% 50%)`;
      op = Math.min(1, p * 1.5);
    } else {
      op = p;
      if (inTransition === 'opticalZoomIn') sc = lerp(1.06, 1, p);
      else if (inTransition === 'opticalZoomOut') sc = lerp(0.94, 1, p);
      else if (inTransition === 'cameraPush') {
        sc = lerp(1.12, 1, p);
        ty = lerp(24, 0, p);
      } else if (inTransition === 'slideLeft') tx = lerp(90, 0, p);
      else if (inTransition === 'slideUp') ty = lerp(70, 0, p);
    }
  }

  if (outTransition !== 'none' && frame > endFrame - half) {
    transitioning = true;
    const p = easeInOutCubic(clamp01((frame - (endFrame - half)) / TRANS_OVERLAP));
    op = Math.min(op, 1 - p);
    if (outTransition === 'opticalZoomIn') sc = lerp(1, 0.96, p);
    else if (outTransition === 'opticalZoomOut') sc = lerp(1, 1.05, p);
    else if (outTransition === 'cameraPush') sc = lerp(1, 1.09, p);
    else if (outTransition === 'slideLeft') tx = lerp(0, -70, p);
    else if (outTransition === 'slideUp') ty = lerp(0, -55, p);
  }

  const shake = computeImpactShake(frame, impacts);
  const transformStr =
    transitioning || shake.transform
      ? `translate3d(${(tx + shake.dx).toFixed(1)}px, ${(ty + shake.dy).toFixed(1)}px, 0) scale(${sc.toFixed(4)})`
      : undefined;

  return (
    <AbsoluteFill style={{opacity: op, transform: transformStr, clipPath, overflow: 'hidden'}}>
      {children}
      {shake.flash > 0.01 && (
        <AbsoluteFill style={{background: '#FFF8EB', opacity: shake.flash, pointerEvents: 'none', zIndex: 62}} />
      )}
    </AbsoluteFill>
  );
};

/**
 * 顶部暖炭黑曜 5 章节导航栏（清爽无底线进度条，0px 抖动）
 */
export const SlimChapterRail: React.FC<{
  chapters: Array<{id: string; navLabel: string; startFrame: number; endFrame: number; accent: string}>;
}> = ({chapters}) => {
  const frame = useCurrentFrame();
  const body = chapters.filter((s) => s.navLabel);
  if (!body.length) return null;

  const firstStart = body[0].startFrame;
  const lastEnd = body[body.length - 1].endFrame;
  if (frame < firstStart || frame >= lastEnd) return null;

  const op = Math.min(clamp01((frame - firstStart) / 10), clamp01((lastEnd - frame) / 10));
  const activeIdx = body.findIndex((s) => frame >= s.startFrame && frame < s.endFrame);

  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        top: 22,
        display: 'flex',
        justifyContent: 'center',
        pointerEvents: 'none',
        zIndex: 85,
        opacity: op,
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 6,
          height: 46,
          padding: '0 10px',
          borderRadius: 8,
          background: 'linear-gradient(180deg, rgba(28,25,22,0.92), rgba(16,14,12,0.94))',
          ...explicitBorder(1, 'rgba(246, 223, 170, 0.28)'),
          boxShadow: '0 8px 24px rgba(0, 0, 0, 0.40)',
        }}
      >
        {body.map((sc, idx) => {
          const isActive = idx === activeIdx;
          const isPassed = idx < activeIdx;
          return (
            <div
              key={sc.id}
              style={{
                position: 'relative',
                minWidth: 168,
                padding: '0 18px',
                height: 34,
                borderRadius: 5,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: isActive ? 'rgba(246,223,170,0.12)' : 'transparent',
                fontFamily: FONT_SANS,
                fontSize: 24,
                fontWeight: isActive ? 700 : 400,
                color: isActive ? '#FFFBF2' : isPassed ? PALETTE.goldBright : 'rgba(255,250,242,0.52)',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
              }}
            >
              {sc.navLabel}
            </div>
          );
        })}
      </div>
    </div>
  );
};

/** 无框拉丝黄铜菱形双细线眉标 */
export const EditorialEyebrow: React.FC<{
  frame: number;
  at: number;
  text: string;
  accent?: string;
  ruleWidth?: number;
  fontSize?: number;
  darkInk?: boolean;
  style?: React.CSSProperties;
}> = ({frame, at, text, accent = PALETTE.goldBright, ruleWidth = 72, fontSize = 26, darkInk = false, style}) => {
  if (frame < at) return null;
  const p = easeOutQuart(clamp01((frame - at) / 11));
  const settled = p >= 0.999;
  const w = Math.round(ruleWidth * p);

  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 16,
        whiteSpace: 'nowrap',
        opacity: p,
        transform: settled ? undefined : `translate3d(0, ${((1 - p) * 12).toFixed(1)}px, 0)`,
        ...style,
      }}
    >
      <div style={{width: w, height: 1.5, background: `linear-gradient(90deg, transparent, ${accent})`}} />
      <div
        style={{
          width: 7,
          height: 7,
          background: accent,
          transform: 'rotate(45deg)',
          boxShadow: darkInk ? 'none' : `0 0 10px ${accent}88`,
          flexShrink: 0,
        }}
      />
      <span
        style={{
          fontFamily: FONT_BLACK,
          fontWeight: 900,
          fontSize,
          color: darkInk ? PALETTE.goldDeep : accent,
          letterSpacing: '0.14em',
          textShadow: darkInk ? 'none' : '0 3px 14px rgba(0, 0, 0, 0.85)',
        }}
      >
        {text}
      </span>
      <div
        style={{
          width: 7,
          height: 7,
          background: accent,
          transform: 'rotate(45deg)',
          boxShadow: darkInk ? 'none' : `0 0 10px ${accent}88`,
          flexShrink: 0,
        }}
      />
      <div style={{width: w, height: 1.5, background: `linear-gradient(90deg, ${accent}, transparent)`}} />
    </div>
  );
};

/** 遮罩基线拉幕升起电影大字（clipPath 零 worker 抖动） */
export const CurtainTitle: React.FC<{
  frame: number;
  at: number;
  duration?: number;
  style?: React.CSSProperties;
  children: React.ReactNode;
}> = ({frame, at, duration = 13, style, children}) => {
  if (frame < at) return null;
  const p = easeOutQuart(clamp01((frame - at) / duration));
  const settled = p >= 0.999;

  return (
    <div style={{clipPath: settled ? undefined : 'inset(-20px -36px 0px -36px)'}}>
      <div
        style={{
          ...style,
          opacity: easeOutCubic(clamp01((frame - at) / 6)),
          transform: settled ? undefined : `translate3d(0, ${((1 - p) * 44).toFixed(1)}px, 0)`,
        }}
      >
        {children}
      </div>
    </div>
  );
};

/** 4px 建筑切角竖棱铭牌（零 shorthand/longhand 混用，支持 strikeAt 朱砂划除） */
export const ArchPlate: React.FC<{
  frame: number;
  at: number;
  text: string;
  surface?: MaterialSurface;
  accent?: string;
  fontSize?: number;
  strikeAt?: number;
  reserveSpace?: boolean;
  style?: React.CSSProperties;
}> = ({frame, at, text, surface = 'obsidian', accent = PALETTE.goldBright, fontSize = 30, strikeAt, reserveSpace = true, style}) => {
  const visible = frame >= at;
  if (!visible && !reserveSpace) return null;
  const p = visible ? easeOutQuart(clamp01((frame - at) / 11)) : 0;
  const settled = p >= 0.999;
  const mat = MATERIAL_STYLES[surface];
  const strikePct = visible && strikeAt !== undefined ? easeOutQuart(clamp01((frame - strikeAt) / 12)) * 100 : 0;

  return (
    <div
      style={{
        position: 'relative',
        display: 'inline-flex',
        alignItems: 'center',
        padding: '11px 30px 11px 24px',
        borderRadius: 4,
        background: mat.bg,
        borderTopWidth: 1,
        borderRightWidth: 1,
        borderBottomWidth: 1,
        borderLeftWidth: 4,
        borderTopStyle: 'solid',
        borderRightStyle: 'solid',
        borderBottomStyle: 'solid',
        borderLeftStyle: 'solid',
        borderTopColor: mat.borderColor,
        borderRightColor: mat.borderColor,
        borderBottomColor: mat.borderColor,
        borderLeftColor: accent,
        boxShadow: mat.shadow,
        whiteSpace: 'nowrap',
        opacity: p,
        visibility: visible ? 'visible' : 'hidden',
        transform: settled || !visible ? undefined : `translate3d(0, ${((1 - p) * 16).toFixed(1)}px, 0) scale(${(0.96 + p * 0.04).toFixed(4)})`,
        ...style,
      }}
    >
      <div style={{position: 'relative', display: 'inline-flex', alignItems: 'center'}}>
        <span
          style={{
            fontFamily: FONT_BLACK,
            fontWeight: 900,
            fontSize: Math.max(28, fontSize),
            color: mat.textMain,
            letterSpacing: '0.04em',
            lineHeight: 1.15,
          }}
        >
          {text}
        </span>
        {strikePct > 0.5 && (
          <div
            style={{
              position: 'absolute',
              left: -8,
              top: '50%',
              height: 4,
              width: `calc(${strikePct.toFixed(1)}% + 16px)`,
              background: PALETTE.vermilionStrong,
              borderRadius: 2,
              boxShadow: '0 0 12px rgba(229, 72, 58, 0.72)',
            }}
          />
        )}
      </div>
    </div>
  );
};

/** 光学靶点引线标注（支持可选局部高亮取景框，字号 ≥ 30px） */
export const ImageCallouts: React.FC<{marks?: ImageCallout[]; endFrame: number}> = ({marks, endFrame}) => {
  const frame = useCurrentFrame();
  if (!marks?.length) return null;
  return (
    <svg width={1920} height={1080} style={{position: 'absolute', inset: 0, zIndex: 42, pointerEvents: 'none'}}>
      {marks.map(({at, outAt, x, y, labelX, labelY, label, box, tone}, i) => {
        const t = frame - at;
        const opacity = clamp01((t + 1) / 4) * clamp01(((outAt ?? endFrame) - frame) / 6);
        if (!opacity) return null;
        const draw = easeInOutCubic(clamp01(t / 10));
        const reveal = clamp01((t - 5) / 6);
        const w = Math.max(180, label.length * 32 + 56);
        const accent = resolveToneColor(tone ?? 'gold');
        const midX = x + (labelX - x) * 0.52;
        return (
          <g key={i} opacity={opacity} style={{filter: 'drop-shadow(0 6px 14px rgba(0,0,0,0.56))'}}>
            {box && (
              <g opacity={draw}>
                <rect
                  x={box.x}
                  y={box.y}
                  width={box.w}
                  height={box.h}
                  rx={8}
                  fill={`${accent}14`}
                  stroke={accent}
                  strokeWidth={2.5}
                  strokeDasharray="10 6"
                />
                <path
                  d={`M ${box.x} ${box.y + 22} L ${box.x} ${box.y} L ${box.x + 22} ${box.y} M ${box.x + box.w - 22} ${box.y} L ${box.x + box.w} ${box.y} L ${box.x + box.w} ${box.y + 22} M ${box.x} ${box.y + box.h - 22} L ${box.x} ${box.y + box.h} L ${box.x + 22} ${box.y + box.h} M ${box.x + box.w - 22} ${box.y + box.h} L ${box.x + box.w} ${box.y + box.h} L ${box.x + box.w} ${box.y + box.h - 22}`}
                  fill="none"
                  stroke={accent}
                  strokeWidth={4}
                />
              </g>
            )}
            <path
              d={`M ${x} ${y} L ${midX} ${labelY} H ${labelX}`}
              pathLength="1"
              stroke={accent}
              strokeWidth={3.5}
              strokeDasharray="1"
              strokeDashoffset={1 - draw}
              fill="none"
            />
            <circle cx={x} cy={y} r={14 + 8 * draw} stroke={accent} strokeWidth={2.5} fill="#181612" fillOpacity={0.35} />
            <circle cx={x} cy={y} r={6} fill={accent} />
            <g opacity={reveal} transform={`translate(${labelX} ${labelY + 8 * (1 - reveal)})`}>
              <rect x={-w / 2} y={-32} width={w} height={64} rx={6} fill="#181614" stroke={accent} strokeWidth={2} />
              <rect x={-w / 2} y={-32} width={6} height={64} rx={2} fill={accent} />
              <text y={11} textAnchor="middle" fill="#FFFBF2" fontFamily={FONT_SANS} fontSize={30} fontWeight={700}>
                {label}
              </text>
            </g>
          </g>
        );
      })}
    </svg>
  );
};
