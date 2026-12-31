import React from 'react';
import {AbsoluteFill, Img, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import type {
  AccordionGalleryScene,
  CausalArcFlowScene,
  CometTimelineScene,
  DossierFolderScene,
  FanDeckShowcaseScene,
  FlipRevealCardsScene,
  HookMontageScene,
  HookSplitDuelScene,
  MediaBackdrop,
  PhotoCalloutStageScene,
  PipSlideSheetScene,
  ShredEvidenceListScene,
  SpatialGallery3DScene,
} from '../types/episode';
import {RealEstateIcon, inferRealEstateIcon} from '../components/RealEstateIcons';
import {
  ArchPlate,
  CurtainTitle,
  EditorialEyebrow,
  EditorialHeadline,
  EditorialStamp,
  FONT_BLACK,
  FONT_SANS,
  FONT_SERIF,
  FullBleedVisual,
  ImageCallouts,
  MATERIAL_STYLES,
  MOTION_PRESETS,
  MaterialCard,
  OrganicGrowCard,
  PALETTE,
  SceneTransitionRig,
  clamp01,
  easeInOutCubic,
  easeOutCubic,
  easeOutQuart,
  explicitBorder,
  lerp,
  resolveToneColor,
} from '../components/DesignSystem';

const renderCardImage = (
  img: MediaBackdrop | undefined,
  fallbackColor: string,
  style?: React.CSSProperties,
) => {
  if (!img || !img.src || img.src.startsWith('ambient:')) {
    return (
      <div
        style={{
          width: '100%',
          height: '100%',
          background: `linear-gradient(145deg, ${fallbackColor}, #141210)`,
          ...style,
        }}
      />
    );
  }
  return (
    <Img
      src={staticFile(img.src)}
      style={{
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        filter: `brightness(${img.brightness ?? 1}) contrast(${img.contrast ?? 1.04}) saturate(${img.saturate ?? 1.06})`,
        ...style,
      }}
    />
  );
};

/* =====================================================================
 * 21. hookMontage — 开场痛点 3 镜快闪蒙太奇＋主标题砸落（无人物）
 * ===================================================================== */
export const RenderHookMontage: React.FC<{scene: HookMontageScene}> = ({scene}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const {startFrame, endFrame, props} = scene;
  const shots = props.shots.slice(0, 4);
  const heroAt = props.heroSlam.at;
  const inHero = frame >= heroAt;
  const heroPop = inHero ? spring({frame: frame - heroAt, fps, config: MOTION_PRESETS.slam}) : 0;

  let activeIdx = 0;
  for (let i = 0; i < shots.length; i++) {
    if (frame >= shots[i].at) activeIdx = i;
  }
  const activeShot = shots[activeIdx];
  const shotDur = Math.max(
    1,
    (activeIdx < shots.length - 1 ? shots[activeIdx + 1].at : heroAt) - (activeShot?.at ?? startFrame),
  );
  const shotProg = activeShot ? clamp01((frame - activeShot.at) / shotDur) : 0;
  const accent = resolveToneColor(activeShot?.tone ?? 'gold');
  const heroAccent = resolveToneColor(props.heroSlam.tone ?? 'gold');

  const renderAccent = (title: string, word: string | undefined, color: string) => {
    if (!word || !title.includes(word)) return title;
    const parts = title.split(word);
    return (
      <>
        {parts[0]}
        <span style={{color}}>{word}</span>
        {parts.slice(1).join(word)}
      </>
    );
  };

  return (
    <SceneTransitionRig
      startFrame={startFrame}
      endFrame={endFrame}
      inTransition={scene.inTransition}
      outTransition={scene.outTransition}
      impacts={scene.impacts}
    >
      {!inHero && activeShot && (
        <AbsoluteFill style={{overflow: 'hidden'}}>
          <div
            style={{
              width: '100%',
              height: '100%',
              transform: `scale(${lerp(1.03, 1.12, shotProg).toFixed(4)})`,
            }}
          >
            {renderCardImage(activeShot.image, '#2A2118')}
          </div>
          <AbsoluteFill
            style={{
              background:
                'radial-gradient(ellipse at 50% 48%, rgba(16,13,10,0.22) 0%, rgba(14,12,10,0.45) 68%, rgba(10,8,6,0.72) 100%)',
            }}
          />

          {/* Optical viewfinder corner ticks */}
          <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0, pointerEvents: 'none'}}>
            <g stroke={accent} strokeWidth={3} fill="none" opacity={0.75}>
              <path d="M 74 126 L 74 74 L 126 74" />
              <path d="M 1794 74 L 1846 74 L 1846 126" />
              <path d="M 74 900 L 74 952 L 126 952" />
              <path d="M 1794 952 L 1846 952 L 1846 900" />
            </g>
          </svg>

          {/* Top progress pips */}
          <div style={{position: 'absolute', top: 44, left: 110, right: 110, display: 'flex', gap: 12, zIndex: 36}}>
            {shots.map((s, idx) => (
              <div
                key={idx}
                style={{
                  flex: 1,
                  height: 5,
                  borderRadius: 3,
                  background: 'rgba(255,255,255,0.22)',
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    width: idx < activeIdx ? '100%' : idx === activeIdx ? `${(shotProg * 100).toFixed(1)}%` : '0%',
                    height: '100%',
                    background: idx === activeIdx ? accent : '#FFFBF2',
                  }}
                />
              </div>
            ))}
          </div>

          <AbsoluteFill
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              paddingBottom: 90,
              zIndex: 38,
            }}
          >
            {props.eyebrow && (
              <EditorialEyebrow frame={frame} at={startFrame} text={props.eyebrow} accent={accent} fontSize={26} style={{marginBottom: 18}} />
            )}
            <div
              style={{
                fontFamily: FONT_SERIF,
                fontSize: 98,
                color: PALETTE.white,
                letterSpacing: '0.04em',
                textShadow: '0 8px 28px rgba(0,0,0,0.82)',
                transform: `translate3d(0, ${((1 - easeOutQuart(clamp01((frame - activeShot.at) / 7))) * 22).toFixed(1)}px, 0)`,
              }}
            >
              {activeShot.label}
            </div>
            {activeShot.sub && (
              <div style={{marginTop: 22}}>
                <ArchPlate frame={frame} at={activeShot.at} text={activeShot.sub} surface="obsidian" accent={accent} fontSize={32} />
              </div>
            )}
          </AbsoluteFill>
        </AbsoluteFill>
      )}

      {inHero && (
        <AbsoluteFill style={{overflow: 'hidden'}}>
          <FullBleedVisual
            backdrop={scene.backdrop ?? shots[shots.length - 1]?.image ?? {src: 'ambient:duskGold', kind: 'image'}}
            startFrame={heroAt}
            endFrame={endFrame}
            darken={0.44}
          />
          <AbsoluteFill
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              paddingBottom: 80,
              zIndex: 42,
              opacity: Math.min(1, heroPop * 1.5),
              transform: frame - heroAt > 24 ? undefined : `scale(${lerp(1.26, 1, heroPop).toFixed(4)})`,
            }}
          >
            {props.heroSlam.kicker && (
              <EditorialEyebrow frame={frame} at={heroAt} text={props.heroSlam.kicker} accent={heroAccent} fontSize={26} style={{marginBottom: 18}} />
            )}
            <div
              style={{
                fontFamily: FONT_SERIF,
                fontSize: 108,
                color: PALETTE.white,
                letterSpacing: '0.04em',
                lineHeight: 1.08,
                textShadow: '0 10px 34px rgba(0,0,0,0.88)',
              }}
            >
              {renderAccent(props.heroSlam.title, props.heroSlam.accentWord, heroAccent)}
            </div>
            <div
              style={{
                marginTop: 22,
                width: Math.round(easeOutQuart(clamp01((frame - heroAt) / 14)) * 520),
                height: 3,
                background: `linear-gradient(90deg, transparent, ${heroAccent} 30%, #FFF6DF 50%, ${heroAccent} 70%, transparent)`,
              }}
            />
            {props.heroSlam.subTag && (
              <div style={{marginTop: 24}}>
                <ArchPlate
                  frame={frame}
                  at={heroAt + 6}
                  text={props.heroSlam.subTag}
                  surface={props.heroSlam.subSurface ?? 'bronze'}
                  accent={heroAccent}
                  fontSize={32}
                />
              </div>
            )}
          </AbsoluteFill>
        </AbsoluteFill>
      )}
    </SceneTransitionRig>
  );
};

/* =====================================================================
 * 22. hookSplitDuel — 开场 0 秒斜切金光双图对决（同一像素坐标源防错位，无人物）
 * ===================================================================== */
export const RenderHookSplitDuel: React.FC<{scene: HookSplitDuelScene}> = ({scene}) => {
  const frame = useCurrentFrame();
  const {startFrame, endFrame, props} = scene;
  const p = easeOutQuart(clamp01((frame - startFrame) / 14));
  const offset = props.splitOffset ?? 76;
  const topX = 960 + offset;
  const botX = 960 - offset;
  const lineSlide = lerp(0, 1, p);

  const leftPoly = `polygon(0px 0px, ${topX}px 0px, ${botX}px 1080px, 0px 1080px)`;
  const rightPoly = `polygon(${topX}px 0px, 1920px 0px, 1920px 1080px, ${botX}px 1080px)`;

  const renderAccent = (title: string, word?: string) => {
    if (!word || !title.includes(word)) return title;
    const parts = title.split(word);
    return (
      <>
        {parts[0]}
        <span style={{color: PALETTE.goldBright}}>{word}</span>
        {parts.slice(1).join(word)}
      </>
    );
  };

  return (
    <SceneTransitionRig
      startFrame={startFrame}
      endFrame={endFrame}
      inTransition={scene.inTransition}
      outTransition={scene.outTransition}
      impacts={scene.impacts}
    >
      {/* Left diagonal half */}
      <AbsoluteFill style={{clipPath: leftPoly}}>
        <FullBleedVisual
          backdrop={{scrim: 'warmDarkStage', ...props.leftBackdrop}}
          startFrame={startFrame}
          endFrame={endFrame}
        />
      </AbsoluteFill>
      {/* Right diagonal half */}
      <AbsoluteFill style={{clipPath: rightPoly}}>
        <FullBleedVisual
          backdrop={{scrim: 'subtleBottom', ...props.rightBackdrop}}
          startFrame={startFrame}
          endFrame={endFrame}
        />
      </AbsoluteFill>

      {/* Single pixel-coordinate diagonal luminous gold divider line */}
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0, zIndex: 28, pointerEvents: 'none'}}>
        <line
          x1={topX}
          y1={0}
          x2={lerp(topX, botX, lineSlide)}
          y2={lerp(0, 1080, lineSlide)}
          stroke="rgba(246,223,170,0.34)"
          strokeWidth={18}
        />
        <line
          x1={topX}
          y1={0}
          x2={lerp(topX, botX, lineSlide)}
          y2={lerp(0, 1080, lineSlide)}
          stroke={PALETTE.goldBright}
          strokeWidth={4}
        />
      </svg>

      {/* Top gradient scrim for title contrast */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: 0,
          height: 290,
          background: 'linear-gradient(180deg, rgba(12,10,8,0.82) 0%, rgba(12,10,8,0.42) 60%, transparent 100%)',
          zIndex: 30,
          pointerEvents: 'none',
        }}
      />

      {/* Centered high-impact headline */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: 96,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          zIndex: 38,
          pointerEvents: 'none',
        }}
      >
        {props.eyebrow && (
          <EditorialEyebrow frame={frame} at={startFrame} text={props.eyebrow} accent={PALETTE.goldBright} fontSize={26} style={{marginBottom: 14}} />
        )}
        <CurtainTitle
          frame={frame}
          at={startFrame + 2}
          duration={12}
          style={{
            fontFamily: FONT_SERIF,
            fontSize: 82,
            color: PALETTE.white,
            letterSpacing: '0.04em',
            textShadow: '0 8px 26px rgba(0,0,0,0.84)',
            whiteSpace: 'nowrap',
          }}
        >
          {renderAccent(props.title, props.accentWord)}
        </CurtainTitle>
      </div>

      {/* Left Tag Plate */}
      <div style={{position: 'absolute', left: 100, bottom: 185, zIndex: 38, display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 12}}>
        <ArchPlate
          frame={frame}
          at={props.leftTag.at}
          text={props.leftTag.badge}
          surface={props.leftTag.surface ?? 'vermilion'}
          accent={PALETTE.vermilionStrong}
          fontSize={28}
        />
        <div
          style={{
            fontFamily: FONT_BLACK,
            fontSize: 52,
            color: PALETTE.white,
            textShadow: '0 6px 20px rgba(0,0,0,0.85)',
            opacity: easeOutQuart(clamp01((frame - props.leftTag.at) / 10)),
          }}
        >
          {props.leftTag.title}
        </div>
      </div>

      {/* Right Tag Plate */}
      <div style={{position: 'absolute', right: 100, bottom: 185, zIndex: 38, display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 12}}>
        <ArchPlate
          frame={frame}
          at={props.rightTag.at}
          text={props.rightTag.badge}
          surface={props.rightTag.surface ?? 'jade'}
          accent={PALETTE.jadeStrong}
          fontSize={28}
        />
        <div
          style={{
            fontFamily: FONT_BLACK,
            fontSize: 52,
            color: PALETTE.white,
            textShadow: '0 6px 20px rgba(0,0,0,0.85)',
            opacity: easeOutQuart(clamp01((frame - props.rightTag.at) / 10)),
          }}
        >
          {props.rightTag.title}
        </div>
      </div>

      {/* Center VS / Verdict Stamp */}
      {props.verdictStamp && (
        <EditorialStamp
          frame={frame}
          at={props.verdictStamp.at}
          outAt={endFrame - 8}
          x={960}
          y={535}
          text={props.verdictStamp.text}
          variant={props.verdictStamp.variant ?? 'gold'}
          size="md"
          tiltDeg={-3}
        />
      )}
    </SceneTransitionRig>
  );
};

/* =====================================================================
 * 23. photoCalloutStage — 定制配图＋动态光学靶点引线标图舞台
 * ===================================================================== */
export const RenderPhotoCalloutStage: React.FC<{scene: PhotoCalloutStageScene}> = ({scene}) => {
  const frame = useCurrentFrame();
  const {startFrame, endFrame, props} = scene;
  // Lock pan/zoom strictly to avoid callout coordinate drift
  const lockedBackdrop: MediaBackdrop = {
    ...(scene.backdrop ?? {src: 'ambient:warmCharcoal', kind: 'image'}),
    zoomFrom: 1,
    zoomTo: 1,
    panXFrom: 0,
    panXTo: 0,
    panYFrom: 0,
    panYTo: 0,
    scrim: scene.backdrop?.scrim ?? 'topBottomSoft',
  };

  return (
    <SceneTransitionRig
      startFrame={startFrame}
      endFrame={endFrame}
      inTransition={scene.inTransition}
      outTransition={scene.outTransition}
      impacts={scene.impacts}
    >
      <FullBleedVisual backdrop={lockedBackdrop} startFrame={startFrame} endFrame={endFrame} />

      {/* Architectural brass corner viewfinder framing */}
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0, zIndex: 28, pointerEvents: 'none'}}>
        <rect x={42} y={56} width={1836} height={936} rx={12} fill="none" stroke="rgba(246,223,170,0.22)" strokeWidth={1.5} />
        <g stroke={PALETTE.goldBright} strokeWidth={3.5} fill="none" opacity={0.85}>
          <path d="M 42 108 L 42 56 L 94 56" />
          <path d="M 1826 56 L 1878 56 L 1878 108" />
          <path d="M 42 940 L 42 992 L 94 992" />
          <path d="M 1826 992 L 1878 992 L 1878 940" />
        </g>
      </svg>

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
        fontSize={60}
      />

      {(props.badge || props.illustrative) && (
        <div style={{position: 'absolute', right: 110, top: 118, zIndex: 38}}>
          <ArchPlate
            frame={frame}
            at={startFrame + 4}
            text={props.badge ?? '空间结构示意'}
            surface="obsidian"
            accent={PALETTE.goldBright}
            fontSize={28}
          />
        </div>
      )}

      <ImageCallouts marks={props.callouts} endFrame={endFrame - 6} />

      {props.summaryTag && (
        <div style={{position: 'absolute', left: 110, bottom: 130, zIndex: 40}}>
          <ArchPlate
            frame={frame}
            at={props.summaryTag.at}
            text={props.summaryTag.text}
            surface={props.summaryTag.surface ?? 'ivory'}
            accent={resolveToneColor(props.summaryTag.tone ?? 'jade', false)}
            fontSize={30}
          />
        </div>
      )}
    </SceneTransitionRig>
  );
};

/* =====================================================================
 * 24. accordionGallery — 手风琴多图展开画廊（源自组件库 012）
 * ===================================================================== */
export const RenderAccordionGallery: React.FC<{scene: AccordionGalleryScene}> = ({scene}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const {startFrame, endFrame, props} = scene;
  const items = props.items.slice(0, 4);

  let activeIdx = 0;
  for (let i = 0; i < items.length; i++) {
    if (frame >= items[i].at) activeIdx = i;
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
        backdrop={scene.backdrop ?? {src: 'ambient:warmCharcoal', kind: 'mg'}}
        startFrame={startFrame}
        endFrame={endFrame}
      />
      <EditorialHeadline
        frame={frame}
        at={startFrame + 2}
        outAt={endFrame - 10}
        kicker={props.kicker}
        title={props.title}
        accentWord={props.accentWord}
        accentColor={PALETTE.goldBright}
        x={110}
        y={98}
        fontSize={58}
      />

      {/* Accordion flexible width gallery */}
      <div
        style={{
          position: 'absolute',
          left: 110,
          right: 110,
          top: 268,
          height: 626,
          display: 'flex',
          gap: 20,
          zIndex: 36,
        }}
      >
        {items.map((item, idx) => {
          const isActive = idx === activeIdx;
          const activeSince = items[activeIdx]?.at ?? startFrame;
          const transP = clamp01(spring({frame: Math.max(0, frame - activeSince), fps, config: MOTION_PRESETS.appleSpring}));
          const inactiveCount = Math.max(1, items.length - 1);
          const activeFlex = items.length === 3 ? 52 : 46;
          const inactiveFlex = (100 - activeFlex) / inactiveCount;
          const targetFlex = isActive ? activeFlex : inactiveFlex;
          const prevFlex = idx === activeIdx - 1 ? activeFlex : inactiveFlex;
          const flexGrow = frame <= activeSince ? targetFlex : lerp(prevFlex, targetFlex, transP);
          const accent = resolveToneColor(item.tone ?? 'gold');
          const mat = MATERIAL_STYLES[item.surface ?? 'obsidian'];
          const enterP = easeOutQuart(clamp01((frame - startFrame - idx * 4) / 14));

          return (
            <div
              key={idx}
              style={{
                flexGrow,
                flexBasis: 0,
                height: '100%',
                position: 'relative',
                borderRadius: 16,
                overflow: 'hidden',
                ...explicitBorder(isActive ? 2.5 : 1.5, isActive ? accent : mat.borderColor),
                boxShadow: isActive
                  ? '0 22px 54px rgba(0,0,0,0.52), 0 0 24px rgba(246,223,170,0.16)'
                  : '0 14px 30px rgba(0,0,0,0.36)',
                opacity: enterP,
                transform: enterP >= 0.999 ? undefined : `translate3d(0, ${((1 - enterP) * 26).toFixed(1)}px, 0)`,
              }}
            >
              {renderCardImage(item.image, '#241D17', {
                filter: isActive
                  ? 'brightness(0.98) contrast(1.06) saturate(1.08)'
                  : 'brightness(0.46) contrast(0.96) saturate(0.75)',
                transform: isActive
                  ? `scale(${lerp(1.0, 1.07, clamp01((frame - item.at) / 90)).toFixed(4)})`
                  : 'scale(1.02)',
              })}

      {/* Inner recessed brass gallery bezel for active card */}
              {isActive && (
                <div
                  style={{
                    position: 'absolute',
                    inset: 12,
                    borderRadius: 10,
                    ...explicitBorder(1.5, 'rgba(246,223,170,0.45)'),
                    pointerEvents: 'none',
                    zIndex: 4,
                  }}
                />
              )}

      {/* Bottom velvet scrim */}
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: isActive
                    ? 'linear-gradient(180deg, rgba(16,14,12,0.12) 0%, rgba(16,14,12,0.08) 40%, rgba(12,10,8,0.82) 76%, rgba(10,8,6,0.96) 100%)'
                    : 'linear-gradient(180deg, rgba(14,12,10,0.38) 0%, rgba(14,12,10,0.78) 100%)',
                }}
              />

              {/* Top-left numeric index */}
              <div
                style={{
                  position: 'absolute',
                  left: 24,
                  top: 22,
                  padding: '6px 16px',
                  borderRadius: 6,
                  background: isActive ? accent : 'rgba(20,18,16,0.76)',
                  fontFamily: FONT_BLACK,
                  fontSize: 28,
                  color: isActive ? '#181614' : '#FFFBF2',
                }}
              >
                {item.num}
              </div>

              {/* Active full caption / Inactive compact title */}
              {isActive ? (
                <div
                  style={{
                    position: 'absolute',
                    left: 34,
                    right: 34,
                    bottom: 34,
                    opacity: clamp01((frame - item.at) / 10),
                    transform: frame - item.at > 18 ? undefined : `translate3d(0, ${((1 - clamp01((frame - item.at) / 12)) * 18).toFixed(1)}px, 0)`,
                  }}
                >
                  <div style={{width: 64, height: 3.5, background: accent, marginBottom: 14, borderRadius: 2}} />
                  <div style={{fontFamily: FONT_SERIF, fontSize: 48, color: PALETTE.white, lineHeight: 1.16, textShadow: '0 4px 16px rgba(0,0,0,0.72)'}}>
                    {item.title}
                  </div>
                  <div style={{fontFamily: FONT_SANS, fontWeight: 700, fontSize: 28, color: '#EFE5D3', marginTop: 10, lineHeight: 1.3}}>
                    {item.sub}
                  </div>
                </div>
              ) : (
                <div
                  style={{
                    position: 'absolute',
                    left: 20,
                    right: 20,
                    bottom: 32,
                    fontFamily: FONT_BLACK,
                    fontSize: 30,
                    color: 'rgba(255,251,242,0.78)',
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                  }}
                >
                  {item.title}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </SceneTransitionRig>
  );
};

/* =====================================================================
 * 25. flipRevealCards — 3D 翻面揭秘卡组（源自组件库 028/048）
 * ===================================================================== */
export const RenderFlipRevealCards: React.FC<{scene: FlipRevealCardsScene}> = ({scene}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const {startFrame, endFrame, props} = scene;
  const cards = props.cards.slice(0, 3);
  const gap = 36;
  const cardW = cards.length === 2 ? 830 : 542;

  return (
    <SceneTransitionRig
      startFrame={startFrame}
      endFrame={endFrame}
      inTransition={scene.inTransition}
      outTransition={scene.outTransition}
      impacts={scene.impacts}
    >
      <FullBleedVisual backdrop={scene.backdrop ?? {src: 'ambient:duskGold', kind: 'mg'}} startFrame={startFrame} endFrame={endFrame} />
      <EditorialHeadline
        frame={frame}
        at={startFrame + 2}
        outAt={endFrame - 10}
        kicker={props.kicker}
        title={props.title}
        accentWord={props.accentWord}
        accentColor={PALETTE.goldBright}
        x={110}
        y={100}
        fontSize={58}
      />

      <div
        style={{
          position: 'absolute',
          left: 110,
          right: 110,
          top: 280,
          height: 590,
          display: 'flex',
          justifyContent: 'center',
          gap,
          zIndex: 36,
          perspective: 1400,
        }}
      >
        {cards.map((card, idx) => {
          const enterP = clamp01(spring({frame: Math.max(0, frame - card.at), fps, config: MOTION_PRESETS.cardFlip}));
          const flipP = frame >= card.flipAt
            ? clamp01(spring({frame: frame - card.flipAt, fps, config: MOTION_PRESETS.cardFlip}))
            : 0;
          const rotY = lerp(0, 180, flipP);
          const backMat = MATERIAL_STYLES[card.backSurface ?? 'ivory'];
          const accent = resolveToneColor(card.tone ?? 'vermilion', !backMat.isLight);

          return (
            <div
              key={idx}
              style={{
                width: cardW,
                height: '100%',
                position: 'relative',
                transformStyle: 'preserve-3d',
                opacity: frame >= card.at ? Math.min(1, enterP * 1.4) : 0,
                transform: `translate3d(0, ${((1 - enterP) * 28).toFixed(1)}px, 0) rotateY(${rotY.toFixed(2)}deg)`,
              }}
            >
              {/* Front Face: Image + Surface Belief */}
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  borderRadius: 18,
                  overflow: 'hidden',
                  backfaceVisibility: 'hidden',
                  ...explicitBorder(2, 'rgba(246,223,170,0.42)'),
                  boxShadow: '0 22px 52px rgba(0,0,0,0.48)',
                }}
              >
                {renderCardImage(card.frontImage, '#282019', {
                  transform: `scale(${lerp(1.0, 1.06, clamp01((frame - card.at) / 70)).toFixed(4)})`,
                })}
                <div style={{position: 'absolute', inset: 12, borderRadius: 10, ...explicitBorder(1.5, 'rgba(246,223,170,0.46)'), pointerEvents: 'none'}} />
                <div style={{position: 'absolute', left: 26, top: 24, width: 52, height: 52, borderRadius: 12, background: 'rgba(18,15,12,0.72)', ...explicitBorder(1.5, 'rgba(246,223,170,0.5)'), display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                  <RealEstateIcon name={inferRealEstateIcon(`${card.frontLabel} ${card.backTitle}`)} size={28} color="#FFFBF2" accent={PALETTE.goldBright} />
                </div>
                <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(16,14,12,0.10) 40%, rgba(12,10,8,0.88) 100%)'}} />
                <div style={{position: 'absolute', left: 30, right: 30, bottom: 34}}>
                  <div style={{fontFamily: FONT_BLACK, fontSize: 28, color: PALETTE.goldBright, marginBottom: 8}}>
                    表面看
                  </div>
                  <div style={{fontFamily: FONT_SERIF, fontSize: 44, color: PALETTE.white, lineHeight: 1.18}}>
                    {card.frontLabel}
                  </div>
                  {card.frontSub && (
                    <div style={{fontFamily: FONT_SANS, fontWeight: 700, fontSize: 28, color: '#E2D8C8', marginTop: 8}}>
                      {card.frontSub}
                    </div>
                  )}
                </div>
              </div>

              {/* Back Face: Solid Velvet Truth Reveal */}
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  borderRadius: 18,
                  overflow: 'hidden',
                  backfaceVisibility: 'hidden',
                  transform: 'rotateY(180deg)',
                  background: backMat.bg,
                  ...explicitBorder(2.5, accent),
                  boxShadow: backMat.shadow,
                  padding: '42px 36px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
              >
                <div style={{position: 'absolute', top: 0, left: '10%', right: '10%', height: 2.5, background: backMat.topRim}} />
                <div
                  style={{
                    alignSelf: 'flex-start',
                    padding: '6px 18px',
                    borderRadius: 6,
                    background: accent,
                    fontFamily: FONT_BLACK,
                    fontSize: 28,
                    color: backMat.isLight ? '#FFFBF2' : '#181614',
                  }}
                >
                  {card.backTag}
                </div>

                <div>
                  {card.backMetric && (
                    <div style={{fontFamily: FONT_BLACK, fontSize: 78, color: accent, lineHeight: 1.05, marginBottom: 18}}>
                      {card.backMetric}
                    </div>
                  )}
                  <div style={{fontFamily: FONT_SERIF, fontSize: 44, color: backMat.textMain, lineHeight: 1.24}}>
                    {card.backTitle}
                  </div>
                  <div style={{width: 68, height: 3, background: accent, marginTop: 22, marginBottom: 18}} />
                  <div style={{fontFamily: FONT_SANS, fontWeight: 700, fontSize: 28, color: backMat.textSub, lineHeight: 1.42}}>
                    {card.backSub}
                  </div>
                </div>

                <div style={{fontFamily: FONT_BLACK, fontSize: 24, color: backMat.textSub, opacity: 0.72, letterSpacing: '0.12em'}}>
                  真相揭秘 · {String(idx + 1).padStart(2, '0')}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </SceneTransitionRig>
  );
};

/* =====================================================================
 * 26. pipSlideSheet — 电影级画中画拉焦分页（底层让位压暗 + 侧滑丝绒数据/图文页）
 * ===================================================================== */
export const RenderPipSlideSheet: React.FC<{scene: PipSlideSheetScene}> = ({scene}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const {startFrame, endFrame, props} = scene;
  const side = props.side ?? 'right';
  const sheetIn = frame >= props.sheetAt
    ? clamp01(spring({frame: frame - props.sheetAt, fps, config: MOTION_PRESETS.focusSlide}))
    : 0;
  const sheetOut = props.closeAt !== undefined && frame >= props.closeAt
    ? easeInOutCubic(clamp01((frame - props.closeAt) / 14))
    : 0;
  const openAmt = sheetIn * (1 - sheetOut);
  const shiftDir = side === 'right' ? -1 : 1;
  const sheetW = 790;
  const slideOffset = (1 - openAmt) * (sheetW + 140) * (side === 'right' ? 1 : -1);
  const surface = props.sheetSurface ?? 'ivory';
  const mat = MATERIAL_STYLES[surface];

  return (
    <SceneTransitionRig
      startFrame={startFrame}
      endFrame={endFrame}
      inTransition={scene.inTransition}
      outTransition={scene.outTransition}
      impacts={scene.impacts}
    >
      {/* Background shifts aside & softens with dark scrim */}
      <FullBleedVisual
        backdrop={scene.backdrop}
        startFrame={startFrame}
        endFrame={endFrame}
        overrideShiftX={openAmt * shiftDir * 190}
        overrideScale={lerp(1, 1.06, openAmt)}
        darken={openAmt * 0.42}
      />

      {/* Base Headline stays on visible left/right breathing space */}
      <EditorialHeadline
        frame={frame}
        at={startFrame + 2}
        outAt={endFrame - 10}
        kicker={props.kicker}
        title={props.title}
        accentWord={props.accentWord}
        accentColor={PALETTE.goldBright}
        x={side === 'right' ? 100 : 1820}
        y={114}
        align={side === 'right' ? 'left' : 'right'}
        fontSize={58}
      />

      {props.baseLabel && (
        <div
          style={{
            position: 'absolute',
            left: side === 'right' ? 100 : undefined,
            right: side === 'left' ? 100 : undefined,
            bottom: 138,
            zIndex: 34,
          }}
        >
          <ArchPlate
            frame={frame}
            at={props.baseLabel.at}
            text={props.baseLabel.text}
            surface={props.baseLabel.surface ?? 'obsidian'}
            accent={PALETTE.goldBright}
            fontSize={30}
          />
        </div>
      )}

      {/* Slide-over spatial depth sheet */}
      {openAmt > 0.01 && (
        <div
          style={{
            position: 'absolute',
            top: 96,
            bottom: 118,
            [side]: 64,
            width: sheetW,
            borderRadius: 18,
            background: mat.bg,
            ...explicitBorder(1.5, mat.borderColor),
            boxShadow: '-24px 28px 68px rgba(0,0,0,0.56), inset 0 1.5px 0 rgba(255,255,255,0.65)',
            transform: `translate3d(${slideOffset.toFixed(1)}px, 0, 0)`,
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
            padding: '36px 40px',
            gap: 22,
            zIndex: 44,
          }}
        >
          <div style={{position: 'absolute', top: 0, left: '8%', right: '8%', height: 2.5, background: mat.topRim}} />
          <div>
            <div style={{fontFamily: FONT_BLACK, fontSize: 28, color: mat.isLight ? PALETTE.goldDeep : PALETTE.goldBright, letterSpacing: '0.10em'}}>
              {props.sheetEyebrow}
            </div>
            <div style={{fontFamily: FONT_SERIF, fontSize: 48, color: mat.textMain, marginTop: 8, lineHeight: 1.18}}>
              {props.sheetTitle}
            </div>
          </div>

          {props.sheetImage && (
            <div
              style={{
                width: '100%',
                height: 274,
                borderRadius: 12,
                padding: 8,
                background: mat.isLight ? '#EDE4D2' : 'rgba(14,12,10,0.76)',
                ...explicitBorder(1.5, mat.borderColor),
                boxShadow: 'inset 0 2px 10px rgba(0,0,0,0.28), 0 12px 28px rgba(0,0,0,0.22)',
                flexShrink: 0,
              }}
            >
              <div style={{width: '100%', height: '100%', borderRadius: 7, overflow: 'hidden', position: 'relative'}}>
                {renderCardImage(props.sheetImage, '#261E17', {
                  transform: `scale(${lerp(1.0, 1.06, clamp01((frame - props.sheetAt) / 90)).toFixed(4)})`,
                })}
                <div style={{position: 'absolute', inset: 8, borderRadius: 4, ...explicitBorder(1, 'rgba(246,223,170,0.42)'), pointerEvents: 'none'}} />
              </div>
            </div>
          )}

          {props.metric && (
            <div
              style={{
                display: 'flex',
                alignItems: 'baseline',
                gap: 18,
                padding: '16px 22px',
                borderRadius: 10,
                background: mat.isLight ? 'rgba(24,22,20,0.06)' : 'rgba(255,248,236,0.08)',
                borderLeftWidth: 5,
                borderLeftStyle: 'solid',
                borderLeftColor: resolveToneColor(props.metric.tone ?? 'vermilion', !mat.isLight),
              }}
            >
              <span style={{fontFamily: FONT_BLACK, fontSize: 56, color: resolveToneColor(props.metric.tone ?? 'vermilion', !mat.isLight), lineHeight: 1}}>
                {props.metric.value}
              </span>
              <span style={{fontFamily: FONT_SANS, fontWeight: 700, fontSize: 28, color: mat.textMain}}>
                {props.metric.label}
              </span>
            </div>
          )}

          <div style={{display: 'flex', flexDirection: 'column', gap: 14, flex: 1, justifyContent: 'center'}}>
            {props.points.map((pt, idx) => {
              const visible = frame >= pt.at;
              const p = visible ? easeOutQuart(clamp01((frame - pt.at) / 12)) : 0;
                  const tone = pt.tone === 'gold' && mat.isLight ? '#9D6C16' : resolveToneColor(pt.tone ?? 'gold', !mat.isLight);
              return (
                <div
                  key={idx}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 16,
                    padding: '14px 20px',
                    borderRadius: 10,
                    background: mat.isLight ? 'rgba(24,22,20,0.05)' : 'rgba(255,255,255,0.06)',
                    borderLeftWidth: 4,
                    borderLeftStyle: 'solid',
                    borderLeftColor: tone,
                    opacity: p,
                    visibility: visible ? 'visible' : 'hidden',
                    transform: p >= 0.999 ? undefined : `translate3d(${((1 - p) * 24).toFixed(1)}px, 0, 0)`,
                  }}
                >
                  <span style={{fontFamily: FONT_SANS, fontWeight: 700, fontSize: 30, color: mat.textMain}}>{pt.label}</span>
                  {pt.value && (
                    <span style={{fontFamily: FONT_BLACK, fontSize: 32, color: tone, whiteSpace: 'nowrap'}}>{pt.value}</span>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </SceneTransitionRig>
  );
};

/* =====================================================================
 * 27. dossierFolder — 3D 翻盖档案夹展开＋3 张证据卷宗卡抽出（源自组件库 046）
 * ===================================================================== */
export const RenderDossierFolder: React.FC<{scene: DossierFolderScene}> = ({scene}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const {startFrame, endFrame, props} = scene;
  const openP = frame >= props.openAt
    ? clamp01(spring({frame: frame - props.openAt, fps, config: MOTION_PRESETS.appleSpring}))
    : 0;
  const files = props.files.slice(0, 3);
  const spread = [-430, 0, 430];
  const tilt = [-5, 0, 5];

  return (
    <SceneTransitionRig
      startFrame={startFrame}
      endFrame={endFrame}
      inTransition={scene.inTransition}
      outTransition={scene.outTransition}
      impacts={scene.impacts}
    >
      <FullBleedVisual backdrop={scene.backdrop ?? {src: 'ambient:warmCharcoal', kind: 'mg'}} startFrame={startFrame} endFrame={endFrame} />
      <EditorialHeadline
        frame={frame}
        at={startFrame + 2}
        outAt={endFrame - 10}
        kicker={props.kicker}
        title={props.title}
        accentWord={props.accentWord}
        accentColor={PALETTE.goldBright}
        x={110}
        y={98}
        fontSize={58}
      />

      {/* Extracted evidence cards rising from folder */}
      <div style={{position: 'absolute', left: '50%', top: 270, width: 1500, height: 520, transform: 'translateX(-50%)', zIndex: 35}}>
        {files.map((file, idx) => {
          const p = frame >= file.at
            ? clamp01(spring({frame: frame - file.at, fps, config: MOTION_PRESETS.appleSpring}))
            : 0;
          const surface = file.surface ?? (idx === 1 ? 'ivory' : idx === 2 ? 'jade' : 'bronze');
          const mat = MATERIAL_STYLES[surface];
          const accent = resolveToneColor(file.tone ?? 'gold', !mat.isLight);
          const x = spread[idx] ?? 0;
          const y = lerp(240, 0, p);
          const rot = lerp(0, tilt[idx] ?? 0, p);

          return (
            <div
              key={idx}
              style={{
                position: 'absolute',
                left: '50%',
                top: 10,
                width: 400,
                height: 455,
                marginLeft: -200,
                borderRadius: 16,
                background: mat.bg,
                ...explicitBorder(2, mat.borderColor),
                boxShadow: mat.shadow,
                padding: '22px 24px',
                display: 'flex',
                flexDirection: 'column',
                gap: 14,
                opacity: frame >= file.at ? Math.min(1, p * 1.4) : 0,
                transform: `translate3d(${(x * p).toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${rot.toFixed(2)}deg)`,
                zIndex: 36 + idx,
              }}
            >
              <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                <span style={{fontFamily: FONT_BLACK, fontSize: 28, color: accent}}>{file.num}</span>
                <span style={{width: 34, height: 4, background: accent, borderRadius: 2}} />
              </div>
              {file.image && (
                <div style={{width: '100%', height: 210, borderRadius: 10, overflow: 'hidden', ...explicitBorder(1, mat.borderColor)}}>
                  {renderCardImage(file.image, '#241D17')}
                </div>
              )}
              <div style={{fontFamily: FONT_SERIF, fontSize: 38, color: mat.textMain, lineHeight: 1.18}}>
                {file.title}
              </div>
              <div style={{fontFamily: FONT_SANS, fontWeight: 700, fontSize: 28, color: mat.textSub, lineHeight: 1.32}}>
                {file.sub}
              </div>
            </div>
          );
        })}
      </div>

      {/* Folder front cover */}
      <div style={{position: 'absolute', left: '50%', bottom: 112, width: 760, height: 186, transform: 'translateX(-50%)', zIndex: 42}}>
        {/* Folder tab */}
        <div
          style={{
            position: 'absolute',
            left: 34,
            top: -36,
            padding: '8px 28px',
            borderTopLeftRadius: 12,
            borderTopRightRadius: 12,
            background: '#4A3826',
            borderTopWidth: 1.5,
            borderLeftWidth: 1.5,
            borderRightWidth: 1.5,
            borderTopStyle: 'solid',
            borderLeftStyle: 'solid',
            borderRightStyle: 'solid',
            borderTopColor: 'rgba(246,223,170,0.45)',
            borderLeftColor: 'rgba(246,223,170,0.45)',
            borderRightColor: 'rgba(246,223,170,0.45)',
            fontFamily: FONT_BLACK,
            fontSize: 26,
            color: PALETTE.goldBright,
          }}
        >
          {props.folderCode ?? 'DOSSIER · 07'}
        </div>
        <div
          style={{
            width: '100%',
            height: '100%',
            borderRadius: 16,
            background: 'linear-gradient(172deg, #3B2D20 0%, #241A12 65%, #19120C 100%)',
            ...explicitBorder(2, 'rgba(231,193,120,0.46)'),
            boxShadow: '0 24px 56px rgba(0,0,0,0.58), inset 0 2px 0 rgba(246,223,170,0.28)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transform: `perspective(900px) rotateX(${lerp(0, -18, openP).toFixed(1)}deg)`,
            transformOrigin: 'bottom center',
          }}
        >
          <span style={{fontFamily: FONT_SERIF, fontSize: 44, color: PALETTE.goldBright, letterSpacing: '0.10em'}}>
            {props.folderLabel}
          </span>
        </div>
      </div>
    </SceneTransitionRig>
  );
};

/* =====================================================================
 * 28. cometTimeline — 邦泰底置拉丝黄铜彗星轨时间轴（露出 65%–70% 实景）
 * ===================================================================== */
export const RenderCometTimeline: React.FC<{scene: CometTimelineScene}> = ({scene}) => {
  const frame = useCurrentFrame();
  const {startFrame, endFrame, props} = scene;
  const nodes = props.nodes.slice(0, 5);
  const railLeft = 150;
  const railRight = 1770;
  const railY = 740;
  const span = railRight - railLeft;

  let activeIdx = 0;
  for (let i = 0; i < nodes.length; i++) {
    if (frame >= nodes[i].at) activeIdx = i;
  }
  const frac = nodes.length > 1 ? activeIdx / (nodes.length - 1) : 1;
  const prevFrac = nodes.length > 1 ? Math.max(0, activeIdx - 1) / (nodes.length - 1) : 0;
  const localP = easeOutQuart(clamp01((frame - (nodes[activeIdx]?.at ?? startFrame)) / 18));
  const cometX = railLeft + span * lerp(prevFrac, frac, localP);

  return (
    <SceneTransitionRig
      startFrame={startFrame}
      endFrame={endFrame}
      inTransition={scene.inTransition}
      outTransition={scene.outTransition}
      impacts={scene.impacts}
    >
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
        fontSize={62}
      />

      {/* Base subtle bottom scrim so timeline pops cleanly while leaving 68% backdrop open */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          height: 410,
          background: 'linear-gradient(180deg, transparent 0%, rgba(12,10,8,0.72) 48%, rgba(10,8,6,0.92) 100%)',
          zIndex: 30,
          pointerEvents: 'none',
        }}
      />

      {/* Brass Comet Track */}
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0, zIndex: 34, pointerEvents: 'none'}}>
        <defs>
          <linearGradient id="xt7-comet" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="rgba(229,180,84,0.22)" />
            <stop offset="75%" stopColor="#E5B454" />
            <stop offset="100%" stopColor="#FFF5D6" />
          </linearGradient>
        </defs>
        <line x1={railLeft} y1={railY} x2={railRight} y2={railY} stroke="rgba(246,223,170,0.24)" strokeWidth={5} strokeLinecap="round" />
        <line x1={railLeft} y1={railY} x2={cometX} y2={railY} stroke="url(#xt7-comet)" strokeWidth={6} strokeLinecap="round" />
        <circle cx={cometX} cy={railY} r={18} fill="rgba(246,223,170,0.28)" />
        <circle cx={cometX} cy={railY} r={9} fill="#FFF5D6" />
      </svg>

      {nodes.map((n, idx) => {
        const nx = railLeft + (nodes.length > 1 ? (span * idx) / (nodes.length - 1) : span / 2);
        const lit = frame >= n.at;
        const p = lit ? easeOutQuart(clamp01((frame - n.at) / 14)) : 0;
        const tone = resolveToneColor(n.tone ?? 'gold');
        const alignLeft = idx === 0 ? 0 : idx === nodes.length - 1 ? -340 : -170;

        return (
          <div key={idx} style={{position: 'absolute', left: nx, top: railY, zIndex: 38}}>
            <div
              style={{
                position: 'absolute',
                left: -11,
                top: -11,
                width: 22,
                height: 22,
                borderRadius: '50%',
                background: lit ? tone : '#2D2720',
                ...explicitBorder(3, lit ? '#FFFBF2' : 'rgba(246,223,170,0.4)'),
              }}
            />
            <div
              style={{
                position: 'absolute',
                left: alignLeft,
                top: -190,
                width: 340,
                padding: '18px 22px',
                borderRadius: 12,
                background: 'linear-gradient(172deg, rgba(32,26,20,0.95), rgba(18,15,12,0.96))',
                borderTopWidth: 1,
                borderRightWidth: 1,
                borderBottomWidth: 1,
                borderLeftWidth: 4,
                borderTopStyle: 'solid',
                borderRightStyle: 'solid',
                borderBottomStyle: 'solid',
                borderLeftStyle: 'solid',
                borderTopColor: 'rgba(246,223,170,0.28)',
                borderRightColor: 'rgba(246,223,170,0.28)',
                borderBottomColor: 'rgba(246,223,170,0.28)',
                borderLeftColor: tone,
                boxShadow: '0 14px 32px rgba(0,0,0,0.48)',
                opacity: p,
                visibility: lit ? 'visible' : 'hidden',
                transform: p >= 0.999 ? undefined : `translate3d(0, ${((1 - p) * 16).toFixed(1)}px, 0)`,
              }}
            >
              <div style={{fontFamily: FONT_BLACK, fontSize: 28, color: tone}}>{n.step}</div>
              <div style={{fontFamily: FONT_SERIF, fontSize: 34, color: PALETTE.white, marginTop: 4}}>{n.title}</div>
              <div style={{fontFamily: FONT_SANS, fontWeight: 700, fontSize: 28, color: '#DBD2C3', marginTop: 4}}>{n.sub}</div>
            </div>
          </div>
        );
      })}
    </SceneTransitionRig>
  );
};

/* =====================================================================
 * 29. causalArcFlow — 邦泰发光贝塞尔流光因果链（支持红闸拦截与翡翠通路）
 * ===================================================================== */
export const RenderCausalArcFlow: React.FC<{scene: CausalArcFlowScene}> = ({scene}) => {
  const frame = useCurrentFrame();
  const {startFrame, endFrame, props} = scene;
  const flowP = easeOutQuart(clamp01((frame - props.flowAt) / 26));
  const blockP = props.blockedBranch ? easeOutQuart(clamp01((frame - props.blockedBranch.at) / 14)) : 0;

  const nodeCard = (
    node: {at: number; tag: string; title: string; sub: string; surface?: 'ivory' | 'bronze' | 'jade' | 'obsidian' | 'vermilion'},
    left: number,
    top: number,
    defaultSurface: 'ivory' | 'bronze' | 'jade',
  ) => {
    const surface = node.surface ?? defaultSurface;
    const mat = MATERIAL_STYLES[surface];
    return (
      <MaterialCard
        frame={frame}
        at={node.at}
        outAt={endFrame - 10}
        surface={surface}
        style={{position: 'absolute', left, top, width: 410, padding: '28px 30px', zIndex: 38}}
      >
        <div style={{fontFamily: FONT_BLACK, fontSize: 28, color: mat.isLight ? '#8F6218' : PALETTE.goldBright}}>{node.tag}</div>
        <div style={{fontFamily: FONT_SERIF, fontSize: 42, color: mat.textMain, marginTop: 10, lineHeight: 1.18}}>{node.title}</div>
        <div style={{fontFamily: FONT_SANS, fontWeight: 700, fontSize: 28, color: mat.textSub, marginTop: 10, lineHeight: 1.32}}>{node.sub}</div>
      </MaterialCard>
    );
  };

  return (
    <SceneTransitionRig
      startFrame={startFrame}
      endFrame={endFrame}
      inTransition={scene.inTransition}
      outTransition={scene.outTransition}
      impacts={scene.impacts}
    >
      <FullBleedVisual backdrop={scene.backdrop ?? {src: 'ambient:emeraldNight', kind: 'mg'}} startFrame={startFrame} endFrame={endFrame} />
      <EditorialHeadline
        frame={frame}
        at={startFrame + 2}
        outAt={endFrame - 10}
        kicker={props.kicker}
        title={props.title}
        accentWord={props.accentWord}
        accentColor={PALETTE.jadeBright}
        x={110}
        y={104}
        fontSize={60}
      />

      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0, zIndex: 34, pointerEvents: 'none'}}>
        <defs>
          <linearGradient id="xt7-arcFlow" gradientUnits="userSpaceOnUse" x1="520" y1="450" x2="1400" y2="450">
            <stop offset="0%" stopColor={PALETTE.goldBright} />
            <stop offset="50%" stopColor="#F6DFAA" />
            <stop offset="100%" stopColor={PALETTE.jadeStrong} />
          </linearGradient>
        </defs>
        {/* Main luminous flow tracks */}
        <line x1={520} y1={450} x2={755} y2={450} stroke="rgba(246,223,170,0.20)" strokeWidth={10} strokeLinecap="round" />
        <line x1={1165} y1={450} x2={1400} y2={450} stroke="rgba(52,211,153,0.20)" strokeWidth={10} strokeLinecap="round" />
        {/* Animated glowing flow beams */}
        <path
          d="M 520 450 L 748 450"
          fill="none"
          stroke="url(#xt7-arcFlow)"
          strokeWidth={8}
          strokeLinecap="round"
          strokeDasharray={240}
          strokeDashoffset={240 * (1 - flowP)}
        />
        <path
          d="M 730 432 L 752 450 L 730 468"
          fill="none"
          stroke={PALETTE.goldBright}
          strokeWidth={6}
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity={clamp01((flowP - 0.5) / 0.5)}
        />
        <path
          d="M 1165 450 L 1393 450"
          fill="none"
          stroke="url(#xt7-arcFlow)"
          strokeWidth={8}
          strokeLinecap="round"
          strokeDasharray={240}
          strokeDashoffset={240 * (1 - flowP)}
        />
        <path
          d="M 1375 432 L 1397 450 L 1375 468"
          fill="none"
          stroke={PALETTE.jadeStrong}
          strokeWidth={6}
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity={clamp01((flowP - 0.5) / 0.5)}
        />
        {flowP > 0.1 && (
          <>
            <circle cx={lerp(520, 750, (frame * 0.04) % 1)} cy={450} r={8} fill="#FFF6DF" />
            <circle cx={lerp(1165, 1395, ((frame + 12) * 0.04) % 1)} cy={450} r={8} fill="#96E8CA" />
          </>
        )}

        {/* Optional blocked red diversion branch */}
        {props.blockedBranch && blockP > 0 && (
          <g opacity={blockP}>
            <path
              d="M 960 558 L 960 725"
              fill="none"
              stroke={PALETTE.vermilionStrong}
              strokeWidth={8}
              strokeDasharray="12 10"
            />
            <line x1={912} y1={640} x2={1008} y2={640} stroke={PALETTE.vermilionStrong} strokeWidth={10} strokeLinecap="round" />
          </g>
        )}
      </svg>

      {nodeCard(props.leftNode, 110, 340, 'bronze')}
      {nodeCard(props.midNode, 755, 340, 'ivory')}
      {nodeCard(props.rightNode, 1400, 340, 'jade')}

      {props.blockedBranch && frame >= props.blockedBranch.at && (
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: 726,
            transform: 'translateX(-50%)',
            padding: '16px 32px',
            borderRadius: 12,
            background: 'linear-gradient(172deg, #421916, #280E0C)',
            ...explicitBorder(2, PALETTE.vermilionStrong),
            boxShadow: '0 14px 36px rgba(0,0,0,0.48)',
            display: 'flex',
            alignItems: 'center',
            gap: 18,
            zIndex: 40,
            opacity: blockP,
          }}
        >
          <span style={{fontFamily: FONT_BLACK, fontSize: 32, color: PALETTE.vermilionBright}}>✕ {props.blockedBranch.label}</span>
          <span style={{fontFamily: FONT_SANS, fontWeight: 700, fontSize: 28, color: '#FFDAD4'}}>{props.blockedBranch.reason}</span>
        </div>
      )}
    </SceneTransitionRig>
  );
};

/* =====================================================================
 * 30. shredEvidenceList — 实景图卡排雷/撕票清单（源自组件库 030/031）
 * ===================================================================== */
export const RenderShredEvidenceList: React.FC<{scene: ShredEvidenceListScene}> = ({scene}) => {
  const frame = useCurrentFrame();
  const {startFrame, endFrame, props} = scene;
  const items = props.items.slice(0, 4);
  const rowH = items.length <= 3 ? 168 : 138;

  return (
    <SceneTransitionRig
      startFrame={startFrame}
      endFrame={endFrame}
      inTransition={scene.inTransition}
      outTransition={scene.outTransition}
      impacts={scene.impacts}
    >
      <FullBleedVisual backdrop={scene.backdrop ?? {src: 'ambient:warmCharcoal', kind: 'mg'}} startFrame={startFrame} endFrame={endFrame} />
      <EditorialHeadline
        frame={frame}
        at={startFrame + 2}
        outAt={endFrame - 10}
        kicker={props.kicker}
        title={props.title}
        accentWord={props.accentWord}
        accentColor={PALETTE.vermilionBright}
        x={110}
        y={96}
        fontSize={58}
      />

      <div
        style={{
          position: 'absolute',
          left: 110,
          right: 110,
          top: 266,
          display: 'flex',
          flexDirection: 'column',
          gap: 22,
          zIndex: 36,
        }}
      >
        {items.map((item, idx) => {
          const surface = item.surface ?? 'ivory';
          const mat = MATERIAL_STYLES[surface];
          const struck = item.strikeAt !== undefined && frame >= item.strikeAt;
          const strikeP = struck ? easeOutQuart(clamp01((frame - item.strikeAt!) / 12)) : 0;

          return (
            <OrganicGrowCard
              key={idx}
              frame={frame}
              at={item.at}
              targetWidth={1700}
              targetHeight={rowH}
              initialWidth={900}
              initialHeight={rowH}
              axis="x"
              surface={surface}
            >
              <div
                style={{
                  width: 1700,
                  height: rowH,
                  padding: '16px 32px 16px 20px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 28,
                  position: 'relative',
                  opacity: struck ? lerp(1, 0.78, strikeP) : 1,
                }}
              >
                {/* Concrete photo thumbnail */}
                <div
                  style={{
                    width: rowH - 32,
                    height: rowH - 32,
                    borderRadius: 10,
                    overflow: 'hidden',
                    ...explicitBorder(1.5, mat.borderColor),
                    flexShrink: 0,
                  }}
                >
                  {renderCardImage(item.image, '#3B2C1D')}
                </div>

                <div style={{flex: 1, display: 'flex', flexDirection: 'column', gap: 6}}>
                  <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
                    <span
                      style={{
                        padding: '3px 12px',
                        borderRadius: 4,
                        background: struck ? PALETTE.vermilion : mat.isLight ? 'rgba(24,22,20,0.10)' : 'rgba(246,223,170,0.16)',
                        fontFamily: FONT_BLACK,
                        fontSize: 28,
                        color: struck ? '#FFFBF2' : mat.isLight ? PALETTE.ink : PALETTE.goldBright,
                      }}
                    >
                      {item.tag}
                    </span>
                    <span style={{fontFamily: FONT_SERIF, fontSize: 40, color: mat.textMain}}>{item.title}</span>
                  </div>
                  <div style={{fontFamily: FONT_SANS, fontWeight: 700, fontSize: 28, color: mat.textSub}}>
                    {item.sub}
                  </div>
                </div>

                {/* Perforated dashed tear-off seal stamp */}
                {struck && (
                  <div
                    style={{
                      position: 'relative',
                      padding: '10px 26px',
                      borderRadius: 8,
                      ...explicitBorder(3, PALETTE.vermilionStrong, 'dashed'),
                      background: 'rgba(184,43,30,0.16)',
                      fontFamily: FONT_BLACK,
                      fontSize: 32,
                      color: PALETTE.vermilion,
                      transform: `rotate(-4deg) scale(${lerp(1.4, 1, strikeP).toFixed(3)})`,
                      opacity: strikeP,
                      whiteSpace: 'nowrap',
                    }}
                  >
                    ✕ {item.stampText ?? '避雷划除'}
                  </div>
                )}

                {/* Animated red strike-through line */}
                {struck && (
                  <div
                    style={{
                      position: 'absolute',
                      left: rowH + 24,
                      top: '50%',
                      height: 4,
                      width: `${(strikeP * 58).toFixed(1)}%`,
                      background: PALETTE.vermilionStrong,
                      borderRadius: 2,
                    }}
                  />
                )}
              </div>
            </OrganicGrowCard>
          );
        })}
      </div>
    </SceneTransitionRig>
  );
};

/* =====================================================================
 * 43. spatialGallery3D — 3D 纵深立体画廊空间舞台（赛道二）
 * ===================================================================== */
export const RenderSpatialGallery3D: React.FC<{scene: SpatialGallery3DScene}> = ({scene}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const {startFrame, endFrame, props} = scene;
  const items = props.items.slice(0, 4);

  let activeIdx = 0;
  for (let i = 0; i < items.length; i++) {
    if (frame >= items[i].at) activeIdx = i;
  }
  const activeItem = items[activeIdx];
  const activeSince = activeItem?.at ?? startFrame;
  const switchP = clamp01(spring({frame: Math.max(0, frame - activeSince), fps, config: MOTION_PRESETS.appleSpring}));
  const prevIdx = Math.max(0, activeIdx - 1);
  const smoothFocus = activeIdx === 0 ? 0 : lerp(prevIdx, activeIdx, switchP);
  const activeAccent = resolveToneColor(activeItem?.tone ?? 'gold');

  const cardW = 790;
  const cardH = 446;

  return (
    <SceneTransitionRig
      startFrame={startFrame}
      endFrame={endFrame}
      inTransition={scene.inTransition}
      outTransition={scene.outTransition}
      impacts={scene.impacts}
    >
      <FullBleedVisual backdrop={scene.backdrop ?? {src: 'ambient:warmCharcoal', kind: 'mg'}} startFrame={startFrame} endFrame={endFrame} />

      {/* Subtle architectural floor grid for grounded 3D depth */}
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0, zIndex: 20, pointerEvents: 'none', opacity: 0.48}}>
        <defs>
          <radialGradient id="xt7-floorGlow" cx="50%" cy="62%" r="48%">
            <stop offset="0%" stopColor="rgba(246,223,170,0.22)" />
            <stop offset="100%" stopColor="rgba(246,223,170,0)" />
          </radialGradient>
        </defs>
        <ellipse cx={960} cy={732} rx={720} ry={66} fill="url(#xt7-floorGlow)" />
        <line x1={180} y1={734} x2={1740} y2={734} stroke="rgba(246,223,170,0.20)" strokeWidth={1.5} />
      </svg>

      <EditorialHeadline
        frame={frame}
        at={startFrame + 2}
        outAt={endFrame - 10}
        kicker={props.kicker}
        title={props.title}
        accentWord={props.accentWord}
        accentColor={activeAccent}
        x={110}
        y={92}
        fontSize={58}
      />

      {/* Top-right gallery step indicator */}
      <div style={{position: 'absolute', right: 110, top: 112, display: 'flex', alignItems: 'center', gap: 10, zIndex: 40}}>
        {items.map((it, idx) => {
          const isCur = idx === activeIdx;
          return (
            <div
              key={idx}
              style={{
                width: isCur ? 44 : 14,
                height: 10,
                borderRadius: 5,
                background: isCur ? activeAccent : 'rgba(255,248,236,0.28)',
              }}
            />
          );
        })}
      </div>

      {/* 3D Perspective Gallery Stage */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: 238,
          height: 492,
          perspective: 1600,
          perspectiveOrigin: '50% 48%',
          zIndex: 35,
          pointerEvents: 'none',
        }}
      >
        {items.map((item, idx) => {
          const rawRel = idx - smoothFocus;
          // Wrap around cleanly so front card always has balanced left & right neighbors
          const len = items.length;
          let rel = rawRel;
          if (len >= 3) {
            if (rel < -len / 2) rel += len;
            if (rel > len / 2) rel -= len;
          }
          const absRel = Math.abs(rel);
          const x = rel * 520;
          const z = -Math.min(240, absRel * 180);
          const y = Math.min(34, absRel * 22);
          const rotY = -Math.max(-24, Math.min(24, rel * 20));
          const scale = Math.max(0.72, 1 - absRel * 0.22);
          const opacity = Math.max(0.42, 1 - absRel * 0.42);
          const isFront = idx === activeIdx;
          const accent = resolveToneColor(item.tone ?? 'gold');
          const enterP = easeOutQuart(clamp01((frame - startFrame - idx * 3) / 14));

          return (
            <div
              key={idx}
              style={{
                position: 'absolute',
                left: '50%',
                top: 12,
                width: cardW,
                height: cardH,
                marginLeft: -cardW / 2,
                transform: `translate3d(${x.toFixed(1)}px, ${(y + (1 - enterP) * 28).toFixed(1)}px, ${z.toFixed(1)}px) rotateY(${rotY.toFixed(2)}deg) scale(${scale.toFixed(4)})`,
                opacity: opacity * enterP,
                zIndex: Math.round(100 - absRel * 20),
                borderRadius: 16,
                padding: 12,
                background: isFront
                  ? 'linear-gradient(155deg, #2D261F 0%, #191512 100%)'
                  : 'linear-gradient(155deg, #201C18 0%, #12100E 100%)',
                ...explicitBorder(isFront ? 2.5 : 1.5, isFront ? accent : 'rgba(246,223,170,0.28)'),
                boxShadow: isFront
                  ? '0 34px 72px rgba(0,0,0,0.68), 0 0 36px rgba(246,223,170,0.14)'
                  : '0 22px 44px rgba(0,0,0,0.52)',
              }}
            >
              {/* Inner recessed matting frame */}
              <div style={{width: '100%', height: '100%', borderRadius: 9, overflow: 'hidden', position: 'relative', ...explicitBorder(1, 'rgba(255,248,236,0.20)')}}>
                {renderCardImage(item.image, '#241D17', {
                  filter: isFront
                    ? 'brightness(1.02) contrast(1.06) saturate(1.08)'
                    : 'brightness(0.54) contrast(0.95) saturate(0.75)',
                  transform: isFront
                    ? `scale(${lerp(1.0, 1.07, clamp01((frame - activeSince) / 90)).toFixed(4)})`
                    : 'scale(1.02)',
                })}

                {/* Top tag badge inside photo frame */}
                <div
                  style={{
                    position: 'absolute',
                    left: 20,
                    top: 18,
                    padding: '6px 18px',
                    borderRadius: 6,
                    background: isFront ? accent : 'rgba(18,15,12,0.82)',
                    fontFamily: FONT_BLACK,
                    fontSize: 26,
                    color: isFront ? '#181614' : '#FFFBF2',
                    letterSpacing: '0.06em',
                  }}
                >
                  {item.tag}
                </div>

                {/* Metric pill top-right */}
                {item.metric && isFront && (
                  <div
                    style={{
                      position: 'absolute',
                      right: 20,
                      top: 18,
                      padding: '6px 20px',
                      borderRadius: 6,
                      background: 'rgba(16,14,12,0.88)',
                      ...explicitBorder(1.5, accent),
                      fontFamily: FONT_BLACK,
                      fontSize: 28,
                      color: accent,
                    }}
                  >
                    {item.metric}
                  </div>
                )}

                {/* Corner architectural registration ticks */}
                <svg width={cardW - 24} height={cardH - 24} viewBox={`0 0 ${cardW - 24} ${cardH - 24}`} style={{position: 'absolute', inset: 0, pointerEvents: 'none'}}>
                  <g stroke={isFront ? 'rgba(255,248,236,0.72)' : 'rgba(255,248,236,0.28)'} strokeWidth={2.5} fill="none">
                    <path d="M 14 38 L 14 14 L 38 14" />
                    <path d={`M ${cardW - 62} 14 L ${cardW - 38} 14 L ${cardW - 38} 38`} />
                    <path d={`M 14 ${cardH - 62} L 14 ${cardH - 38} L 38 ${cardH - 38}`} />
                    <path d={`M ${cardW - 62} ${cardH - 38} L ${cardW - 38} ${cardH - 38} L ${cardW - 38} ${cardH - 62}`} />
                  </g>
                </svg>
              </div>
            </div>
          );
        })}
      </div>

      {/* Synchronized Centered Caption Console aligned tightly below active frame */}
      {activeItem && (
        <MaterialCard
          frame={frame}
          at={startFrame + 4}
          outAt={endFrame - 10}
          surface={activeItem.surface ?? 'ivory'}
          style={{
            position: 'absolute',
            left: '50%',
            top: 734,
            width: 1080,
            height: 152,
            marginLeft: -540,
            padding: '24px 36px',
            display: 'flex',
            alignItems: 'center',
            gap: 28,
            zIndex: 42,
          }}
        >
          {(() => {
            const mat = MATERIAL_STYLES[activeItem.surface ?? 'ivory'];
            const iconName = activeItem.icon ?? inferRealEstateIcon(`${activeItem.tag} ${activeItem.title} ${activeItem.sub}`);
            const badgeColor = mat.isLight ? PALETTE.goldDeep : activeAccent;
            return (
              <>
                <div
                  style={{
                    width: 84,
                    height: 84,
                    borderRadius: 16,
                    background: mat.isLight ? 'rgba(24,22,20,0.08)' : 'rgba(246,223,170,0.12)',
                    ...explicitBorder(2, badgeColor),
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <RealEstateIcon name={iconName} size={46} color={mat.textMain} accent={badgeColor} />
                </div>
                <div style={{flex: 1, minWidth: 0}}>
                  <div style={{fontFamily: FONT_SERIF, fontSize: 44, color: mat.textMain, lineHeight: 1.16, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis'}}>
                    {activeItem.title}
                  </div>
                  <div style={{fontFamily: FONT_SANS, fontWeight: 700, fontSize: 28, color: mat.textSub, marginTop: 6, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis'}}>
                    {activeItem.sub}
                  </div>
                </div>
                <div style={{display: 'flex', flexDirection: 'column', alignItems: 'flex-end', flexShrink: 0}}>
                  <div style={{fontFamily: FONT_BLACK, fontSize: 26, color: mat.textSub}}>场景序号</div>
                  <div style={{fontFamily: FONT_BLACK, fontSize: 48, color: badgeColor, lineHeight: 1}}>
                    {String(activeIdx + 1).padStart(2, '0')}
                    <span style={{fontSize: 28, color: mat.textSub}}>/{String(items.length).padStart(2, '0')}</span>
                  </div>
                </div>
              </>
            );
          })()}
        </MaterialCard>
      )}
    </SceneTransitionRig>
  );
};

/* =====================================================================
 * 44. fanDeckShowcase — 3D 扇形展开实体相片卡组（赛道二）
 * ===================================================================== */
export const RenderFanDeckShowcase: React.FC<{scene: FanDeckShowcaseScene}> = ({scene}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const {startFrame, endFrame, props} = scene;
  const cards = props.cards.slice(0, 4);

  let activeIdx = 0;
  for (let i = 0; i < cards.length; i++) {
    if (frame >= cards[i].at) activeIdx = i;
  }
  const fanP = clamp01(spring({frame: Math.max(0, frame - startFrame - 2), fps, config: MOTION_PRESETS.appleSpring}));
  const angles = cards.length === 3 ? [-12, 0, 12] : [-14, -4.5, 5.5, 14.5];
  const offsetsX = cards.length === 3 ? [-130, 0, 130] : [-165, -55, 55, 165];
  const offsetsY = cards.length === 3 ? [28, 0, 28] : [36, 8, 12, 42];

  return (
    <SceneTransitionRig
      startFrame={startFrame}
      endFrame={endFrame}
      inTransition={scene.inTransition}
      outTransition={scene.outTransition}
      impacts={scene.impacts}
    >
      <FullBleedVisual backdrop={scene.backdrop ?? {src: 'ambient:duskGold', kind: 'mg'}} startFrame={startFrame} endFrame={endFrame} />
      <EditorialHeadline
        frame={frame}
        at={startFrame + 2}
        outAt={endFrame - 10}
        kicker={props.kicker}
        title={props.title}
        accentWord={props.accentWord}
        accentColor={PALETTE.goldBright}
        x={110}
        y={96}
        fontSize={58}
      />

      {/* Left 3D Fan Deck Stage (exact height aligned with right panel) */}
      <div
        style={{
          position: 'absolute',
          left: 96,
          top: 262,
          width: 960,
          height: 616,
          perspective: 1400,
          zIndex: 36,
        }}
      >
        {/* Ground shadow anchor */}
        <div
          style={{
            position: 'absolute',
            left: 110,
            right: 110,
            bottom: 24,
            height: 44,
            borderRadius: '50%',
            background: 'radial-gradient(ellipse at center, rgba(0,0,0,0.62) 0%, rgba(0,0,0,0) 74%)',
          }}
        />
        {cards.map((card, idx) => {
          const isActive = idx === activeIdx;
          const activeP = isActive
            ? clamp01(spring({frame: Math.max(0, frame - card.at), fps, config: MOTION_PRESETS.appleSpring}))
            : 0;
          const baseRot = (angles[idx] ?? 0) * fanP;
          const baseX = (offsetsX[idx] ?? 0) * fanP;
          const baseY = (offsetsY[idx] ?? 0) * fanP;
          const rot = lerp(baseRot, 0, activeP);
          const tx = lerp(baseX, 0, activeP);
          const ty = lerp(baseY, -28, activeP);
          const scale = lerp(0.88, 1.04, activeP);
          const accent = resolveToneColor(card.tone ?? 'gold');

          return (
            <div
              key={idx}
              style={{
                position: 'absolute',
                left: '50%',
                top: 46,
                width: 470,
                height: 516,
                marginLeft: -235,
                borderRadius: 16,
                padding: '16px 16px 22px',
                background: isActive
                  ? 'linear-gradient(170deg, #FBF6EC 0%, #ECE2CF 100%)'
                  : 'linear-gradient(170deg, #D9CEBA 0%, #BFB29B 100%)',
                ...explicitBorder(isActive ? 2.5 : 1.5, isActive ? accent : 'rgba(24,22,20,0.28)'),
                boxShadow: isActive
                  ? '0 32px 68px rgba(0,0,0,0.62), 0 0 28px rgba(246,223,170,0.24)'
                  : '0 18px 36px rgba(0,0,0,0.42)',
                transform: `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, ${(isActive ? 60 : -idx * 8).toFixed(0)}px) rotate(${rot.toFixed(2)}deg) scale(${scale.toFixed(4)})`,
                transformOrigin: '50% 92%',
                zIndex: isActive ? 50 : 20 + idx,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              {/* Metallic top brass binder clip */}
              <div
                style={{
                  position: 'absolute',
                  left: '50%',
                  top: -12,
                  width: 82,
                  height: 22,
                  marginLeft: -41,
                  borderRadius: 6,
                  background: 'linear-gradient(180deg, #F6DFAA 0%, #A97C2D 100%)',
                  ...explicitBorder(1.5, '#6C4A12'),
                  boxShadow: '0 4px 10px rgba(0,0,0,0.35)',
                }}
              />
              <div style={{width: '100%', height: 356, borderRadius: 10, overflow: 'hidden', position: 'relative', ...explicitBorder(1.5, 'rgba(24,22,20,0.20)')}}>
                {renderCardImage(card.image, '#2A221B', {
                  filter: isActive ? 'brightness(1.02) contrast(1.06)' : 'brightness(0.76) saturate(0.78)',
                  transform: isActive ? `scale(${lerp(1.0, 1.06, clamp01((frame - card.at) / 80)).toFixed(4)})` : 'scale(1)',
                })}
                <div
                  style={{
                    position: 'absolute',
                    left: 16,
                    top: 14,
                    padding: '4px 14px',
                    borderRadius: 5,
                    background: isActive ? accent : 'rgba(18,15,12,0.82)',
                    fontFamily: FONT_BLACK,
                    fontSize: 26,
                    color: isActive ? '#181614' : '#FFFBF2',
                  }}
                >
                  {card.num}
                </div>
                {card.badge && (
                  <div
                    style={{
                      position: 'absolute',
                      right: 16,
                      bottom: 14,
                      padding: '5px 14px',
                      borderRadius: 5,
                      background: 'rgba(18,15,12,0.84)',
                      ...explicitBorder(1.5, accent),
                      fontFamily: FONT_BLACK,
                      fontSize: 24,
                      color: accent,
                    }}
                  >
                    {card.badge}
                  </div>
                )}
              </div>

              <div style={{padding: '14px 8px 0', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12}}>
                <div style={{minWidth: 0}}>
                  <div style={{fontFamily: FONT_SERIF, fontSize: 34, color: PALETTE.ink, lineHeight: 1.15, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis'}}>
                    {card.title}
                  </div>
                  <div style={{fontFamily: FONT_SANS, fontWeight: 700, fontSize: 24, color: PALETTE.inkSoft, marginTop: 4, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis'}}>
                    {card.sub}
                  </div>
                </div>
                <RealEstateIcon
                  name={card.icon ?? inferRealEstateIcon(`${card.title} ${card.sub}`)}
                  size={34}
                  color={PALETTE.ink}
                  accent={PALETTE.goldDeep}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Right synchronized structured card index (exact height match: top 262, height 616) */}
      <div
        style={{
          position: 'absolute',
          left: 1094,
          right: 110,
          top: 262,
          height: 616,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          gap: 16,
          zIndex: 38,
        }}
      >
        <div style={{display: 'flex', flexDirection: 'column', gap: 14, flex: 1}}>
          {cards.map((card, idx) => {
            const isActive = idx === activeIdx;
            const accent = resolveToneColor(card.tone ?? 'gold');
            const surface = isActive ? (card.surface ?? 'ivory') : 'obsidian';
            const mat = MATERIAL_STYLES[surface];
            const prog = isActive ? easeOutQuart(clamp01((frame - card.at) / 28)) : 0;

            return (
              <div
                key={idx}
                style={{
                  flex: 1,
                  borderRadius: 14,
                  background: mat.bg,
                  borderTopWidth: isActive ? 2 : 1,
                  borderRightWidth: isActive ? 2 : 1,
                  borderBottomWidth: isActive ? 2 : 1,
                  borderLeftWidth: isActive ? 6 : 2,
                  borderTopStyle: 'solid',
                  borderRightStyle: 'solid',
                  borderBottomStyle: 'solid',
                  borderLeftStyle: 'solid',
                  borderTopColor: isActive ? accent : 'rgba(246,223,170,0.20)',
                  borderRightColor: isActive ? accent : 'rgba(246,223,170,0.20)',
                  borderBottomColor: isActive ? accent : 'rgba(246,223,170,0.20)',
                  borderLeftColor: isActive ? accent : 'rgba(246,223,170,0.34)',
                  boxShadow: isActive ? '0 18px 40px rgba(0,0,0,0.44)' : 'none',
                  padding: '16px 26px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 20,
                  position: 'relative',
                  overflow: 'hidden',
                  opacity: isActive ? 1 : 0.72,
                }}
              >
                <div
                  style={{
                    width: 60,
                    height: 60,
                    borderRadius: 12,
                    background: isActive ? (mat.isLight ? 'rgba(24,22,20,0.08)' : 'rgba(246,223,170,0.14)') : 'rgba(255,255,255,0.06)',
                    ...explicitBorder(1.5, isActive ? (mat.isLight ? PALETTE.goldDeep : accent) : 'rgba(255,255,255,0.18)'),
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <RealEstateIcon
                    name={card.icon ?? inferRealEstateIcon(`${card.title} ${card.sub}`)}
                    size={32}
                    color={mat.textMain}
                    accent={mat.isLight ? PALETTE.goldDeep : accent}
                  />
                </div>
                <div style={{flex: 1, minWidth: 0}}>
                  <div style={{fontFamily: FONT_SERIF, fontSize: 34, color: mat.textMain, lineHeight: 1.16, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis'}}>
                    {card.title}
                  </div>
                  <div style={{fontFamily: FONT_SANS, fontWeight: 700, fontSize: 26, color: mat.textSub, marginTop: 4, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis'}}>
                    {card.sub}
                  </div>
                </div>
                <div style={{fontFamily: FONT_BLACK, fontSize: 28, color: mat.isLight ? PALETTE.goldDeep : accent, flexShrink: 0}}>
                  {card.num}
                </div>
                {isActive && (
                  <div style={{position: 'absolute', left: 0, bottom: 0, height: 4, width: `${(prog * 100).toFixed(1)}%`, background: accent}} />
                )}
              </div>
            );
          })}
        </div>

        {props.summaryCard && (
          <MaterialCard
            frame={frame}
            at={props.summaryCard.at}
            surface={props.summaryCard.surface ?? 'jade'}
            style={{padding: '18px 28px', flexShrink: 0}}
          >
            <div style={{fontFamily: FONT_SERIF, fontSize: 32, color: PALETTE.white}}>{props.summaryCard.title}</div>
            <div style={{fontFamily: FONT_SANS, fontWeight: 700, fontSize: 26, color: PALETTE.jadeSoft, marginTop: 4}}>{props.summaryCard.sub}</div>
          </MaterialCard>
        )}
      </div>
    </SceneTransitionRig>
  );
};
