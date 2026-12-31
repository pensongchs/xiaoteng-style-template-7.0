import React from 'react';
import {spring, useCurrentFrame, useVideoConfig} from 'remotion';
import type {
  BrandProfile,
  BrassBalanceScaleScene,
  DualCitySparkHudScene,
  EconomistLadder3DScene,
  FramelessFloorLaserScene,
  IvoryMagazineOutroScene,
  ThreeMaterialPillarsScene,
} from '../types/episode';
import {BrassBalanceScaleWidget, EconomistLadderChart3D} from '../components/DataVisuals';
import {
  EditorialEyebrow,
  EditorialHeadline,
  EditorialPill,
  FONT_BLACK,
  FONT_SANS,
  FONT_SERIF,
  FullBleedVisual,
  MATERIAL_STYLES,
  MaterialCard,
  PALETTE,
  SceneTransitionRig,
  clamp01,
  easeInOutCubic,
  easeOutCubic,
  easeOutQuart,
  lerp,
  resolveToneColor,
} from '../components/DesignSystem';

/** 15. 全幅无遮挡双城/双轨分屏 + 底角紧致宝石感曲线 HUD（仅 248px 高，让 70%+ 实景充分呼吸） */
export const RenderDualCitySparkHud: React.FC<{scene: DualCitySparkHudScene}> = ({scene}) => {
  const frame = useCurrentFrame();
  const {startFrame, endFrame, props} = scene;
  const leftP = easeOutQuart(clamp01((frame - props.leftHud.at) / 28));
  const rightP = easeOutQuart(clamp01((frame - props.rightHud.at) / 28));
  const upPath = 'M 16 122 C 160 116, 260 90, 390 68 C 495 50, 575 34, 638 22';
  const downPath = 'M 16 26 C 170 36, 275 68, 405 94 C 505 112, 575 124, 638 132';

  const leftLine = props.leftHud.direction === 'up' ? upPath : downPath;
  const rightLine = props.rightHud.direction === 'up' ? upPath : downPath;

  return (
    <SceneTransitionRig startFrame={startFrame} endFrame={endFrame} inTransition={scene.inTransition} outTransition={scene.outTransition} impacts={scene.impacts}>
      <div style={{position: 'absolute', inset: 0, display: 'grid', gridTemplateColumns: '1fr 1fr', overflow: 'hidden'}}>
        <div style={{position: 'relative', overflow: 'hidden', borderRight: '3px solid rgba(248,212,134,0.52)'}}>
          <FullBleedVisual backdrop={props.leftBackdrop} startFrame={startFrame} endFrame={endFrame} />
        </div>
        <div style={{position: 'relative', overflow: 'hidden'}}>
          <FullBleedVisual backdrop={props.rightBackdrop} startFrame={startFrame} endFrame={endFrame} />
        </div>
      </div>

      {/* Left Top Header */}
      <div style={{position: 'absolute', left: 96, top: 118, zIndex: 38}}>
        <div style={{fontFamily: FONT_SERIF, fontSize: 60, color: PALETTE.white, textShadow: '0 4px 16px rgba(0,0,0,0.72)'}}>{props.leftTitle}</div>
        <div style={{display: 'flex', gap: 14, marginTop: 14}}>
          {props.leftPills.map((p, i) => (
            <EditorialPill
              key={i}
              frame={frame}
              at={p.at}
              outAt={endFrame - 10}
              surface={p.surface}
              icon={p.icon}
              label={p.label}
              accent={p.surface === 'jade' ? PALETTE.jadeBright : PALETTE.goldBright}
              fontSize={27}
            />
          ))}
        </div>
      </div>

      {/* Right Top Header */}
      {frame >= props.rightAt && (
        <div style={{position: 'absolute', right: 96, top: 118, textAlign: 'right', zIndex: 38}}>
          <div style={{fontFamily: FONT_SERIF, fontSize: 56, color: PALETTE.vermilionSoft, textShadow: '0 4px 16px rgba(0,0,0,0.72)'}}>{props.rightTitle}</div>
          <div style={{display: 'flex', justifyContent: 'flex-end', gap: 14, marginTop: 14}}>
            {props.rightPills.map((p, i) => (
              <EditorialPill
                key={i}
                frame={frame}
                at={p.at}
                outAt={endFrame - 10}
                surface={p.surface}
                icon={p.icon}
                label={p.label}
                accent={PALETTE.vermilionBright}
                fontSize={27}
              />
            ))}
          </div>
        </div>
      )}

      {/* Center Warm Ivory Divider Badge */}
      {frame >= props.centerBadge.at && (
        <div style={{position: 'absolute', left: '50%', top: '52%', transform: 'translate(-50%, -50%)', zIndex: 42}}>
          <MaterialCard frame={frame} at={props.centerBadge.at} outAt={endFrame - 10} surface="ivory" style={{padding: '16px 38px', borderRadius: 999, border: '2.5px solid #D9B05B'}}>
            <span style={{fontFamily: FONT_BLACK, fontSize: 34, color: PALETTE.ink}}>{props.centerBadge.label}</span>
          </MaterialCard>
        </div>
      )}

      {/* Compact Bottom-Left Jade Spark HUD */}
      <MaterialCard
        frame={frame}
        at={props.leftHud.at}
        outAt={endFrame - 10}
        surface="jade"
        style={{position: 'absolute', left: 96, bottom: 122, width: 720, height: 248, padding: '22px 28px', zIndex: 36}}
      >
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
          <span style={{fontFamily: FONT_BLACK, fontSize: 30, color: PALETTE.white}}>{props.leftHud.title}</span>
          <span style={{fontFamily: FONT_BLACK, fontSize: 26, color: PALETTE.jadeBright}}>{props.leftHud.trendLabel}</span>
        </div>
        <svg width={664} height={154} viewBox="0 0 664 154" style={{marginTop: 8}}>
          <defs>
            <linearGradient id="xt65-sparkL" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#34D399" stopOpacity={0.38} />
              <stop offset="100%" stopColor="#34D399" stopOpacity={0.02} />
            </linearGradient>
          </defs>
          <path d={`${leftLine} L 638 144 L 16 144 Z`} fill="url(#xt65-sparkL)" opacity={leftP} />
          <path d={leftLine} fill="none" stroke="#5EEAD4" strokeWidth={6} strokeLinecap="round" strokeDasharray={720} strokeDashoffset={720 * (1 - leftP)} />
          {leftP > 0.7 && <circle cx={638} cy={props.leftHud.direction === 'up' ? 22 : 132} r={9} fill="#5EEAD4" stroke="#FFF" strokeWidth={3} />}
        </svg>
      </MaterialCard>

      {/* Compact Bottom-Right Vermilion Spark HUD */}
      {frame >= props.rightHud.at && (
        <MaterialCard
          frame={frame}
          at={props.rightHud.at}
          outAt={endFrame - 10}
          surface="vermilion"
          style={{position: 'absolute', right: 96, bottom: 122, width: 720, height: 248, padding: '22px 28px', zIndex: 36}}
        >
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
            <span style={{fontFamily: FONT_BLACK, fontSize: 30, color: PALETTE.white}}>{props.rightHud.title}</span>
            <span style={{fontFamily: FONT_BLACK, fontSize: 26, color: PALETTE.vermilionBright}}>{props.rightHud.trendLabel}</span>
          </div>
          <svg width={664} height={154} viewBox="0 0 664 154" style={{marginTop: 8}}>
            <defs>
              <linearGradient id="xt65-sparkR" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#F26457" stopOpacity={0.34} />
                <stop offset="100%" stopColor="#F26457" stopOpacity={0.02} />
              </linearGradient>
            </defs>
            <path d={`${rightLine} L 638 146 L 16 146 Z`} fill="url(#xt65-sparkR)" opacity={rightP} />
            <path d={rightLine} fill="none" stroke="#F26457" strokeWidth={6} strokeLinecap="round" strokeDasharray={720} strokeDashoffset={720 * (1 - rightP)} />
            {rightP > 0.7 && <circle cx={638} cy={props.rightHud.direction === 'up' ? 22 : 132} r={9} fill="#F26457" stroke="#FFF" strokeWidth={3} />}
          </svg>
        </MaterialCard>
      )}
    </SceneTransitionRig>
  );
};

/** 16. 实景直叠无框金色着陆轨迹 + 全宽翡翠激光底线横梁（矢量盾牌，无模糊 Emoji） */
export const RenderFramelessFloorLaser: React.FC<{scene: FramelessFloorLaserScene}> = ({scene}) => {
  const frame = useCurrentFrame();
  const {startFrame, endFrame, props} = scene;
  const shieldP = easeOutQuart(clamp01((frame - startFrame) / 14));
  const curveP = easeOutQuart(clamp01((frame - props.curveAt) / 34));
  const ceilP = easeOutQuart(clamp01((frame - props.ceilingAt) / 16));

  return (
    <SceneTransitionRig startFrame={startFrame} endFrame={endFrame} inTransition={scene.inTransition} outTransition={scene.outTransition} impacts={scene.impacts}>
      <FullBleedVisual backdrop={scene.backdrop} startFrame={startFrame} endFrame={endFrame} />
      <EditorialHeadline
        frame={frame}
        at={startFrame + 2}
        outAt={endFrame - 10}
        kicker={props.kicker}
        title={props.title}
        accentWord={props.accentWord}
        accentColor={PALETTE.jadeBright}
        x={110}
        y={108}
      />

      {frame >= props.ceilingAt && (
        <div style={{position: 'absolute', right: 110, top: 288, zIndex: 38}}>
          <EditorialPill
            frame={frame}
            at={props.ceilingAt}
            outAt={endFrame - 10}
            surface="vermilion"
            icon="✕"
            label={props.ceilingPill}
            accent={PALETTE.goldBright}
            fontSize={32}
          />
        </div>
      )}

      <svg
        width={1920}
        height={440}
        viewBox="0 0 1920 440"
        style={{position: 'absolute', left: 0, top: 500, opacity: shieldP * (1 - clamp01((frame - (endFrame - 10)) / 10)), zIndex: 36, pointerEvents: 'none'}}
      >
        {ceilP > 0 && (
          <line x1={110} y1={22} x2={1810} y2={22} stroke="rgba(242,100,87,0.72)" strokeWidth={3.5} strokeDasharray="16 12" opacity={ceilP} />
        )}
        <path
          d="M 120 110 C 420 124, 650 264, 980 282 C 1260 294, 1520 282, 1780 280"
          fill="none"
          stroke={PALETTE.goldBright}
          strokeWidth={9}
          strokeLinecap="round"
          strokeDasharray={1800}
          strokeDashoffset={1800 * (1 - curveP)}
        />
        {curveP > 0.65 && (
          <g opacity={clamp01((curveP - 0.65) / 0.35)}>
            <circle cx={1780} cy={280} r={14} fill={PALETTE.goldBright} stroke="#FFF" strokeWidth={4} />
            <rect x={1440} y={198} width={316} height={58} rx={14} fill="rgba(24,20,16,0.86)" stroke={PALETTE.goldBright} strokeWidth={2} />
            <text x={1598} y={238} textAnchor="middle" fill={PALETTE.goldBright} fontFamily={FONT_BLACK} fontSize={30}>
              {props.landingPill}
            </text>
          </g>
        )}

        <rect x={110} y={306} width={1700} height={14} rx={7} fill="#34D399" />
        <rect x={110} y={320} width={1700} height={86} rx={16} fill="rgba(14,44,36,0.90)" stroke="#34D399" strokeWidth={2} />
        <g transform="translate(534, 344)">
          <path
            d="M 18 2 L 34 8 L 34 20 C 34 29 27 36 18 39 C 9 36 2 29 2 20 L 2 8 Z"
            fill="rgba(52,211,153,0.22)"
            stroke="#34D399"
            strokeWidth={2.8}
            strokeLinejoin="round"
          />
          <path d="M 11 20 L 16 25 L 26 14" fill="none" stroke={PALETTE.goldBright} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <text x={984} y={376} textAnchor="middle" fill="#BFF2DF" fontFamily={FONT_BLACK} fontSize={36}>
          {props.floorLabel}
        </text>
      </svg>
    </SceneTransitionRig>
  );
};

/** 17. 《经济学人》风暖象牙纸卡 3D 阶梯柱状图 */
export const RenderEconomistLadder3D: React.FC<{scene: EconomistLadder3DScene}> = ({scene}) => {
  const frame = useCurrentFrame();
  const {startFrame, endFrame, props} = scene;
  return (
    <SceneTransitionRig startFrame={startFrame} endFrame={endFrame} inTransition={scene.inTransition} outTransition={scene.outTransition} impacts={scene.impacts}>
      <FullBleedVisual backdrop={scene.backdrop} startFrame={startFrame} endFrame={endFrame} />
      <EditorialHeadline
        frame={frame}
        at={startFrame + 2}
        outAt={endFrame - 10}
        title={props.title}
        accentWord={props.accentWord}
        accentColor={resolveToneColor(props.accentTone ?? 'vermilion')}
        x={110}
        y={104}
        fontSize={62}
      />
      <EconomistLadderChart3D frame={frame} startAt={startFrame + 4} outAt={endFrame - 10} config={props} />
    </SceneTransitionRig>
  );
};

/** 18. 无框拉丝黄铜物理倾斜平衡天平 */
export const RenderBrassBalanceScale: React.FC<{scene: BrassBalanceScaleScene}> = ({scene}) => {
  const frame = useCurrentFrame();
  const {startFrame, endFrame, props} = scene;
  return (
    <SceneTransitionRig startFrame={startFrame} endFrame={endFrame} inTransition={scene.inTransition} outTransition={scene.outTransition} impacts={scene.impacts}>
      <FullBleedVisual backdrop={scene.backdrop} startFrame={startFrame} endFrame={endFrame} />
      <EditorialHeadline
        frame={frame}
        at={startFrame + 2}
        outAt={endFrame - 10}
        kicker={props.kicker}
        title={props.title}
        accentWord={props.accentWord}
        accentColor={PALETTE.goldBright}
        x={110}
        y={104}
      />

      {props.topPills && props.topPills.length > 0 && (
        <div style={{position: 'absolute', left: 110, top: 264, display: 'flex', gap: 14, zIndex: 36}}>
          {props.topPills.map((p, i) => (
            <EditorialPill
              key={i}
              frame={frame}
              at={p.at}
              outAt={endFrame - 10}
              surface={p.surface}
              label={p.label}
              accent={p.surface === 'vermilion' ? PALETTE.vermilionBright : PALETTE.goldBright}
              fontSize={28}
            />
          ))}
        </div>
      )}

      {props.warningPill && frame >= props.warningPill.at && (
        <div
          style={{
            position: 'absolute',
            left: 180,
            top: 366,
            padding: '15px 30px',
            borderRadius: 14,
            background: 'rgba(130, 26, 20, 0.90)',
            border: '2px solid #F26457',
            fontFamily: FONT_BLACK,
            fontSize: 32,
            color: '#FFE8E5',
            zIndex: 42,
            opacity: easeOutQuart(clamp01((frame - props.warningPill.at) / 14)),
          }}
        >
          ✕ {props.warningPill.label}
        </div>
      )}

      <BrassBalanceScaleWidget frame={frame} startAt={startFrame + 6} outAt={endFrame - 10} config={props} />
    </SceneTransitionRig>
  );
};

/** 19. 三材质（象牙 + 古铜 + 翡翠）承重柱托起暖象牙横梁 */
export const RenderThreeMaterialPillars: React.FC<{scene: ThreeMaterialPillarsScene}> = ({scene}) => {
  const frame = useCurrentFrame();
  const {startFrame, endFrame, props} = scene;
  const defaultSurfaces: Array<'ivory' | 'bronze' | 'jade'> = ['ivory', 'bronze', 'jade'];

  return (
    <SceneTransitionRig startFrame={startFrame} endFrame={endFrame} inTransition={scene.inTransition} outTransition={scene.outTransition} impacts={scene.impacts}>
      <FullBleedVisual backdrop={scene.backdrop} startFrame={startFrame} endFrame={endFrame} />
      <EditorialHeadline
        frame={frame}
        at={startFrame + 2}
        outAt={endFrame - 10}
        kicker={props.kicker}
        title={props.title}
        accentWord={props.accentWord}
        accentColor={PALETTE.goldBright}
        x={110}
        y={104}
      />

      {props.topRightPills && props.topRightPills.length > 0 && (
        <div style={{position: 'absolute', right: 110, top: 142, display: 'flex', gap: 16, zIndex: 36}}>
          {props.topRightPills.map((p, i) => (
            <EditorialPill
              key={i}
              frame={frame}
              at={p.at}
              outAt={endFrame - 10}
              surface={p.surface}
              icon={p.icon ?? '★'}
              label={p.label}
              accent={p.surface === 'jade' ? PALETTE.jadeBright : PALETTE.goldBright}
              fontSize={29}
            />
          ))}
        </div>
      )}

      {/* Top Warm Champagne Ivory Beam */}
      <MaterialCard
        frame={frame}
        at={props.beamAt}
        outAt={endFrame - 10}
        surface="ivory"
        style={{
          position: 'absolute',
          left: 110,
          top: 438,
          width: 1700,
          height: 118,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          border: '2.5px solid #D9B05B',
          zIndex: 37,
        }}
      >
        <span style={{fontFamily: FONT_SERIF, fontSize: 56, color: PALETTE.ink, letterSpacing: '0.06em'}}>{props.beamTitle}</span>
      </MaterialCard>

      {/* 3 Contrasting Material Load-Bearing Pillars */}
      <div style={{position: 'absolute', left: 110, top: 594, width: 1700, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 32, zIndex: 36}}>
        {props.pillars.map((p, idx) => {
          const surface = p.surface ?? defaultSurfaces[idx];
          const mat = MATERIAL_STYLES[surface];
          const numColor = surface === 'jade' ? PALETTE.jadeBright : PALETTE.gold;
          return (
            <MaterialCard key={p.num} frame={frame} at={p.at} outAt={endFrame - 10} surface={surface} style={{height: 304, padding: '40px 28px', textAlign: 'center'}}>
              <div style={{fontFamily: FONT_BLACK, fontSize: 32, color: numColor}}>{p.num}</div>
              <div style={{fontFamily: FONT_BLACK, fontSize: 48, color: mat.textMain, marginTop: 18}}>{p.title}</div>
              <div style={{fontFamily: FONT_SANS, fontWeight: 700, fontSize: 25, color: mat.isLight ? PALETTE.teal : mat.textSub, marginTop: 14}}>{p.sub}</div>
            </MaterialCard>
          );
        })}
      </div>
    </SceneTransitionRig>
  );
};

/** 20. 7.0 全新无人物激昂升华杂志片尾（顶部大标题 + 左栏古铜核心结论宣言 + 右栏暖象牙预告与点赞/关注双按钮光标点击星爆） */
export const RenderIvoryMagazineOutro: React.FC<{scene: IvoryMagazineOutroScene; brand: BrandProfile}> = ({scene, brand}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const {startFrame, endFrame, props} = scene;

  const summary = props.summaryCard ?? props.fallbackRightCard;
  const summaryPoints = summary?.points?.filter(Boolean) ?? [];
  const closingText = props.closingNote ?? brand.tagline ?? '看清真实信号 · 做出理性判断';
  const optionalBrandName = brand.name?.trim();

  // Normalize Like & Follow buttons (supports legacy single ctaButton gracefully)
  const likeBtn = props.likeButton ?? {
    at: startFrame + 16,
    clickAt: props.ctaButton?.clickAt ?? startFrame + 56,
    beforeLabel: '点赞收藏',
    afterLabel: '已点赞 感谢支持',
  };
  const followBtn = props.followButton ?? {
    at: startFrame + 22,
    clickAt: props.ctaButton ? props.ctaButton.clickAt + 28 : startFrame + 86,
    beforeLabel: props.ctaButton?.beforeLabel ?? '+ 关注不迷路',
    afterLabel: props.ctaButton?.afterLabel ?? '✓ 已关注',
  };

  const likeClicked = frame >= likeBtn.clickAt;
  const followClicked = frame >= followBtn.clickAt;
  const likeBump = likeClicked ? spring({frame: frame - likeBtn.clickAt, fps, config: {damping: 10, stiffness: 250, mass: 0.6}}) : 0;
  const followBump = followClicked ? spring({frame: frame - followBtn.clickAt, fps, config: {damping: 10, stiffness: 250, mass: 0.6}}) : 0;

  // Starburst 8-ray ripple helper on click
  const renderStarburst = (at: number, cx: number, cy: number, color: string) => {
    const dt = frame - at;
    if (dt < 0 || dt > 24) return null;
    const p = easeOutCubic(dt / 24);
    return (
      <svg
        width={180}
        height={180}
        viewBox="-90 -90 180 180"
        style={{position: 'absolute', left: cx - 90, top: cy - 90, pointerEvents: 'none', zIndex: 50, opacity: 1 - p}}
      >
        <circle cx={0} cy={0} r={lerp(18, 72, p)} fill="none" stroke={color} strokeWidth={3.5 * (1 - p)} />
        {Array.from({length: 8}).map((_, i) => {
          const a = (i * 45 * Math.PI) / 180;
          const r1 = lerp(24, 52, p);
          const r2 = lerp(34, 84, p);
          return (
            <line
              key={i}
              x1={Math.cos(a) * r1}
              y1={Math.sin(a) * r1}
              x2={Math.cos(a) * r2}
              y2={Math.sin(a) * r2}
              stroke={i % 2 === 0 ? '#E5B454' : color}
              strokeWidth={4}
              strokeLinecap="round"
            />
          );
        })}
      </svg>
    );
  };

  // Cursor path: sweeps into Like button center (1316, 672) -> clicks -> glides to Follow button center (1630, 672) -> clicks
  const likeBtnCx = 1316;
  const followBtnCx = 1630;
  const btnCy = 672;
  const cursorEnterStart = likeBtn.clickAt - 22;
  const cursorMoveToFollowStart = likeBtn.clickAt + 8;
  const cursorFadeOutStart = followBtn.clickAt + 14;

  let cursorX = likeBtnCx + 110;
  let cursorY = btnCy + 110;
  let cursorOp = 0;

  if (frame >= cursorEnterStart && frame < cursorFadeOutStart + 14) {
    if (frame < likeBtn.clickAt) {
      const p = easeInOutCubic(clamp01((frame - cursorEnterStart) / 22));
      cursorX = lerp(likeBtnCx + 140, likeBtnCx, p);
      cursorY = lerp(btnCy + 125, btnCy, p);
      cursorOp = clamp01((frame - cursorEnterStart) / 6);
    } else if (frame < cursorMoveToFollowStart) {
      cursorX = likeBtnCx;
      cursorY = btnCy;
      cursorOp = 1;
    } else if (frame < followBtn.clickAt) {
      const p = easeInOutCubic(clamp01((frame - cursorMoveToFollowStart) / Math.max(1, followBtn.clickAt - cursorMoveToFollowStart)));
      cursorX = lerp(likeBtnCx, followBtnCx, p);
      cursorY = btnCy - Math.sin(p * Math.PI) * 26;
      cursorOp = 1;
    } else {
      cursorX = followBtnCx;
      cursorY = btnCy;
      cursorOp = 1 - clamp01((frame - cursorFadeOutStart) / 14);
    }
  }

  return (
    <SceneTransitionRig
      startFrame={startFrame}
      endFrame={endFrame}
      inTransition={scene.inTransition}
      outTransition={scene.outTransition}
      impacts={scene.impacts}
    >
      <FullBleedVisual
        backdrop={scene.backdrop ?? {src: 'ambient:lightIvory', kind: 'mg', scrim: 'lightOutro'}}
        startFrame={startFrame}
        endFrame={endFrame}
      />

      {/* Top Full-Width Editorial Header Band (NO character/avatar anywhere!) */}
      <div
        style={{
          position: 'absolute',
          left: 110,
          right: 110,
          top: 96,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          zIndex: 38,
        }}
      >
        <EditorialEyebrow
          frame={frame}
          at={startFrame + 2}
          text={props.kicker}
          accent={PALETTE.vermilion}
          darkInk
          ruleWidth={90}
          fontSize={26}
          style={{marginBottom: 14}}
        />
        <div
          style={{
            fontFamily: FONT_SERIF,
            fontSize: 68,
            color: PALETTE.ink,
            letterSpacing: '0.04em',
            lineHeight: 1.12,
            textAlign: 'center',
            opacity: easeOutQuart(clamp01((frame - startFrame - 3) / 12)),
          }}
        >
          {props.accentWord && props.title.includes(props.accentWord) ? (
            <>
              {props.title.split(props.accentWord)[0]}
              <span style={{color: PALETTE.vermilion}}>{props.accentWord}</span>
              {props.title.split(props.accentWord).slice(1).join(props.accentWord)}
            </>
          ) : (
            props.title
          )}
        </div>
        <div
          style={{
            marginTop: 18,
            width: Math.round(easeOutQuart(clamp01((frame - startFrame - 5) / 18)) * 1120),
            height: 2,
            background: 'linear-gradient(90deg, transparent, #B68F47 25%, #C73B2E 50%, #B68F47 75%, transparent)',
          }}
        />
      </div>

      {/* Left Column: Smoked-Bronze Core Manifesto Card (y: 256 -> 756, w: 960) */}
      <MaterialCard
        frame={frame}
        at={startFrame + 5}
        surface="bronze"
        style={{
          position: 'absolute',
          left: 110,
          top: 256,
          width: 960,
          height: 500,
          padding: '44px 50px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          zIndex: 36,
        }}
      >
        {/* Subtle Architectural Compass Watermark */}
        <svg
          width={320}
          height={320}
          viewBox="0 0 320 320"
          style={{position: 'absolute', right: -72, top: -64, opacity: 0.14, pointerEvents: 'none'}}
        >
          <circle cx={160} cy={160} r={136} fill="none" stroke="#F6DFAA" strokeWidth={1.5} strokeDasharray="8 7" />
          <circle cx={160} cy={160} r={96} fill="none" stroke="#F6DFAA" strokeWidth={1.2} />
          <path d="M 160 12 L 160 308 M 12 160 L 308 160" stroke="#F6DFAA" strokeWidth={1} opacity={0.65} />
        </svg>

        <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
          <span style={{width: 10, height: 10, borderRadius: 2, transform: 'rotate(45deg)', background: PALETTE.goldBright}} />
          <span style={{fontFamily: FONT_BLACK, fontSize: 28, color: PALETTE.goldBright, letterSpacing: '0.14em'}}>
            {summary?.eyebrow ?? 'CORE TAKEAWAY'}
          </span>
        </div>

        <div style={{display: 'flex', alignItems: 'stretch', gap: 24}}>
          <div
            style={{
              width: 5,
              borderRadius: 3,
              background: 'linear-gradient(180deg, #F6DFAA 0%, #C73B2E 100%)',
              flexShrink: 0,
            }}
          />
          <div>
            <div
              style={{
                fontFamily: FONT_SERIF,
                fontSize: 54,
                color: PALETTE.white,
                lineHeight: 1.28,
                whiteSpace: 'pre-line',
              }}
            >
              {summary?.quote ?? '看清真实逻辑\n做出清醒决策'}
            </div>
            <div style={{fontFamily: FONT_SANS, fontWeight: 700, fontSize: 28, color: '#E8D3A8', marginTop: 14}}>
              {summary?.sub ?? '拒绝信息茧房 用画面和数据说话'}
            </div>
          </div>
        </div>

        <div style={{display: 'flex', gap: 16, flexWrap: 'wrap'}}>
          {(summaryPoints.length > 0 ? summaryPoints.slice(0, 3) : ['逻辑拆解', '真实配图', '冷静判断']).map((pt, idx) => (
            <div
              key={idx}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 10,
                padding: '10px 22px',
                borderRadius: 6,
                background: 'rgba(246,223,170,0.12)',
                borderTopWidth: 1,
                borderRightWidth: 1,
                borderBottomWidth: 1,
                borderLeftWidth: 3.5,
                borderTopStyle: 'solid',
                borderRightStyle: 'solid',
                borderBottomStyle: 'solid',
                borderLeftStyle: 'solid',
                borderTopColor: 'rgba(246,223,170,0.32)',
                borderRightColor: 'rgba(246,223,170,0.32)',
                borderBottomColor: 'rgba(246,223,170,0.32)',
                borderLeftColor: PALETTE.goldBright,
                fontFamily: FONT_SANS,
                fontWeight: 700,
                fontSize: 28,
                color: PALETTE.white,
              }}
            >
              {pt}
            </div>
          ))}
        </div>
      </MaterialCard>

      {/* Right Column: Warm Ivory Next Episode & Dual Like/Follow Action Panel (y: 256 -> 756, w: 700) */}
      <MaterialCard
        frame={frame}
        at={props.previewCard.at}
        surface="ivory"
        style={{
          position: 'absolute',
          right: 110,
          top: 256,
          width: 700,
          height: 500,
          padding: '40px 42px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          zIndex: 36,
        }}
      >
        {/* Top preview header */}
        <div>
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16}}>
            <span style={{fontFamily: FONT_BLACK, fontSize: 34, color: PALETTE.ink}}>{props.previewCard.title}</span>
            <span
              style={{
                padding: '6px 18px',
                borderRadius: 6,
                background: 'rgba(199,59,46,0.12)',
                borderTopWidth: 1,
                borderRightWidth: 1,
                borderBottomWidth: 1,
                borderLeftWidth: 1,
                borderTopStyle: 'solid',
                borderRightStyle: 'solid',
                borderBottomStyle: 'solid',
                borderLeftStyle: 'solid',
                borderTopColor: 'rgba(199,59,46,0.40)',
                borderRightColor: 'rgba(199,59,46,0.40)',
                borderBottomColor: 'rgba(199,59,46,0.40)',
                borderLeftColor: 'rgba(199,59,46,0.40)',
                fontFamily: FONT_BLACK,
                fontSize: 28,
                color: PALETTE.vermilion,
                whiteSpace: 'nowrap',
              }}
            >
              {props.previewCard.badge}
            </span>
          </div>

          <div
            style={{
              width: '100%',
              height: 1.5,
              background: 'linear-gradient(90deg, rgba(170,138,84,0.46), rgba(170,138,84,0.08))',
              marginTop: 18,
              marginBottom: 24,
            }}
          />

          <div style={{display: 'flex', flexDirection: 'column', gap: 14}}>
            {props.previewCard.items.slice(0, 2).map((it, idx) => (
              <div
                key={idx}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 14,
                  padding: '14px 22px',
                  borderRadius: 8,
                  background: it.surface === 'jade' ? 'rgba(26,133,101,0.12)' : 'rgba(157,114,38,0.12)',
                  borderLeftWidth: 4,
                  borderLeftStyle: 'solid',
                  borderLeftColor: it.surface === 'jade' ? PALETTE.jade : PALETTE.goldDeep,
                }}
              >
                <span style={{fontFamily: FONT_BLACK, fontSize: 28, color: it.surface === 'jade' ? PALETTE.jade : PALETTE.goldDeep}}>✓</span>
                <span style={{fontFamily: FONT_SANS, fontWeight: 700, fontSize: 28, color: PALETTE.ink}}>{it.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Dual Interactive Buttons: LIKE + FOLLOW */}
        <div style={{display: 'flex', gap: 18, alignItems: 'center', justifyContent: 'space-between'}}>
          {/* Prominent Like Button */}
          <div
            style={{
              flex: 1,
              height: 88,
              borderRadius: 12,
              background: likeClicked
                ? 'linear-gradient(135deg, #1A8565, #115E47)'
                : 'linear-gradient(135deg, #D14334, #9E2419)',
              borderTopWidth: 2,
              borderRightWidth: 2,
              borderBottomWidth: 2,
              borderLeftWidth: 2,
              borderTopStyle: 'solid',
              borderRightStyle: 'solid',
              borderBottomStyle: 'solid',
              borderLeftStyle: 'solid',
              borderTopColor: likeClicked ? '#96E8CA' : '#F6DFAA',
              borderRightColor: likeClicked ? '#96E8CA' : '#F6DFAA',
              borderBottomColor: likeClicked ? '#96E8CA' : '#F6DFAA',
              borderLeftColor: likeClicked ? '#96E8CA' : '#F6DFAA',
              boxShadow: likeClicked
                ? '0 14px 32px rgba(26,133,101,0.34)'
                : '0 14px 32px rgba(199,59,46,0.34)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 12,
              transform: likeClicked ? `scale(${lerp(0.92, 1, likeBump).toFixed(4)})` : undefined,
              opacity: clamp01((frame - likeBtn.at) / 10),
            }}
          >
            {/* Crisp Vector Thumb-Up SVG Icon */}
            <svg width={32} height={32} viewBox="0 0 24 24" fill="none">
              <path
                d="M7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3m7-2V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3H14z"
                fill={likeClicked ? '#FFFBF2' : 'none'}
                stroke="#FFFBF2"
                strokeWidth={2.2}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span style={{fontFamily: FONT_BLACK, fontSize: 30, color: '#FFFBF2', whiteSpace: 'nowrap'}}>
              {likeClicked ? likeBtn.afterLabel : likeBtn.beforeLabel}
            </span>
          </div>

          {/* Follow Button */}
          <div
            style={{
              width: 280,
              height: 88,
              borderRadius: 12,
              background: followClicked
                ? 'linear-gradient(135deg, #1A8565, #0E5842)'
                : 'linear-gradient(135deg, #2D2218, #19120D)',
              borderTopWidth: 2,
              borderRightWidth: 2,
              borderBottomWidth: 2,
              borderLeftWidth: 2,
              borderTopStyle: 'solid',
              borderRightStyle: 'solid',
              borderBottomStyle: 'solid',
              borderLeftStyle: 'solid',
              borderTopColor: followClicked ? '#96E8CA' : '#E5B454',
              borderRightColor: followClicked ? '#96E8CA' : '#E5B454',
              borderBottomColor: followClicked ? '#96E8CA' : '#E5B454',
              borderLeftColor: followClicked ? '#96E8CA' : '#E5B454',
              boxShadow: '0 14px 28px rgba(18,14,10,0.28)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transform: followClicked ? `scale(${lerp(0.92, 1, followBump).toFixed(4)})` : undefined,
              opacity: clamp01((frame - followBtn.at) / 10),
            }}
          >
            <span style={{fontFamily: FONT_BLACK, fontSize: 30, color: followClicked ? '#FFFBF2' : PALETTE.goldBright, whiteSpace: 'nowrap'}}>
              {followClicked ? followBtn.afterLabel : followBtn.beforeLabel}
            </span>
          </div>
        </div>
      </MaterialCard>

      {/* Starburst ripples centered directly over the Like & Follow buttons */}
      {renderStarburst(likeBtn.clickAt, likeBtnCx, btnCy, '#34D399')}
      {renderStarburst(followBtn.clickAt, followBtnCx, btnCy, '#96E8CA')}

      {/* Simulated high-contrast cursor hitting Like then Follow */}
      {cursorOp > 0.01 && (
        <svg
          width={46}
          height={46}
          viewBox="0 0 42 42"
          style={{
            position: 'absolute',
            left: cursorX - 6,
            top: cursorY - 4,
            zIndex: 56,
            opacity: cursorOp,
            filter: 'drop-shadow(0 6px 12px rgba(0,0,0,0.36))',
            pointerEvents: 'none',
          }}
        >
          <path d="M 6 4 L 34 20 L 20 23 L 15 36 Z" fill="#181614" stroke="#FFFDF8" strokeWidth={2.8} strokeLinejoin="round" />
        </svg>
      )}

      {/* Bottom full-width magazine colophon bar (above subtitle safe zone y=965) */}
      <div
        style={{
          position: 'absolute',
          left: 110,
          right: 110,
          top: 794,
          paddingTop: 20,
          borderTopWidth: 1.5,
          borderTopStyle: 'solid',
          borderTopColor: 'rgba(24,22,20,0.18)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          zIndex: 36,
          opacity: clamp01((frame - startFrame - 10) / 14),
        }}
      >
        <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
          <div style={{width: 12, height: 12, transform: 'rotate(45deg)', background: PALETTE.goldDeep, borderRadius: 2}} />
          {optionalBrandName && (
            <>
              <span style={{fontFamily: FONT_SERIF, fontSize: 34, color: PALETTE.ink}}>{optionalBrandName}</span>
              <div style={{width: 1.5, height: 26, background: 'rgba(24,22,20,0.24)'}} />
            </>
          )}
          <span style={{fontFamily: FONT_SANS, fontWeight: 700, fontSize: 28, color: PALETTE.inkSoft}}>
            {closingText}
          </span>
        </div>
        <span style={{fontFamily: FONT_BLACK, fontSize: 26, color: PALETTE.goldDeep, letterSpacing: '0.12em'}}>
          {summary?.footerLabel ?? 'TEMPLATE 7.0'}
        </span>
      </div>
    </SceneTransitionRig>
  );
};
