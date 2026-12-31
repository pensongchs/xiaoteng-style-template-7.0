import React from 'react';
import {spring, useCurrentFrame, useVideoConfig} from 'remotion';
import type {
  AreaEfficiencyBreakdownScene,
  BuildingElevationLabScene,
  CommuteTimeVsSpaceScene,
  CostLayerWalletScene,
  DistrictRadiusRadarScene,
  DonutBreakdownChartScene,
  GroupedBarCompare3DScene,
  HousingLifecycleCurveScene,
  InspectionChecklistBoardScene,
  NegotiationPriceLadderScene,
  RadarScoreDuelScene,
  RadialMythFlipScene,
  SunlightSpacingLabScene,
  WindAcousticFlowScene,
} from '../types/episode';
import {RealEstateIcon, RealEstateSvgIcon, inferRealEstateIcon} from '../components/RealEstateIcons';
import {
  ArchPlate,
  EditorialHeadline,
  EditorialStamp,
  FONT_BLACK,
  FONT_SANS,
  FONT_SERIF,
  FullBleedVisual,
  MATERIAL_STYLES,
  MOTION_PRESETS,
  MaterialCard,
  PALETTE,
  RECESSED_WELL_STYLE,
  SceneTransitionRig,
  clamp01,
  easeInOutCubic,
  easeOutCubic,
  easeOutQuart,
  explicitBorder,
  lerp,
  resolveToneColor,
} from '../components/DesignSystem';

/* =====================================================================
 * 31. buildingElevationLab — 楼栋立面与楼层选筹剖面 MG（赛道三）
 * ===================================================================== */
export const RenderBuildingElevationLab: React.FC<{scene: BuildingElevationLabScene}> = ({scene}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const {startFrame, endFrame, props} = scene;
  const defaultFloors = [
    {id: 'top', label: '顶层', sub: '隔热防水'},
    {id: 'f24', label: '24F', sub: '视野开阔'},
    {id: 'golden', label: '18F', sub: '采光黄金'},
    {id: 'equipment', label: '设备层', sub: '水泵机电'},
    {id: 'f10', label: '10F', sub: '噪声过渡'},
    {id: 'waist', label: '腰线层', sub: '外挑凸檐'},
    {id: 'bottom', label: '1F 底层', sub: '院落返潮'},
  ];
  const floors = (props.floors ?? defaultFloors).slice(0, 8);
  const hlP = frame >= props.highlightAt ? clamp01(spring({frame: frame - props.highlightAt, fps, config: MOTION_PRESETS.appleSpring})) : 0;
  const elevY = ((Math.sin((frame - startFrame) * 0.055) + 1) / 2);
  const pulse = ((frame - startFrame) * 0.032) % 1;
  const targetIdx = floors.findIndex((f) => f.id === props.mode);

  const fH = 66;
  const bX = 110;
  const bY = 58;
  const bW = 470;
  const totalBH = floors.length * fH;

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
        accentColor={props.mode === 'golden' ? PALETTE.jadeBright : PALETTE.vermilionBright}
        x={110}
        y={100}
        fontSize={58}
      />

      {props.badge && (
        <div style={{position: 'absolute', right: 110, top: 118, zIndex: 38}}>
          <ArchPlate frame={frame} at={startFrame + 4} text={props.badge} surface="obsidian" accent={PALETTE.goldBright} fontSize={28} />
        </div>
      )}

      {/* Left 2.5D Elevation Cross-Section */}
      <MaterialCard
        frame={frame}
        at={startFrame + 4}
        outAt={endFrame - 10}
        surface="obsidian"
        style={{position: 'absolute', left: 110, top: 264, width: 780, height: 616, padding: '20px', zIndex: 36}}
      >
        <svg width={740} height={576} viewBox="0 0 740 576" style={{display: 'block'}}>
          {/* Ground datum & landscaping */}
          <rect x={24} y={bY + totalBH + 16} width={692} height={14} rx={4} fill="rgba(246,223,170,0.12)" />
          <line x1={24} y1={bY + totalBH + 16} x2={716} y2={bY + totalBH + 16} stroke="rgba(246,223,170,0.52)" strokeWidth={3} />
          {/* Rooftop core penthouse & parapet */}
          <rect x={bX + bW - 154} y={bY - 38} width={128} height={38} rx={4} fill="#2B241E" stroke="rgba(246,223,170,0.40)" strokeWidth={2} />
          <rect x={bX + 24} y={bY - 22} width={140} height={16} rx={3} fill="#251F19" stroke="rgba(246,223,170,0.28)" strokeWidth={1.5} />
          <rect x={bX - 10} y={bY - 8} width={bW + 20} height={totalBH + 18} rx={10} fill="#161310" stroke="rgba(246,223,170,0.34)" strokeWidth={2} />

          {/* Architectural trees flanking building base */}
          {[56, 672].map((tx, idx) => (
            <g key={idx} opacity={0.82}>
              <line x1={tx} y1={bY + totalBH + 16} x2={tx} y2={bY + totalBH - 28} stroke="#8B6F47" strokeWidth={5} />
              <circle cx={tx} cy={bY + totalBH - 38} r={22} fill="rgba(26,133,101,0.48)" stroke="#34D399" strokeWidth={1.5} />
            </g>
          ))}

          {/* Elevator Shaft, Cables & Moving Car */}
          <rect x={bX + bW - 78} y={bY + 4} width={60} height={totalBH - 8} rx={4} fill="rgba(246,223,170,0.06)" stroke="rgba(246,223,170,0.28)" strokeWidth={1.5} strokeDasharray="6 5" />
          <line x1={bX + bW - 55} y1={bY + 4} x2={bX + bW - 55} y2={bY + 10 + elevY * (totalBH - 58)} stroke="rgba(246,223,170,0.42)" strokeWidth={1.5} />
          <line x1={bX + bW - 41} y1={bY + 4} x2={bX + bW - 41} y2={bY + 10 + elevY * (totalBH - 58)} stroke="rgba(246,223,170,0.42)" strokeWidth={1.5} />
          <rect
            x={bX + bW - 69}
            y={bY + 10 + elevY * (totalBH - 58)}
            width={42}
            height={38}
            rx={6}
            fill={PALETTE.gold}
            stroke="#FFF5D6"
            strokeWidth={1.5}
          />
          <line x1={bX + bW - 48} y1={bY + 16 + elevY * (totalBH - 58)} x2={bX + bW - 48} y2={bY + 42 + elevY * (totalBH - 58)} stroke="#5A4014" strokeWidth={1.5} />

          {/* Floor Stacks with Architectural Window Matrices & Balconies */}
          {floors.map((fl, i) => {
            const y = bY + i * fH;
            const isTarget = fl.id === props.mode;
            const isAdj = props.mode === 'equipment' && targetIdx >= 0 && Math.abs(i - targetIdx) === 1;
            const fill = isTarget
              ? props.mode === 'golden'
                ? `rgba(26,133,101,${(0.32 + 0.54 * hlP).toFixed(2)})`
                : `rgba(199,59,46,${(0.28 + 0.54 * hlP).toFixed(2)})`
              : isAdj
                ? `rgba(229,180,84,${(0.14 + 0.28 * hlP).toFixed(2)})`
                : 'rgba(255,248,236,0.06)';
            const stroke = isTarget
              ? props.mode === 'golden'
                ? PALETTE.jadeStrong
                : PALETTE.vermilionStrong
              : isAdj
                ? PALETTE.gold
                : 'rgba(255,248,236,0.18)';

            return (
              <g key={fl.id}>
                <rect x={bX + 8} y={y + 4} width={bW - 96} height={fH - 8} rx={6} fill={fill} stroke={stroke} strokeWidth={isTarget ? 3 : 1.5} />
                {/* Subtle balcony slab overhang */}
                <line x1={bX - 6} y1={y + fH - 5} x2={bX + 14} y2={y + fH - 5} stroke={isTarget ? stroke : 'rgba(246,223,170,0.34)'} strokeWidth={3} strokeLinecap="round" />

                {/* 3 Illuminated Architectural Window Panes on right side of floor */}
                {[0, 1, 2].map((wIdx) => {
                  const lit = isTarget || (i + wIdx) % 2 === 0;
                  const wx = bX + 276 + wIdx * 32;
                  return (
                    <rect
                      key={wIdx}
                      x={wx}
                      y={y + 18}
                      width={22}
                      height={fH - 36}
                      rx={3}
                      fill={
                        isTarget
                          ? props.mode === 'golden'
                            ? 'rgba(150,232,202,0.58)'
                            : 'rgba(255,214,207,0.44)'
                          : lit
                            ? 'rgba(246,223,170,0.30)'
                            : 'rgba(255,255,255,0.07)'
                      }
                      stroke="rgba(255,251,242,0.24)"
                      strokeWidth={1}
                    />
                  );
                })}

                <text
                  x={bX + 26}
                  y={y + fH * 0.63}
                  fill={isTarget ? '#FFFBF2' : isAdj ? PALETTE.goldBright : 'rgba(255,248,236,0.68)'}
                  fontFamily={FONT_BLACK}
                  fontSize={27}
                >
                  {fl.label}
                </text>
                {fl.sub && (
                  <text
                    x={bX + 144}
                    y={y + fH * 0.62}
                    fill={isTarget ? '#FFEED8' : 'rgba(255,248,236,0.50)'}
                    fontFamily={FONT_SANS}
                    fontWeight={700}
                    fontSize={22}
                  >
                    {fl.sub}
                  </text>
                )}

                {/* Mode-specific physics graphic */}
                {isTarget && props.mode === 'equipment' && (
                  <g opacity={hlP}>
                    {[0, 0.5].map((off, k) => {
                      const u = (pulse + off) % 1;
                      return (
                        <ellipse
                          key={k}
                          cx={bX + 195}
                          cy={y + fH / 2}
                          rx={44 + u * 165}
                          ry={16 + u * 64}
                          fill="none"
                          stroke={PALETTE.vermilionBright}
                          strokeWidth={2.5}
                          opacity={(1 - u) * 0.85}
                        />
                      );
                    })}
                  </g>
                )}

                {isTarget && props.mode === 'waist' && (
                  <g opacity={hlP}>
                    <rect x={bX - 30} y={y + fH - 10} width={bW + 60} height={12} rx={3} fill={PALETTE.gold} />
                    <rect x={bX - 24} y={y + fH - 22} width={34} height={12} rx={5} fill="rgba(103,212,224,0.68)" />
                    <rect x={bX + bW - 8} y={y + fH - 22} width={34} height={12} rx={5} fill="rgba(103,212,224,0.68)" />
                  </g>
                )}

                {isTarget && props.mode === 'golden' && (
                  <g opacity={hlP}>
                    <rect x={bX + bW + 14} y={y + 10} width={108} height={fH - 20} rx={6} fill="rgba(26,133,101,0.28)" stroke={PALETTE.jadeStrong} strokeWidth={2} />
                    <text x={bX + bW + 68} y={y + fH * 0.62} textAnchor="middle" fill={PALETTE.jadeBright} fontFamily={FONT_BLACK} fontSize={26}>
                      优选
                    </text>
                  </g>
                )}

                {isTarget && props.mode === 'top' && (
                  <g opacity={hlP}>
                    <rect x={bX + 8} y={y - 10} width={bW - 98} height={10} rx={3} fill={PALETTE.amberBright} />
                    <line x1={bX + 36} y1={y - 26} x2={bX + 36} y2={y - 10} stroke={PALETTE.amberBright} strokeWidth={3} opacity={0.7} />
                    <line x1={bX + 126} y1={y - 32} x2={bX + 126} y2={y - 10} stroke={PALETTE.amberBright} strokeWidth={3} opacity={0.7} />
                    <line x1={bX + 216} y1={y - 26} x2={bX + 216} y2={y - 10} stroke={PALETTE.amberBright} strokeWidth={3} opacity={0.7} />
                  </g>
                )}

                {isTarget && props.mode === 'bottom' && (
                  <g opacity={hlP}>
                    <rect x={bX + 10} y={y + fH - 14} width={bW - 102} height={12} rx={3} fill="rgba(103,212,224,0.34)" />
                  </g>
                )}
              </g>
            );
          })}

          {/* Right callout tag for elevator shaft */}
          <text x={bX + bW - 48} y={bY + totalBH + 44} textAnchor="middle" fill={PALETTE.goldBright} fontFamily={FONT_SANS} fontWeight={700} fontSize={24}>
            电梯井
          </text>
        </svg>
      </MaterialCard>

      {/* Right stacked insight cards — strictly height-aligned with left elevation */}
      <div style={{position: 'absolute', left: 928, right: 110, top: 264, height: 616, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 20, zIndex: 36}}>
        {props.notes.slice(0, 3).map((n, idx) => {
          const surface = n.surface ?? (idx === 0 ? 'ivory' : idx === 1 ? 'bronze' : 'vermilion');
          const mat = MATERIAL_STYLES[surface];
          const accent = resolveToneColor(n.tone ?? 'gold', !mat.isLight);
          const iconName = n.icon ?? inferRealEstateIcon(`${n.title} ${n.sub}`, idx === 0 ? 'building' : idx === 1 ? 'elevator' : 'shield');
          return (
            <MaterialCard key={idx} frame={frame} at={n.at} outAt={endFrame - 10} surface={surface} style={{flex: 1, padding: '24px 32px', display: 'flex', alignItems: 'center', gap: 24}}>
              <div
                style={{
                  width: 74,
                  height: 74,
                  borderRadius: 16,
                  background: mat.isLight ? 'rgba(24,22,20,0.08)' : 'rgba(255,248,236,0.09)',
                  ...explicitBorder(1.5, accent),
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <RealEstateIcon name={iconName} size={40} color={mat.textMain} accent={accent} />
              </div>
              <div style={{flex: 1, minWidth: 0}}>
                <div style={{fontFamily: FONT_SERIF, fontSize: 40, color: mat.textMain, lineHeight: 1.15}}>{n.title}</div>
                <div style={{fontFamily: FONT_SANS, fontWeight: 700, fontSize: 28, color: mat.textSub, marginTop: 8, lineHeight: 1.35}}>
                  {n.sub}
                </div>
              </div>
            </MaterialCard>
          );
        })}
      </div>

      {props.stamp && (
        <EditorialStamp
          frame={frame}
          at={props.stamp.at}
          outAt={endFrame - 10}
          x={props.badge ? 1270 : 1520}
          y={148}
          text={props.stamp.text}
          variant={props.stamp.variant ?? 'vermilion'}
          size="md"
          tiltDeg={-4}
        />
      )}
    </SceneTransitionRig>
  );
};

/* =====================================================================
 * 32. sunlightSpacingLab — 楼间距与冬至日照采光模拟 MG（赛道三）
 * ===================================================================== */
export const RenderSunlightSpacingLab: React.FC<{scene: SunlightSpacingLabScene}> = ({scene}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const {startFrame, endFrame, props} = scene;
  const riseP = frame >= props.riseAt ? clamp01(spring({frame: frame - props.riseAt, fps, config: MOTION_PRESETS.appleSpring})) : 0;
  const angleDeg = props.angleDeg ?? 28;
  const rad = (angleDeg * Math.PI) / 180;
  const tanA = Math.tan(rad);

  const groundY = 468;
  const frontX = 160;
  const frontW = 190;
  const frontH = Math.round(lerp(150, 290, riseP));
  const frontTopY = groundY - frontH;
  const targetX = 690;
  const targetW = 200;
  const targetH = 340;
  const targetTopY = groundY - targetH;

  // Shadow height cast on target building front face
  const spacingPx = targetX - (frontX + frontW);
  const shadowRise = Math.max(0, frontH - spacingPx * tanA);
  const shadowLineY = groundY - shadowRise;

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
        accentColor={PALETTE.amberBright}
        x={110}
        y={100}
        fontSize={58}
      />

      {/* Main sunlit optical stage */}
      <MaterialCard
        frame={frame}
        at={startFrame + 4}
        outAt={endFrame - 10}
        surface="obsidian"
        style={{position: 'absolute', left: 110, top: 262, width: 1090, height: 616, padding: '24px 28px', zIndex: 36}}
      >
        <svg width={1034} height={568} viewBox="0 0 1034 568" style={{display: 'block'}}>
          <defs>
            <linearGradient id="xt7-sunBeam" gradientUnits="userSpaceOnUse" x1="40" y1="30" x2="900" y2="450">
              <stop offset="0%" stopColor="#FFE8A3" stopOpacity="0.48" />
              <stop offset="65%" stopColor="#F6C96E" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#F6C96E" stopOpacity="0.03" />
            </linearGradient>
            <radialGradient id="xt7-sunCore" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFF7D6" stopOpacity="1" />
              <stop offset="55%" stopColor="#F7C266" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#F7C266" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Soft volumetric God-Rays polygon (NO crude arrows!) */}
          <polygon
            points={`82,76 ${targetX + 20},${targetTopY} ${targetX},${shadowLineY} ${frontX + frontW},${frontTopY}`}
            fill="url(#xt7-sunBeam)"
          />
          <polygon
            points={`82,76 210,12 ${targetX + 40},${targetTopY + 12} ${frontX + 20},${frontTopY - 22}`}
            fill="url(#xt7-sunBeam)"
            opacity={0.55}
          />

          {/* Sun disk & halo */}
          <circle cx={96} cy={78} r={58} fill="url(#xt7-sunCore)" />
          <circle cx={96} cy={78} r={22} fill="#FFF7D6" />
          <text x={96} y={148} textAnchor="middle" fill={PALETTE.goldBright} fontFamily={FONT_BLACK} fontSize={24}>
            冬至 {angleDeg}°
          </text>

          {/* Floating light motes inside beam */}
          {[0, 1, 2, 3, 4].map((i) => {
            const p = ((frame * 0.014 + i * 0.21) % 1);
            const mx = lerp(130, targetX - 30, p);
            const my = lerp(90 + i * 12, frontTopY + (i % 2) * 32, p);
            return <circle key={i} cx={mx} cy={my} r={3.5} fill="#FFF5CE" opacity={Math.sin(p * Math.PI) * 0.72} />;
          })}

          {/* Shadow polygon cast by front building */}
          <polygon
            points={`${frontX + frontW},${frontTopY} ${targetX},${shadowLineY} ${targetX},${groundY} ${frontX + frontW},${groundY}`}
            fill="rgba(8,9,12,0.72)"
          />

          {/* Ground datum & central courtyard landscape */}
          <rect x={30} y={groundY} width={974} height={16} rx={4} fill="rgba(246,223,170,0.10)" />
          <line x1={30} y1={groundY} x2={1004} y2={groundY} stroke="rgba(246,223,170,0.52)" strokeWidth={3} />
          {[430, 505, 585].map((tx, idx) => (
            <g key={idx} opacity={0.85}>
              <line x1={tx} y1={groundY} x2={tx} y2={groundY - (idx === 1 ? 42 : 30)} stroke="#8C6F47" strokeWidth={5} />
              <circle cx={tx} cy={groundY - (idx === 1 ? 52 : 38)} r={idx === 1 ? 24 : 18} fill="rgba(26,133,101,0.52)" stroke="#34D399" strokeWidth={1.5} />
            </g>
          ))}

          {/* Sun elevation protractor arc */}
          <path
            d={`M ${targetX} ${groundY} L ${targetX - 180} ${groundY}`}
            stroke="rgba(246,223,170,0.34)"
            strokeWidth={1.5}
            strokeDasharray="6 6"
          />
          <path
            d={`M ${targetX - 120} ${groundY} A 120 120 0 0 1 ${targetX - Math.round(120 * Math.cos(rad))} ${groundY - Math.round(120 * Math.sin(rad))}`}
            fill="none"
            stroke={PALETTE.amberBright}
            strokeWidth={2.5}
          />
          <text x={targetX - 146} y={groundY - 22} textAnchor="end" fill={PALETTE.amberBright} fontFamily={FONT_BLACK} fontSize={22}>
            {angleDeg}°
          </text>

          {/* Front blocking tower with architectural windows & parapet */}
          <rect x={frontX - 6} y={frontTopY - 12} width={frontW + 12} height={14} rx={3} fill="#362E26" stroke="rgba(246,223,170,0.36)" strokeWidth={1.5} />
          <rect x={frontX} y={frontTopY} width={frontW} height={frontH} rx={6} fill="#2A241E" stroke="rgba(246,223,170,0.44)" strokeWidth={2} />
          {Array.from({length: Math.max(2, Math.floor(frontH / 46))}).map((_, r) => (
            <g key={r}>
              {[0, 1, 2].map((c) => (
                <rect
                  key={c}
                  x={frontX + 22 + c * 52}
                  y={frontTopY + 18 + r * 44}
                  width={36}
                  height={24}
                  rx={3}
                  fill={(r + c) % 2 === 0 ? 'rgba(246,223,170,0.22)' : 'rgba(255,255,255,0.07)'}
                  stroke="rgba(246,223,170,0.18)"
                  strokeWidth={1}
                />
              ))}
            </g>
          ))}
          <rect x={frontX + 28} y={frontTopY + frontH - 58} width={frontW - 56} height={42} rx={6} fill="rgba(18,15,12,0.82)" stroke="rgba(246,223,170,0.38)" strokeWidth={1.5} />
          <text x={frontX + frontW / 2} y={frontTopY + frontH - 28} textAnchor="middle" fill="#EAE0CE" fontFamily={FONT_BLACK} fontSize={26}>
            前排楼
          </text>

          {/* Target tower: sunlit upper vs shaded lower with floor windows */}
          <rect x={targetX - 6} y={targetTopY - 12} width={targetW + 12} height={14} rx={3} fill="#2A2C27" stroke="rgba(246,223,170,0.36)" strokeWidth={1.5} />
          <rect x={targetX} y={targetTopY} width={targetW} height={targetH} rx={6} fill="#1E201D" stroke="rgba(246,223,170,0.38)" strokeWidth={2} />
          {/* Lit upper zone */}
          <rect x={targetX + 6} y={targetTopY + 6} width={targetW - 12} height={Math.max(0, shadowLineY - targetTopY - 8)} rx={4} fill="rgba(52,211,153,0.32)" stroke={PALETTE.jadeStrong} strokeWidth={2} />
          {/* Shaded lower zone */}
          {shadowRise > 12 && (
            <rect x={targetX + 6} y={shadowLineY + 2} width={targetW - 12} height={Math.max(0, groundY - shadowLineY - 8)} rx={4} fill="rgba(229,72,58,0.36)" stroke={PALETTE.vermilionStrong} strokeWidth={2} />
          )}

          {/* Floor ribs & illuminated panes on target tower */}
          {Array.from({length: 6}).map((_, i) => {
            const fy = targetTopY + ((i + 1) * targetH) / 7;
            const isLit = fy < shadowLineY;
            return (
              <g key={i}>
                <line x1={targetX + 12} y1={fy} x2={targetX + targetW - 12} y2={fy} stroke="rgba(255,255,255,0.18)" strokeWidth={1.5} />
                {[0, 1, 2].map((c) => (
                  <rect
                    key={c}
                    x={targetX + 24 + c * 54}
                    y={fy - 32}
                    width={38}
                    height={20}
                    rx={3}
                    fill={isLit ? 'rgba(255,245,206,0.44)' : 'rgba(255,255,255,0.08)'}
                  />
                ))}
              </g>
            );
          })}

          {/* Zone callout labels */}
          <text x={targetX + targetW / 2} y={targetTopY + 46} textAnchor="middle" fill={PALETTE.jadeBright} fontFamily={FONT_BLACK} fontSize={26}>
            {props.litLabel ?? '采光通透区'}
          </text>
          {shadowRise > 54 && (
            <text x={targetX + targetW / 2} y={groundY - 26} textAnchor="middle" fill={PALETTE.vermilionBright} fontFamily={FONT_BLACK} fontSize={26}>
              {props.blockedLabel ?? '日照受阻区'}
            </text>
          )}

          {/* Spacing ruler at bottom */}
          <line x1={frontX + frontW} y1={groundY + 42} x2={targetX} y2={groundY + 42} stroke={PALETTE.goldBright} strokeWidth={2.5} />
          <line x1={frontX + frontW} y1={groundY + 28} x2={frontX + frontW} y2={groundY + 56} stroke={PALETTE.goldBright} strokeWidth={2.5} />
          <line x1={targetX} y1={groundY + 28} x2={targetX} y2={groundY + 56} stroke={PALETTE.goldBright} strokeWidth={2.5} />
          <text x={(frontX + frontW + targetX) / 2} y={groundY + 76} textAnchor="middle" fill={PALETTE.goldBright} fontFamily={FONT_BLACK} fontSize={28}>
            {props.spacingLabel}
          </text>
        </svg>
      </MaterialCard>

      {/* Right ratio & notes column */}
      <div style={{position: 'absolute', left: 1236, right: 110, top: 262, height: 616, display: 'flex', flexDirection: 'column', gap: 22, zIndex: 36}}>
        {props.ratioLabel && (
          <MaterialCard frame={frame} at={startFrame + 8} surface="ivory" style={{padding: '24px 30px', textAlign: 'center', flexShrink: 0}}>
            <div style={{fontFamily: FONT_SANS, fontWeight: 700, fontSize: 28, color: PALETTE.inkSoft}}>楼间距参考比例</div>
            <div style={{fontFamily: FONT_BLACK, fontSize: 60, color: PALETTE.vermilion, marginTop: 6, lineHeight: 1.08}}>{props.ratioLabel}</div>
          </MaterialCard>
        )}
        <div style={{display: 'flex', flexDirection: 'column', gap: 18, flex: 1, justifyContent: 'space-between'}}>
          {props.notes.slice(0, 3).map((n, idx) => {
            const c = resolveToneColor(n.tone ?? 'gold');
            const iconName = inferRealEstateIcon(`${n.label} ${n.value}`, idx === 0 ? 'sun' : idx === 1 ? 'ruler' : 'building');
            return (
              <div
                key={idx}
                style={{
                  flex: 1,
                  padding: '20px 26px',
                  borderRadius: 12,
                  ...RECESSED_WELL_STYLE,
                  borderLeftWidth: 5,
                  borderLeftStyle: 'solid',
                  borderLeftColor: c,
                  opacity: easeOutQuart(clamp01((frame - n.at) / 12)),
                  display: 'flex',
                  alignItems: 'center',
                  gap: 20,
                }}
              >
                <div style={{width: 56, height: 56, borderRadius: 12, background: 'rgba(255,248,236,0.08)', ...explicitBorder(1.5, c), display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>
                  <RealEstateIcon name={iconName} size={30} color="#FFFBF2" accent={c} />
                </div>
                <div style={{minWidth: 0}}>
                  <div style={{fontFamily: FONT_SANS, fontWeight: 700, fontSize: 28, color: '#D8CFC0'}}>{n.label}</div>
                  <div style={{fontFamily: FONT_BLACK, fontSize: 38, color: c, marginTop: 4}}>{n.value}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </SceneTransitionRig>
  );
};

/* =====================================================================
 * 33. windAcousticFlow — 穿堂风 S 曲线丝带 / 声学隔音衰减 MG（赛道三）
 * ===================================================================== */
export const RenderWindAcousticFlow: React.FC<{scene: WindAcousticFlowScene}> = ({scene}) => {
  const frame = useCurrentFrame();
  const {startFrame, endFrame, props} = scene;
  const upP = easeOutQuart(clamp01((frame - props.upgradeAt) / 18));
  const waveT = (frame - startFrame) * 0.08;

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
        y={100}
        fontSize={58}
      />

      {props.mode === 'wind' ? (
        <div style={{position: 'absolute', left: 110, right: 110, top: 266, height: 548, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 36, zIndex: 36}}>
          {/* Left: Cross-ventilated Corner Unit with Interior Furniture & Silk Breeze Ribbons */}
          <MaterialCard frame={frame} at={startFrame + 4} surface="jade" style={{padding: '26px 34px', display: 'flex', flexDirection: 'column', gap: 14}}>
            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
              <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
                <RealEstateIcon name="wind" size={34} color={PALETTE.white} accent={PALETTE.jadeBright} />
                <span style={{fontFamily: FONT_SERIF, fontSize: 40, color: PALETTE.white}}>{props.leftLabel}</span>
              </div>
              <span style={{fontFamily: FONT_BLACK, fontSize: 28, color: PALETTE.jadeBright}}>{props.leftSub}</span>
            </div>
            <svg width={764} height={416} viewBox="0 0 764 416" style={{display: 'block'}}>
              {/* Architectural room backdrop & subtle parquet floor grid */}
              <rect x={60} y={44} width={644} height={316} rx={6} fill="rgba(10,20,17,0.62)" />
              <line x1={270} y1={44} x2={270} y2={176} stroke="rgba(217,208,192,0.34)" strokeWidth={6} />
              <line x1={270} y1={240} x2={270} y2={360} stroke="rgba(217,208,192,0.34)" strokeWidth={6} />
              {/* 90-degree interior door swing arc */}
              <path d="M 270 176 A 64 64 0 0 1 334 240" fill="none" stroke="rgba(246,223,170,0.42)" strokeWidth={1.8} strokeDasharray="4 4" />
              <line x1={270} y1={176} x2={334} y2={176} stroke="#F6DFAA" strokeWidth={2.5} />

              {/* Architectural Digest Minimalist Furniture: Bedroom */}
              <rect x={92} y={76} width={140} height={116} rx={8} fill="rgba(255,248,236,0.08)" stroke="rgba(246,223,170,0.32)" strokeWidth={1.8} />
              <rect x={106} y={84} width={50} height={24} rx={5} fill="rgba(246,223,170,0.22)" />
              <rect x={168} y={84} width={50} height={24} rx={5} fill="rgba(246,223,170,0.22)" />
              <text x={162} y={162} textAnchor="middle" fill="rgba(246,223,170,0.58)" fontFamily={FONT_SANS} fontWeight={700} fontSize={20}>主卧</text>

              {/* Dining table & chairs */}
              <rect x={544} y={86} width={118} height={68} rx={8} fill="rgba(255,248,236,0.08)" stroke="rgba(246,223,170,0.30)" strokeWidth={1.8} />
              <text x={603} y={128} textAnchor="middle" fill="rgba(246,223,170,0.58)" fontFamily={FONT_SANS} fontWeight={700} fontSize={20}>餐厅</text>

              {/* L-shaped sofa & coffee table in living room */}
              <path d="M 526 226 H 662 V 330 H 618 V 268 H 526 Z" fill="rgba(255,248,236,0.09)" stroke="rgba(246,223,170,0.34)" strokeWidth={1.8} />
              <rect x={538} y={286} width={64} height={36} rx={5} fill="rgba(246,223,170,0.16)" stroke="rgba(246,223,170,0.32)" strokeWidth={1.4} />
              <text x={592} y={252} textAnchor="middle" fill="rgba(246,223,170,0.58)" fontFamily={FONT_SANS} fontWeight={700} fontSize={20}>客厅</text>

              {/* Balcony potted plants */}
              <circle cx={102} cy={322} r={16} fill="rgba(52,211,153,0.42)" stroke="#34D399" strokeWidth={1.5} />
              <circle cx={138} cy={328} r={12} fill="rgba(52,211,153,0.32)" stroke="#34D399" strokeWidth={1.2} />

              {/* Thick outer structural walls with open north/south blue windows */}
              <line x1={60} y1={44} x2={264} y2={44} stroke="#E4DAC6" strokeWidth={14} />
              <line x1={504} y1={44} x2={704} y2={44} stroke="#E4DAC6" strokeWidth={14} />
              <line x1={264} y1={44} x2={504} y2={44} stroke="#67D4E0" strokeWidth={8} />
              <line x1={60} y1={360} x2={264} y2={360} stroke="#E4DAC6" strokeWidth={14} />
              <line x1={504} y1={360} x2={704} y2={360} stroke="#E4DAC6" strokeWidth={14} />
              <line x1={264} y1={360} x2={504} y2={360} stroke="#67D4E0" strokeWidth={8} />
              <line x1={60} y1={37} x2={60} y2={367} stroke="#E4DAC6" strokeWidth={14} />
              <line x1={704} y1={37} x2={704} y2={367} stroke="#E4DAC6" strokeWidth={14} />

              {/* 3 Silk S-Curve Breeze Ribbons flowing cleanly through windows (ZERO arrows!) */}
              {[0, 1, 2].map((idx) => {
                const bx = 314 + idx * 70;
                const shift = Math.sin(waveT + idx * 1.1) * 18;
                const d = `M ${bx} 398 C ${bx - 42 + shift} 285, ${bx + 42 - shift} 125, ${bx} 8`;
                return (
                  <g key={idx}>
                    <path d={d} fill="none" stroke="rgba(150,232,202,0.22)" strokeWidth={24} strokeLinecap="round" />
                    <path d={d} fill="none" stroke={PALETTE.jadeBright} strokeWidth={4.5} strokeLinecap="round" strokeDasharray="36 22" strokeDashoffset={-frame * 5.2 - idx * 24} />
                  </g>
                );
              })}
              <text x={384} y={24} textAnchor="middle" fill={PALETTE.tealBright} fontFamily={FONT_BLACK} fontSize={24}>北窗出风</text>
              <text x={384} y={404} textAnchor="middle" fill={PALETTE.tealBright} fontFamily={FONT_BLACK} fontSize={24}>南窗进风</text>
            </svg>
          </MaterialCard>

          {/* Right: Single-Aspect Middle Unit blocked by solid wall */}
          <MaterialCard frame={frame} at={props.upgradeAt} surface="vermilion" style={{padding: '26px 34px', display: 'flex', flexDirection: 'column', gap: 14}}>
            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
              <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
                <RealEstateIcon name="shield" size={34} color={PALETTE.white} accent={PALETTE.vermilionBright} />
                <span style={{fontFamily: FONT_SERIF, fontSize: 40, color: PALETTE.white}}>{props.rightLabel}</span>
              </div>
              <span style={{fontFamily: FONT_BLACK, fontSize: 28, color: PALETTE.vermilionBright}}>{props.rightSub}</span>
            </div>
            <svg width={764} height={416} viewBox="0 0 764 416" style={{display: 'block'}}>
              <rect x={60} y={44} width={644} height={316} rx={6} fill="rgba(26,12,11,0.62)" />
              {/* Furniture outlines inside blocked unit */}
              <rect x={92} y={76} width={140} height={116} rx={8} fill="rgba(255,248,236,0.06)" stroke="rgba(255,204,196,0.28)" strokeWidth={1.8} />
              <text x={162} y={142} textAnchor="middle" fill="rgba(255,204,196,0.52)" fontFamily={FONT_SANS} fontWeight={700} fontSize={20}>暗间/北墙</text>
              <path d="M 526 226 H 662 V 330 H 618 V 268 H 526 Z" fill="rgba(255,248,236,0.07)" stroke="rgba(255,204,196,0.28)" strokeWidth={1.8} />
              <rect x={538} y={286} width={64} height={36} rx={5} fill="rgba(255,204,196,0.12)" />
              <text x={592} y={252} textAnchor="middle" fill="rgba(255,204,196,0.52)" fontFamily={FONT_SANS} fontWeight={700} fontSize={20}>客厅</text>

              {/* Solid north wall — ZERO opening */}
              <line x1={60} y1={44} x2={704} y2={44} stroke="#E4DAC6" strokeWidth={18} />
              <line x1={60} y1={360} x2={264} y2={360} stroke="#E4DAC6" strokeWidth={14} />
              <line x1={504} y1={360} x2={704} y2={360} stroke="#E4DAC6" strokeWidth={14} />
              <line x1={264} y1={360} x2={504} y2={360} stroke="#67D4E0" strokeWidth={8} />
              <line x1={60} y1={37} x2={60} y2={367} stroke="#E4DAC6" strokeWidth={14} />
              <line x1={704} y1={37} x2={704} y2={367} stroke="#E4DAC6" strokeWidth={14} />

              {/* Silk breeze curls back and stalls inside */}
              {[0, 1].map((idx) => {
                const bx = 334 + idx * 100;
                const d = `M ${bx} 392 C ${bx - 28} 258, ${bx - 10} 126, ${bx + (idx === 0 ? -75 : 75)} 158 C ${bx + (idx === 0 ? -120 : 120)} 195, ${bx + (idx === 0 ? -65 : 65)} 275, ${bx} 266`;
                return <path key={idx} d={d} fill="none" stroke={PALETTE.vermilionBright} strokeWidth={5} strokeLinecap="round" opacity={0.82} strokeDasharray="24 18" strokeDashoffset={-frame * 2.5} />;
              })}
              {/* Clean blocked emblem */}
              <circle cx={384} cy={98} r={28} fill="rgba(199,59,46,0.92)" stroke="#FFD6CF" strokeWidth={2.5} />
              <text x={384} y={108} textAnchor="middle" fill="#FFFBF2" fontFamily={FONT_BLACK} fontSize={30}>✕</text>
              <text x={384} y={404} textAnchor="middle" fill={PALETTE.vermilionBright} fontFamily={FONT_BLACK} fontSize={24}>仅单面采光通风</text>
            </svg>
          </MaterialCard>
        </div>
      ) : (
        /* Acoustic Sound-Wave Insulation Mode */
        <MaterialCard
          frame={frame}
          at={startFrame + 4}
          surface="obsidian"
          style={{position: 'absolute', left: 110, right: 110, top: 274, height: 530, padding: '32px 44px', zIndex: 36}}
        >
          <svg width={1612} height={466} viewBox="0 0 1612 466" style={{display: 'block'}}>
            {/* Left road sound source */}
            <circle cx={140} cy={235} r={54} fill="rgba(199,59,46,0.28)" stroke={PALETTE.vermilionStrong} strokeWidth={3} />
            <text x={140} y={244} textAnchor="middle" fill="#FFFBF2" fontFamily={FONT_BLACK} fontSize={28}>路噪</text>
            {[0, 1, 2, 3].map((k) => {
              const p = ((frame * 0.028 + k * 0.25) % 1);
              const rx = lerp(195, 760, p);
              return (
                <path
                  key={k}
                  d={`M ${rx} ${235 - 70 - p * 85} A ${120 + p * 80} ${120 + p * 80} 0 0 1 ${rx} ${235 + 70 + p * 85}`}
                  fill="none"
                  stroke={PALETTE.vermilionBright}
                  strokeWidth={4}
                  opacity={(1 - p) * 0.85}
                />
              );
            })}

            {/* Center Window Barrier */}
            <rect x={776} y={40} width={upP > 0.3 ? 52 : 18} height={390} rx={6} fill={upP > 0.3 ? PALETTE.jadeStrong : PALETTE.gold} />
            {upP > 0.3 && (
              <>
                <rect x={792} y={40} width={6} height={390} fill="#0F2620" />
                <rect x={808} y={40} width={6} height={390} fill="#0F2620" />
              </>
            )}
            <text x={802} y={28} textAnchor="middle" fill={upP > 0.3 ? PALETTE.jadeBright : PALETTE.goldBright} fontFamily={FONT_BLACK} fontSize={28}>
              {upP > 0.3 ? props.rightLabel : props.leftLabel}
            </text>

            {/* Right indoor quiet room meter */}
            <rect x={1020} y={96} width={520} height={276} rx={16} fill="rgba(16,14,12,0.72)" stroke={upP > 0.3 ? PALETTE.jadeStrong : PALETTE.vermilionStrong} strokeWidth={2.5} />
            <text x={1280} y={168} textAnchor="middle" fill="#EAE0CE" fontFamily={FONT_SANS} fontWeight={700} fontSize={30}>
              室内实测感受（示意）
            </text>
            <text x={1280} y={266} textAnchor="middle" fill={upP > 0.3 ? PALETTE.jadeBright : PALETTE.vermilionBright} fontFamily={FONT_BLACK} fontSize={78}>
              {upP > 0.3 ? (props.metricAfter ?? '32 dB') : (props.metricBefore ?? '58 dB')}
            </text>
            <text x={1280} y={328} textAnchor="middle" fill={upP > 0.3 ? PALETTE.jadeSoft : '#F8C4BC'} fontFamily={FONT_BLACK} fontSize={28}>
              {upP > 0.3 ? props.rightSub : props.leftSub}
            </text>
          </svg>
        </MaterialCard>
      )}

      {props.verdictTag && (
        <div style={{position: 'absolute', left: '50%', bottom: 112, transform: 'translateX(-50%)', zIndex: 40}}>
          <ArchPlate
            frame={frame}
            at={props.verdictTag.at}
            text={props.verdictTag.text}
            surface={props.verdictTag.surface ?? 'ivory'}
            accent={resolveToneColor(props.verdictTag.tone ?? 'jade', false)}
            fontSize={30}
          />
        </div>
      )}
    </SceneTransitionRig>
  );
};

/* =====================================================================
 * 34. districtRadiusRadar — 板块生活圈与嫌恶源辐射雷达 MG（赛道三）
 * ===================================================================== */
export const RenderDistrictRadiusRadar: React.FC<{scene: DistrictRadiusRadarScene}> = ({scene}) => {
  const frame = useCurrentFrame();
  const {startFrame, endFrame, props} = scene;
  const ringLabels = props.ringLabels ?? ['500m', '1km', '3km'];
  const cx = 310;
  const cy = 290;
  const radii = [92, 178, 260];
  const sweepDeg = ((frame - startFrame) * 2.4) % 360;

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
        accentColor={PALETTE.goldBright}
        x={110}
        y={100}
        fontSize={58}
      />

      {/* Left Radar Stage */}
      <MaterialCard
        frame={frame}
        at={startFrame + 4}
        outAt={endFrame - 10}
        surface="obsidian"
        style={{position: 'absolute', left: 110, top: 262, width: 660, height: 616, padding: '18px 20px', zIndex: 36}}
      >
        <svg width={620} height={580} viewBox="0 0 620 580" style={{display: 'block'}}>
          {/* Rotating scan sector */}
          <g transform={`translate(${cx}, ${cy}) rotate(${sweepDeg.toFixed(1)})`}>
            <path d="M 0 0 L 260 0 A 260 260 0 0 0 225 -130 Z" fill="rgba(52,211,153,0.12)" />
            <line x1={0} y1={0} x2={260} y2={0} stroke="rgba(150,232,202,0.52)" strokeWidth={2} />
          </g>

          {/* Concentric rings */}
          {radii.map((r, i) => (
            <g key={r}>
              <circle cx={cx} cy={cy} r={r} fill="none" stroke="rgba(246,223,170,0.28)" strokeWidth={1.8} strokeDasharray={i === 2 ? '8 7' : undefined} />
              <text x={cx + r - 8} y={cy - 10} textAnchor="end" fill={PALETTE.goldBright} fontFamily={FONT_BLACK} fontSize={22}>
                {ringLabels[i]}
              </text>
            </g>
          ))}

          {/* Crosshair */}
          <line x1={cx - 268} y1={cy} x2={cx + 268} y2={cy} stroke="rgba(255,255,255,0.10)" strokeWidth={1.2} />
          <line x1={cx} y1={cy - 268} x2={cx} y2={cy + 268} stroke="rgba(255,255,255,0.10)" strokeWidth={1.2} />

          {/* Plotted POIs & risk zones with crisp real-estate vector icon badges */}
          {props.nodes.map((n, i) => {
            if (frame < n.at) return null;
            const p = easeOutQuart(clamp01((frame - n.at) / 14));
            const r = radii[Math.min(2, Math.max(0, n.ring - 1))];
            const rad = ((n.angleDeg - 90) * Math.PI) / 180;
            const nx = cx + r * Math.cos(rad);
            const ny = cy + r * Math.sin(rad);
            const c = n.kind === 'positive' ? PALETTE.jadeStrong : n.kind === 'risk' ? PALETTE.vermilionStrong : PALETTE.goldBright;
            const pulseR = n.kind === 'risk' ? 24 + ((frame * 0.9 + i * 7) % 24) : 0;
            const iconName = n.icon ?? inferRealEstateIcon(`${n.label} ${n.sub ?? ''}`, n.kind === 'risk' ? 'power' : 'mall');
            const labelDist = n.ring === 1 ? 46 : 38;
            const lx = nx + Math.cos(rad) * labelDist;
            const ly = ny + Math.sin(rad) * labelDist + (Math.sin(rad) > 0.2 ? 16 : -10);

            return (
              <g key={i} opacity={p}>
                <line x1={cx} y1={cy} x2={nx} y2={ny} stroke={c} strokeWidth={2.5} strokeDasharray="6 6" opacity={0.68} />
                {n.kind === 'risk' && (
                  <circle cx={nx} cy={ny} r={pulseR} fill="rgba(229,72,58,0.18)" stroke={PALETTE.vermilionStrong} strokeWidth={2} opacity={1 - (pulseR - 24) / 24} />
                )}
                <circle cx={nx} cy={ny} r={22} fill="#181512" stroke={c} strokeWidth={3} />
                <RealEstateSvgIcon name={iconName} x={nx} y={ny} size={24} color="#FFFBF2" accent={c} />
                <text
                  x={lx}
                  y={ly}
                  textAnchor="middle"
                  fill="#FFFBF2"
                  fontFamily={FONT_BLACK}
                  fontSize={22}
                  style={{paintOrder: 'stroke', stroke: '#141210', strokeWidth: 6, strokeLinejoin: 'round'}}
                >
                  {n.label}
                </text>
              </g>
            );
          })}

          {/* Center community hub */}
          <circle cx={cx} cy={cy} r={24} fill={PALETTE.ivory} stroke={PALETTE.gold} strokeWidth={4} />
          <RealEstateSvgIcon name="house" x={cx} y={cy} size={26} color={PALETTE.ink} accent={PALETTE.goldDeep} />
          <text
            x={cx}
            y={cy + 46}
            textAnchor="middle"
            fill={PALETTE.goldBright}
            fontFamily={FONT_BLACK}
            fontSize={22}
            style={{paintOrder: 'stroke', stroke: '#141210', strokeWidth: 6, strokeLinejoin: 'round'}}
          >
            {props.centerLabel}
          </text>
        </svg>
      </MaterialCard>

      {/* Right stacked node details — strictly height-aligned with left radar */}
      <div style={{position: 'absolute', left: 816, right: 110, top: 262, height: 616, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 18, zIndex: 36}}>
        {props.nodes.slice(0, 4).map((n, idx) => {
          const surface = n.kind === 'risk' ? 'vermilion' : n.kind === 'positive' ? 'jade' : 'bronze';
          const mat = MATERIAL_STYLES[surface];
          const badge = ringLabels[Math.min(2, Math.max(0, n.ring - 1))];
          const accent = n.kind === 'risk' ? PALETTE.vermilionBright : n.kind === 'positive' ? PALETTE.jadeBright : PALETTE.goldBright;
          const iconName = n.icon ?? inferRealEstateIcon(`${n.label} ${n.sub ?? ''}`, n.kind === 'risk' ? 'power' : 'mall');
          return (
            <MaterialCard key={idx} frame={frame} at={n.at} outAt={endFrame - 10} surface={surface} style={{flex: 1, padding: '18px 28px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 20}}>
              <div style={{display: 'flex', alignItems: 'center', gap: 22, minWidth: 0}}>
                <div
                  style={{
                    width: 68,
                    height: 68,
                    borderRadius: 14,
                    background: 'rgba(0,0,0,0.28)',
                    ...explicitBorder(1.5, accent),
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <RealEstateIcon name={iconName} size={36} color="#FFFBF2" accent={accent} />
                </div>
                <div style={{minWidth: 0}}>
                  <div style={{fontFamily: FONT_SERIF, fontSize: 38, color: mat.textMain, lineHeight: 1.15}}>{n.label}</div>
                  {n.sub && <div style={{fontFamily: FONT_SANS, fontWeight: 700, fontSize: 28, color: mat.textSub, marginTop: 6}}>{n.sub}</div>}
                </div>
              </div>
              <div
                style={{
                  padding: '8px 20px',
                  borderRadius: 6,
                  background: 'rgba(0,0,0,0.32)',
                  ...explicitBorder(1.5, accent),
                  fontFamily: FONT_BLACK,
                  fontSize: 28,
                  color: accent,
                  whiteSpace: 'nowrap',
                  flexShrink: 0,
                }}
              >
                {badge}
              </div>
            </MaterialCard>
          );
        })}
      </div>
    </SceneTransitionRig>
  );
};

/* =====================================================================
 * 35. commuteTimeVsSpace — 有限预算双轴博弈滑块 MG（赛道三）
 * ===================================================================== */
export const RenderCommuteTimeVsSpace: React.FC<{scene: CommuteTimeVsSpaceScene}> = ({scene}) => {
  const frame = useCurrentFrame();
  const {startFrame, endFrame, props} = scene;
  const shiftP = easeInOutCubic(clamp01((frame - props.shiftAt) / 28));
  const ratio = lerp(props.fromRatio ?? 0.18, props.toRatio ?? 0.82, shiftP);

  const renderWing = (
    title: string,
    surface: 'bronze' | 'jade',
    metrics: CommuteTimeVsSpaceScene['props']['leftMetrics'],
    isLeft: boolean,
  ) => {
    const mat = MATERIAL_STYLES[surface];
    const barColor = isLeft ? PALETTE.goldBright : PALETTE.jadeStrong;
    const focusPct = Math.round((isLeft ? 1 - ratio : ratio) * 100);
    return (
      <MaterialCard frame={frame} at={startFrame + 6} surface={surface} style={{height: 452, padding: '28px 36px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between'}}>
        <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 14}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
            <div style={{width: 58, height: 58, borderRadius: 12, background: 'rgba(0,0,0,0.24)', ...explicitBorder(1.5, barColor), display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
              <RealEstateIcon name={isLeft ? 'subway' : 'floorplan'} size={32} color="#FFFBF2" accent={barColor} />
            </div>
            <div style={{fontFamily: FONT_SERIF, fontSize: 42, color: mat.textMain}}>{title}</div>
          </div>
          <div style={{padding: '6px 16px', borderRadius: 6, background: 'rgba(0,0,0,0.28)', ...explicitBorder(1.5, barColor), fontFamily: FONT_BLACK, fontSize: 26, color: barColor}}>
            权重 {focusPct}%
          </div>
        </div>
        <div style={{display: 'flex', flexDirection: 'column', gap: 22}}>
          {metrics.slice(0, 3).map((m, idx) => {
            const pct = lerp(m.fromPct, m.toPct, shiftP);
            return (
              <div key={idx} style={{display: 'flex', flexDirection: 'column', gap: 10}}>
                <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}>
                  <span style={{fontFamily: FONT_SANS, fontWeight: 700, fontSize: 28, color: mat.textSub}}>{m.label}</span>
                  <span style={{fontFamily: FONT_BLACK, fontSize: 36, color: barColor}}>
                    {shiftP >= 0.5 ? m.toVal : m.fromVal}
                  </span>
                </div>
                <div style={{height: 20, borderRadius: 10, background: 'rgba(0,0,0,0.44)', overflow: 'hidden'}}>
                  <div style={{width: `${clamp01(pct / 100) * 100}%`, height: '100%', borderRadius: 10, background: barColor}} />
                </div>
              </div>
            );
          })}
        </div>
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
        y={100}
        fontSize={58}
      />

      <div style={{position: 'absolute', right: 110, top: 116, zIndex: 38}}>
        <ArchPlate frame={frame} at={startFrame + 4} text={props.budgetLabel} surface="ivory" accent={PALETTE.vermilion} fontSize={30} />
      </div>

      {/* Dual Wing Dashboard Cards */}
      <div style={{position: 'absolute', left: 110, right: 110, top: 274, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 48, zIndex: 36}}>
        {renderWing(props.leftTitle, 'bronze', props.leftMetrics, true)}
        {renderWing(props.rightTitle, 'jade', props.rightMetrics, false)}
      </div>

      {/* Central Brass Fulcrum Slider Track with 3 calibration ticks */}
      <div style={{position: 'absolute', left: 190, right: 190, top: 760, zIndex: 38}}>
        <div style={{position: 'relative', height: 14, borderRadius: 7, background: 'linear-gradient(90deg, #E5B454 0%, #3A342C 50%, #34D399 100%)', ...explicitBorder(1.5, 'rgba(255,248,236,0.34)')}}>
          <div
            style={{
              position: 'absolute',
              left: `${(ratio * 100).toFixed(1)}%`,
              top: -19,
              width: 52,
              height: 52,
              marginLeft: -26,
              borderRadius: '50%',
              background: PALETTE.ivory,
              ...explicitBorder(4, shiftP >= 0.5 ? PALETTE.jadeStrong : PALETTE.gold),
              boxShadow: '0 8px 24px rgba(0,0,0,0.52)',
            }}
          />
        </div>
        <div style={{display: 'flex', justifyContent: 'space-between', marginTop: 22, fontFamily: FONT_BLACK, fontSize: 24, color: 'rgba(235,226,209,0.72)'}}>
          <span style={{color: ratio < 0.45 ? PALETTE.goldBright : undefined}}>左端 · 时间优先</span>
          <span>均衡点</span>
          <span style={{color: ratio > 0.55 ? PALETTE.jadeBright : undefined}}>右端 · 空间优先</span>
        </div>
        {props.verdict && (
          <div style={{display: 'flex', justifyContent: 'center', marginTop: 20}}>
            <ArchPlate
              frame={frame}
              at={props.verdict.at}
              text={props.verdict.text}
              surface="obsidian"
              accent={resolveToneColor(props.verdict.tone ?? 'gold')}
              fontSize={30}
            />
          </div>
        )}
      </div>
    </SceneTransitionRig>
  );
};

/* =====================================================================
 * 36. areaEfficiencyBreakdown — 得房率/公摊/赠送面积矩阵切片 MG（赛道四）
 * ===================================================================== */
export const RenderAreaEfficiencyBreakdown: React.FC<{scene: AreaEfficiencyBreakdownScene}> = ({scene}) => {
  const frame = useCurrentFrame();
  const {startFrame, endFrame, props} = scene;
  const segs = props.segments.slice(0, 4);
  const totalPct = segs.reduce((acc, s) => acc + s.pct, 0) || 100;
  const toneColors = {
    vermilion: '#C73B2E',
    amber: '#B46918',
    jade: '#1A8565',
    gold: '#C99A44',
  };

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
        accentColor={PALETTE.jadeBright}
        x={110}
        y={100}
        fontSize={58}
      />

      {/* Horizontal stacked proportional architectural floorplate matrix */}
      <MaterialCard
        frame={frame}
        at={startFrame + 4}
        surface="ivory"
        style={{position: 'absolute', left: 110, right: 110, top: 274, height: 356, padding: '34px 44px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', zIndex: 36}}
      >
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}>
          <span style={{fontFamily: FONT_BLACK, fontSize: 34, color: PALETTE.ink}}>{props.grossAreaLabel}</span>
          <span style={{fontFamily: FONT_BLACK, fontSize: 36, color: PALETTE.jade}}>{props.netRatioLabel}</span>
        </div>

        <div style={{display: 'flex', gap: 14, height: 186, width: '100%'}}>
          {segs.map((s, idx) => {
            const p = easeOutQuart(clamp01((frame - s.at) / 16));
            const flexVal = Math.max(12, (s.pct / totalPct) * 100);
            return (
              <div
                key={idx}
                style={{
                  flex: flexVal,
                  height: '100%',
                  borderRadius: 12,
                  background: s.isBonus ? 'rgba(201,154,68,0.18)' : toneColors[s.tone],
                  ...explicitBorder(s.isBonus ? 3 : 0, s.isBonus ? '#C99A44' : 'transparent', s.isBonus ? 'dashed' : 'solid'),
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '0 10px',
                  opacity: p,
                  transform: p >= 0.999 ? undefined : `scaleY(${lerp(0.2, 1, p).toFixed(3)})`,
                  transformOrigin: 'bottom',
                }}
              >
                <div style={{fontFamily: FONT_BLACK, fontSize: 44, color: s.isBonus ? '#8C6218' : '#FFFBF2'}}>
                  {s.pct}%
                </div>
                <div style={{fontFamily: FONT_SANS, fontWeight: 700, fontSize: 28, color: s.isBonus ? PALETTE.ink : '#FFF5E8', marginTop: 6, whiteSpace: 'nowrap'}}>
                  {s.label}
                </div>
              </div>
            );
          })}
        </div>
      </MaterialCard>

      {/* Bottom detail pills & takeaway summary */}
      <div style={{position: 'absolute', left: 110, right: 110, top: 668, display: 'flex', gap: 28, alignItems: 'stretch', zIndex: 36}}>
        <div style={{flex: 1.5, display: 'grid', gridTemplateColumns: `repeat(${Math.min(4, segs.length)}, 1fr)`, gap: 18}}>
          {segs.map((s, idx) => (
            <div
              key={idx}
              style={{
                padding: '24px 20px',
                borderRadius: 12,
                ...RECESSED_WELL_STYLE,
                borderTopWidth: 4,
                borderTopStyle: 'solid',
                borderTopColor: toneColors[s.tone],
                opacity: easeOutQuart(clamp01((frame - s.at) / 14)),
              }}
            >
              <div style={{fontFamily: FONT_BLACK, fontSize: 30, color: '#FFFBF2'}}>{s.label}</div>
              <div style={{fontFamily: FONT_SANS, fontWeight: 700, fontSize: 26, color: '#D8CFC0', marginTop: 8}}>
                {s.sub ?? `${s.pct}% 占比`}
              </div>
            </div>
          ))}
        </div>

        <MaterialCard frame={frame} at={segs[segs.length - 1]?.at ?? startFrame + 20} surface="jade" style={{flex: 1, padding: '24px 32px', display: 'flex', flexDirection: 'column', justifyContent: 'center'}}>
          <div style={{fontFamily: FONT_SERIF, fontSize: 40, color: PALETTE.white}}>{props.summaryTitle}</div>
          <div style={{fontFamily: FONT_SANS, fontWeight: 700, fontSize: 28, color: PALETTE.jadeSoft, marginTop: 8}}>{props.summarySub}</div>
        </MaterialCard>
      </div>
    </SceneTransitionRig>
  );
};

/* =====================================================================
 * 37. costLayerWallet — 买房全账本资金叠卡揭示 MG（赛道四）
 * ===================================================================== */
export const RenderCostLayerWallet: React.FC<{scene: CostLayerWalletScene}> = ({scene}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const {startFrame, endFrame, props} = scene;
  const layers = props.layers.slice(0, 5);
  const unit = props.unit ?? '万';

  let runningTotal = 0;
  for (const l of layers) {
    if (frame >= l.at) {
      const p = clamp01((frame - l.at) / 12);
      runningTotal += l.amount * p;
    }
  }

  const totalAmount = layers.reduce((acc, l) => acc + Math.max(0, l.amount), 0) || 1;
  const walletColors = ['#E5B454', '#1A8565', '#C73B2E', '#67D4E0', '#B46918'];
  const cardGap = 12;
  const cardH = Math.round((604 - cardGap * (layers.length - 1)) / Math.max(1, layers.length));

  // Mini donut math for right console
  const dR = 72;
  const dC = 2 * Math.PI * dR;
  let runningArc = 0;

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

      {/* Left Stacked Cost Wallet Cards — evenly fills full 604px height (zero dead space) */}
      <div style={{position: 'absolute', left: 110, top: 274, width: 1020, height: 604, display: 'flex', flexDirection: 'column', gap: cardGap, zIndex: 36}}>
        {layers.map((l, idx) => {
          const p = frame >= l.at ? clamp01(spring({frame: frame - l.at, fps, config: MOTION_PRESETS.appleSpring})) : 0;
          const surface = l.surface ?? (['bronze', 'ivory', 'jade', 'vermilion', 'obsidian'][idx % 5] as 'bronze' | 'ivory' | 'jade' | 'vermilion' | 'obsidian');
          const mat = MATERIAL_STYLES[surface];
          const pct = Math.round((Math.max(0, l.amount) / totalAmount) * 100);
          const accent = mat.isLight ? PALETTE.vermilion : walletColors[idx % walletColors.length];
          const iconName = l.icon ?? inferRealEstateIcon(`${l.label} ${l.sub ?? ''}`, idx === 0 ? 'wallet' : idx === 1 ? 'contract' : idx === 2 ? 'hammer' : 'shield');
          return (
            <div
              key={idx}
              style={{
                height: cardH,
                marginLeft: idx * 8,
                marginRight: (layers.length - 1 - idx) * 8,
                borderRadius: 14,
                background: mat.bg,
                ...explicitBorder(1.5, mat.borderColor),
                boxShadow: mat.shadow,
                padding: '0 30px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 20,
                opacity: frame >= l.at ? Math.min(1, p * 1.4) : 0,
                transform: p >= 0.999 ? undefined : `translate3d(${((1 - p) * -28).toFixed(1)}px, 0, 0)`,
              }}
            >
              <div style={{display: 'flex', alignItems: 'center', gap: 20, minWidth: 0}}>
                <div
                  style={{
                    width: 62,
                    height: 62,
                    borderRadius: 14,
                    background: mat.isLight ? 'rgba(24,22,20,0.08)' : 'rgba(255,248,236,0.10)',
                    ...explicitBorder(1.5, accent),
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <RealEstateIcon name={iconName} size={34} color={mat.textMain} accent={accent} />
                </div>
                <div style={{minWidth: 0}}>
                  <div style={{fontFamily: FONT_SERIF, fontSize: 36, color: mat.textMain, lineHeight: 1.15}}>{l.label}</div>
                  {l.sub && <div style={{fontFamily: FONT_SANS, fontWeight: 700, fontSize: 24, color: mat.textSub, marginTop: 4}}>{l.sub}</div>}
                </div>
              </div>
              <div style={{display: 'flex', alignItems: 'center', gap: 18, flexShrink: 0}}>
                <span style={{padding: '4px 12px', borderRadius: 6, background: mat.isLight ? 'rgba(24,22,20,0.08)' : 'rgba(0,0,0,0.34)', fontFamily: FONT_BLACK, fontSize: 24, color: accent}}>
                  {pct}%
                </span>
                <div style={{fontFamily: FONT_BLACK, fontSize: 42, color: mat.isLight ? PALETTE.vermilion : PALETTE.goldBright, minWidth: 118, textAlign: 'right'}}>
                  {l.displayAmount}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Right Running Total Console with Live Mini Donut Proportion Chart */}
      <MaterialCard
        frame={frame}
        at={startFrame + 6}
        surface="obsidian"
        style={{position: 'absolute', right: 110, top: 274, width: 620, height: 604, padding: '32px 38px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', zIndex: 36}}
      >
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
          <div style={{fontFamily: FONT_BLACK, fontSize: 28, color: PALETTE.goldBright, letterSpacing: '0.08em'}}>
            {props.totalLabel}
          </div>
          <RealEstateIcon name="wallet" size={32} color="#FFFBF2" accent={PALETTE.goldBright} />
        </div>

        <div style={{padding: '26px 24px', borderRadius: 14, ...RECESSED_WELL_STYLE, textAlign: 'center'}}>
          <div style={{fontFamily: FONT_BLACK, fontSize: 92, color: PALETTE.white, lineHeight: 1.05}}>
            {runningTotal.toFixed(runningTotal % 1 > 0.05 ? 1 : 0)}
            <span style={{fontSize: 42, color: PALETTE.goldBright, marginLeft: 10}}>{unit}</span>
          </div>
          <div style={{fontFamily: FONT_SANS, fontWeight: 700, fontSize: 26, color: '#CFC6B8', marginTop: 8}}>
            实时累计总启动资金（示意）
          </div>
        </div>

        {/* Embedded Live Proportion Mini Donut */}
        <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 28}}>
          <svg width={182} height={182} viewBox="0 0 182 182" style={{flexShrink: 0}}>
            <circle cx={91} cy={91} r={dR} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth={24} />
            {layers.map((l, idx) => {
              const frac = Math.max(0, l.amount) / totalAmount;
              const segLen = frac * dC;
              const p = frame >= l.at ? easeOutQuart(clamp01((frame - l.at) / 14)) : 0;
              const offset = -runningArc;
              runningArc += segLen;
              return (
                <circle
                  key={idx}
                  cx={91}
                  cy={91}
                  r={dR}
                  fill="none"
                  stroke={walletColors[idx % walletColors.length]}
                  strokeWidth={24}
                  strokeDasharray={`${(segLen * p).toFixed(2)} ${dC.toFixed(2)}`}
                  strokeDashoffset={offset.toFixed(2)}
                  transform="rotate(-90 91 91)"
                />
              );
            })}
            <text x={91} y={88} textAnchor="middle" fill={PALETTE.goldBright} fontFamily={FONT_BLACK} fontSize={28}>
              {layers.length}项
            </text>
            <text x={91} y={114} textAnchor="middle" fill="#D5CCB9" fontFamily={FONT_SANS} fontWeight={700} fontSize={20}>
              构成
            </text>
          </svg>
          <div style={{display: 'flex', flexDirection: 'column', gap: 10, flex: 1}}>
            {layers.map((l, idx) => (
              <div key={idx} style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, opacity: frame >= l.at ? 1 : 0.3}}>
                <div style={{display: 'flex', alignItems: 'center', gap: 10, minWidth: 0}}>
                  <span style={{width: 12, height: 12, borderRadius: 3, background: walletColors[idx % walletColors.length], flexShrink: 0}} />
                  <span style={{fontFamily: FONT_SANS, fontWeight: 700, fontSize: 24, color: '#EAE0CE', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis'}}>
                    {l.label}
                  </span>
                </div>
                <span style={{fontFamily: FONT_BLACK, fontSize: 24, color: walletColors[idx % walletColors.length]}}>
                  {Math.round((Math.max(0, l.amount) / totalAmount) * 100)}%
                </span>
              </div>
            ))}
          </div>
        </div>

        {props.warningNote ? (
          <ArchPlate frame={frame} at={props.warningNote.at} text={props.warningNote.text} surface="vermilion" accent={PALETTE.vermilionStrong} fontSize={26} />
        ) : (
          <div style={{fontFamily: FONT_SANS, fontWeight: 700, fontSize: 26, color: '#A39A8E', textAlign: 'center'}}>
            别只盯着首付 预留备用金更稳妥
          </div>
        )}
      </MaterialCard>
    </SceneTransitionRig>
  );
};

/* =====================================================================
 * 38. radarScoreDuel — 多维选房蛛网雷达图双盘 PK MG（赛道四）
 * ===================================================================== */
export const RenderRadarScoreDuel: React.FC<{scene: RadarScoreDuelScene}> = ({scene}) => {
  const frame = useCurrentFrame();
  const {startFrame, endFrame, props} = scene;
  const axes = props.axes.slice(0, 6);
  const n = Math.max(3, axes.length);
  const cx = 330;
  const cy = 285;
  const maxR = 178;

  const pA = easeOutQuart(clamp01((frame - props.optionA.at) / 22));
  const pB = easeOutQuart(clamp01((frame - props.optionB.at) / 22));

  const pt = (i: number, val: number) => {
    const a = (-90 + (360 / n) * i) * (Math.PI / 180);
    const r = clamp01(val / 100) * maxR;
    return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
  };
  const labelPt = (i: number, factor = 1.25) => {
    const a = (-90 + (360 / n) * i) * (Math.PI / 180);
    const r = maxR * factor;
    return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
  };
  const poly = (scores: number[], prog: number) =>
    axes.map((_, i) => pt(i, (scores[i] ?? 50) * prog).join(',')).join(' ');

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
        y={100}
        fontSize={58}
      />

      {/* Left Radar Duel Canvas */}
      <MaterialCard
        frame={frame}
        at={startFrame + 4}
        surface="obsidian"
        style={{position: 'absolute', left: 110, top: 262, width: 700, height: 616, padding: '20px', zIndex: 36}}
      >
        <svg width={660} height={576} viewBox="0 0 660 576" style={{display: 'block'}}>
          {[0.33, 0.66, 1].map((lv, idx) => (
            <polygon
              key={idx}
              points={axes.map((_, i) => pt(i, lv * 100).join(',')).join(' ')}
              fill="none"
              stroke="rgba(246,223,170,0.20)"
              strokeWidth={1.6}
            />
          ))}
          {axes.map((ax, i) => {
            const [x2, y2] = pt(i, 100);
            const [lx, ly] = labelPt(i, 1.26);
            return (
              <g key={i}>
                <line x1={cx} y1={cy} x2={x2} y2={y2} stroke="rgba(255,255,255,0.16)" strokeWidth={1.4} />
                <text x={lx} y={ly + 8} textAnchor="middle" fill="#FFFBF2" fontFamily={FONT_BLACK} fontSize={26}>
                  {ax}
                </text>
              </g>
            );
          })}

          {pA > 0 && (
            <polygon points={poly(props.optionA.scores, pA)} fill="rgba(229,72,58,0.26)" stroke={PALETTE.vermilionStrong} strokeWidth={3.5} />
          )}
          {pB > 0 && (
            <polygon points={poly(props.optionB.scores, pB)} fill="rgba(52,211,153,0.28)" stroke={PALETTE.jadeStrong} strokeWidth={3.5} />
          )}
        </svg>
      </MaterialCard>

      {/* Right Dimension Comparison Table + Verdict */}
      <div style={{position: 'absolute', left: 848, right: 110, top: 262, height: 616, display: 'flex', flexDirection: 'column', gap: 18, zIndex: 36}}>
        <div style={{display: 'flex', gap: 20}}>
          <ArchPlate frame={frame} at={props.optionA.at} text={props.optionA.name} surface="vermilion" accent={PALETTE.vermilionStrong} fontSize={28} />
          <ArchPlate frame={frame} at={props.optionB.at} text={props.optionB.name} surface="jade" accent={PALETTE.jadeStrong} fontSize={28} />
        </div>

        <MaterialCard frame={frame} at={startFrame + 8} surface="ivory" style={{padding: '22px 30px', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-around'}}>
          {axes.map((ax, i) => (
            <div key={i} style={{display: 'grid', gridTemplateColumns: '150px 1fr 1fr', gap: 18, alignItems: 'center'}}>
              <span style={{fontFamily: FONT_BLACK, fontSize: 28, color: PALETTE.ink}}>{ax}</span>
              <div style={{display: 'flex', alignItems: 'center', gap: 10}}>
                <div style={{flex: 1, height: 14, borderRadius: 7, background: 'rgba(24,22,20,0.10)', overflow: 'hidden'}}>
                  <div style={{width: `${(props.optionA.scores[i] ?? 50) * pA}%`, height: '100%', background: PALETTE.vermilion}} />
                </div>
                <span style={{fontFamily: FONT_BLACK, fontSize: 26, color: PALETTE.vermilion, width: 46}}>{props.optionA.scores[i] ?? 50}</span>
              </div>
              <div style={{display: 'flex', alignItems: 'center', gap: 10}}>
                <div style={{flex: 1, height: 14, borderRadius: 7, background: 'rgba(24,22,20,0.10)', overflow: 'hidden'}}>
                  <div style={{width: `${(props.optionB.scores[i] ?? 50) * pB}%`, height: '100%', background: PALETTE.jade}} />
                </div>
                <span style={{fontFamily: FONT_BLACK, fontSize: 26, color: PALETTE.jade, width: 46}}>{props.optionB.scores[i] ?? 50}</span>
              </div>
            </div>
          ))}
        </MaterialCard>

        <MaterialCard frame={frame} at={props.verdict.at} surface="bronze" style={{padding: '22px 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 20}}>
          <div style={{fontFamily: FONT_SERIF, fontSize: 38, color: PALETTE.goldBright}}>{props.verdict.text}</div>
          <div style={{fontFamily: FONT_SANS, fontWeight: 700, fontSize: 28, color: PALETTE.white}}>{props.verdict.sub}</div>
        </MaterialCard>
      </div>
    </SceneTransitionRig>
  );
};

/* =====================================================================
 * 39. negotiationPriceLadder — 售楼部报价剥洋葱/砍价阶梯 MG（赛道四）
 * ===================================================================== */
export const RenderNegotiationPriceLadder: React.FC<{scene: NegotiationPriceLadderScene}> = ({scene}) => {
  const frame = useCurrentFrame();
  const {startFrame, endFrame, props} = scene;
  const steps = props.steps.slice(0, 5);
  const unit = props.unit ?? '万';
  const maxPrice = Math.max(...steps.map((s) => s.price), 1);
  const firstPrice = steps[0]?.price ?? 0;
  let currentLowest = firstPrice;
  for (const s of steps) {
    if (frame >= s.at && s.price < currentLowest) currentLowest = s.price;
  }
  const saved = Math.max(0, firstPrice - currentLowest);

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
        accentColor={PALETTE.jadeBright}
        x={110}
        y={100}
        fontSize={58}
      />

      {/* Top-right saved counter */}
      <MaterialCard
        frame={frame}
        at={startFrame + 6}
        surface="jade"
        style={{position: 'absolute', right: 110, top: 100, padding: '16px 32px', display: 'flex', alignItems: 'baseline', gap: 14, zIndex: 38}}
      >
        <span style={{fontFamily: FONT_SANS, fontWeight: 700, fontSize: 28, color: PALETTE.jadeSoft}}>{props.savedLabel}</span>
        <span style={{fontFamily: FONT_BLACK, fontSize: 48, color: PALETTE.jadeBright}}>
          -{saved.toFixed(saved % 1 > 0.05 ? 1 : 0)}{unit}
        </span>
      </MaterialCard>

      {/* Stepped waterfall ladder bars — rich interior proportion bar + connector + icon */}
      <div style={{position: 'absolute', left: 110, right: 110, top: 266, height: 612, zIndex: 36}}>
        {/* Subtle calibration baseline & horizontal gridlines */}
        <svg width={1700} height={612} viewBox="0 0 1700 612" style={{position: 'absolute', inset: 0, pointerEvents: 'none'}}>
          {[0.25, 0.5, 0.75, 1].map((g, i) => {
            const gy = 594 - g * 468;
            return <line key={i} x1={0} y1={gy} x2={1700} y2={gy} stroke="rgba(246,223,170,0.12)" strokeWidth={1.5} strokeDasharray="8 8" />;
          })}
          <line x1={0} y1={594} x2={1700} y2={594} stroke="rgba(246,223,170,0.45)" strokeWidth={3} />
          {/* Flowing discount step connector curve */}
          {steps.length > 1 && (
            <polyline
              points={steps
                .map((s, idx) => {
                  const colW = (1700 - 28 * (steps.length - 1)) / steps.length;
                  const cx = idx * (colW + 28) + colW / 2;
                  const barH = Math.max(210, (s.price / maxPrice) * 468);
                  return `${cx.toFixed(1)},${(594 - barH - 8).toFixed(1)}`;
                })
                .join(' ')}
              fill="none"
              stroke={PALETTE.goldBright}
              strokeWidth={3}
              strokeDasharray="10 8"
              opacity={0.55}
            />
          )}
        </svg>

        <div style={{position: 'relative', height: '100%', display: 'flex', alignItems: 'flex-end', gap: 28, paddingBottom: 18}}>
          {steps.map((s, idx) => {
            const p = easeOutQuart(clamp01((frame - s.at) / 16));
            const ratioPct = Math.round((s.price / maxPrice) * 100);
            const h = Math.round(lerp(120, Math.max(210, (s.price / maxPrice) * 468), p));
            const isFinal = Boolean(s.isFinal || idx === steps.length - 1);
            const surface = isFinal ? 'jade' : idx === 0 ? 'vermilion' : 'ivory';
            const mat = MATERIAL_STYLES[surface];
            const accent = isFinal ? PALETTE.jadeBright : idx === 0 ? PALETTE.vermilionBright : PALETTE.goldDeep;
            const iconName = s.icon ?? inferRealEstateIcon(s.label, isFinal ? 'shield' : idx === 0 ? 'building' : 'tag');

            return (
              <div key={idx} style={{flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-end', height: '100%', opacity: p}}>
                {s.cutLabel && (
                  <div
                    style={{
                      marginBottom: 18,
                      padding: '8px 20px',
                      borderRadius: 6,
                      background: 'linear-gradient(135deg, #D9483B, #A8281D)',
                      ...explicitBorder(1.5, 'rgba(255,214,207,0.6)'),
                      boxShadow: '0 8px 20px rgba(0,0,0,0.42)',
                      fontFamily: FONT_BLACK,
                      fontSize: 28,
                      color: '#FFFBF2',
                      whiteSpace: 'nowrap',
                      transform: `scale(${lerp(1.22, 1, p).toFixed(3)})`,
                    }}
                  >
                    {s.cutLabel}
                  </div>
                )}
                <div
                  style={{
                    width: '100%',
                    height: h,
                    borderRadius: 16,
                    background: mat.bg,
                    ...explicitBorder(2, isFinal ? PALETTE.jadeStrong : mat.borderColor),
                    boxShadow: mat.shadow,
                    padding: '22px 20px',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    position: 'relative',
                    overflow: 'hidden',
                  }}
                >
                  <div style={{fontFamily: FONT_BLACK, fontSize: 44, color: mat.isLight ? PALETTE.ink : isFinal ? PALETTE.jadeBright : PALETTE.white, lineHeight: 1.05}}>
                    {s.displayPrice}
                  </div>

                  {/* Interior proportion bar & relative ratio tag (eliminates dead block whitespace) */}
                  <div style={{width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10, padding: '0 10px'}}>
                    <div style={{fontFamily: FONT_BLACK, fontSize: 24, color: mat.isLight ? PALETTE.inkSoft : accent}}>
                      原价 {ratioPct}%
                    </div>
                    <div style={{width: '100%', height: 10, borderRadius: 5, background: mat.isLight ? 'rgba(24,22,20,0.12)' : 'rgba(0,0,0,0.34)', overflow: 'hidden'}}>
                      <div style={{width: `${ratioPct}%`, height: '100%', borderRadius: 5, background: mat.isLight ? PALETTE.vermilion : accent}} />
                    </div>
                  </div>

                  <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10}}>
                    <RealEstateIcon name={iconName} size={28} color={mat.textMain} accent={accent} />
                    <div style={{fontFamily: FONT_SANS, fontWeight: 700, fontSize: 28, color: mat.textSub, textAlign: 'center', whiteSpace: 'nowrap'}}>
                      {s.label}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </SceneTransitionRig>
  );
};

/* =====================================================================
 * 40. housingLifecycleCurve — 住宅 30 年生命周期曲线 MG（赛道四）
 * ===================================================================== */
export const RenderHousingLifecycleCurve: React.FC<{scene: HousingLifecycleCurveScene}> = ({scene}) => {
  const frame = useCurrentFrame();
  const {startFrame, endFrame, props} = scene;
  const stages = props.stages.slice(0, 4);
  const w = 1580;
  const h = 420;
  const padX = 110;
  const padY = 58;
  const baseY = h - 68;
  const spanX = w - padX * 2;
  const toneColors = {
    jade: PALETTE.jadeStrong,
    gold: PALETTE.goldBright,
    amber: PALETTE.amberBright,
    vermilion: PALETTE.vermilionStrong,
  };

  const pts = stages.map((st, idx) => {
    const x = padX + (stages.length > 1 ? (spanX * idx) / (stages.length - 1) : spanX / 2);
    const y = baseY - (clamp01(st.valuePct / 100) * (baseY - padY - 26));
    return {x, y, st};
  });

  const curveD = pts
    .map((p, i) => {
      if (i === 0) return `M ${p.x} ${p.y}`;
      const prev = pts[i - 1];
      const mx = (prev.x + p.x) / 2;
      return `C ${mx} ${prev.y}, ${mx} ${p.y}, ${p.x} ${p.y}`;
    })
    .join(' ');
  const fillD = pts.length ? `${curveD} L ${pts[pts.length - 1].x} ${baseY} L ${pts[0].x} ${baseY} Z` : '';
  const drawP = easeOutQuart(clamp01((frame - startFrame - 6) / 36));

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
        accentColor={PALETTE.amberBright}
        x={110}
        y={100}
        fontSize={58}
      />

      <MaterialCard
        frame={frame}
        at={startFrame + 4}
        surface="obsidian"
        style={{position: 'absolute', left: 110, right: 110, top: 266, height: 612, padding: '26px 40px', zIndex: 36}}
      >
        <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{display: 'block'}}>
          <defs>
            <linearGradient id="xt7-lifeLine" gradientUnits="userSpaceOnUse" x1={padX} y1={0} x2={w - padX} y2={0}>
              <stop offset="0%" stopColor={PALETTE.jadeStrong} />
              <stop offset="38%" stopColor={PALETTE.goldBright} />
              <stop offset="70%" stopColor={PALETTE.amberBright} />
              <stop offset="100%" stopColor={PALETTE.vermilionStrong} />
            </linearGradient>
            <linearGradient id="xt7-lifeFill" gradientUnits="userSpaceOnUse" x1={padX} y1={0} x2={w - padX} y2={0}>
              <stop offset="0%" stopColor={PALETTE.jadeStrong} stopOpacity="0.24" />
              <stop offset="50%" stopColor={PALETTE.goldBright} stopOpacity="0.16" />
              <stop offset="100%" stopColor={PALETTE.vermilionStrong} stopOpacity="0.24" />
            </linearGradient>
          </defs>

          {[0, 0.33, 0.66, 1].map((t, i) => {
            const y = baseY - t * (baseY - padY - 26);
            return <line key={i} x1={padX} y1={y} x2={w - padX} y2={y} stroke="rgba(255,255,255,0.12)" strokeWidth={1.5} strokeDasharray={i === 0 ? undefined : '6 8'} />;
          })}

          {fillD && <path d={fillD} fill="url(#xt7-lifeFill)" opacity={drawP} />}
          {curveD && (
            <path
              d={curveD}
              fill="none"
              stroke="url(#xt7-lifeLine)"
              strokeWidth={8}
              strokeLinecap="round"
              pathLength="1"
              strokeDasharray="1"
              strokeDashoffset={1 - drawP}
            />
          )}

          {pts.map((p, i) => {
            if (frame < p.st.at) return null;
            const c = toneColors[p.st.tone];
            const op = easeOutQuart(clamp01((frame - p.st.at) / 12));
            return (
              <g key={i} opacity={op}>
                <circle cx={p.x} cy={p.y} r={14} fill={c} stroke="#FFFBF2" strokeWidth={3.5} />
                <text x={p.x} y={baseY + 42} textAnchor="middle" fill={c} fontFamily={FONT_BLACK} fontSize={28}>
                  {p.st.yearLabel}
                </text>
              </g>
            );
          })}
        </svg>

        {/* Bottom 4 Stage Cards */}
        <div style={{display: 'grid', gridTemplateColumns: `repeat(${stages.length}, 1fr)`, gap: 20, marginTop: 8}}>
          {stages.map((st, idx) => {
            const c = toneColors[st.tone];
            const op = easeOutQuart(clamp01((frame - st.at) / 12));
            return (
              <div
                key={idx}
                style={{
                  padding: '18px 22px',
                  borderRadius: 12,
                  ...RECESSED_WELL_STYLE,
                  borderLeftWidth: 4,
                  borderLeftStyle: 'solid',
                  borderLeftColor: c,
                  opacity: op,
                }}
              >
                <div style={{fontFamily: FONT_BLACK, fontSize: 30, color: c}}>{st.title}</div>
                <div style={{fontFamily: FONT_SANS, fontWeight: 700, fontSize: 26, color: '#E0D6C6', marginTop: 6}}>{st.sub}</div>
              </div>
            );
          })}
        </div>
      </MaterialCard>
    </SceneTransitionRig>
  );
};

/* =====================================================================
 * 41. inspectionChecklistBoard — 验房/签约核对清单板 MG（赛道五）
 * ===================================================================== */
export const RenderInspectionChecklistBoard: React.FC<{scene: InspectionChecklistBoardScene}> = ({scene}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const {startFrame, endFrame, props} = scene;
  const checks = props.checks.slice(0, 5);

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

      {/* Warm Ivory Inspection Clipboard */}
      <MaterialCard
        frame={frame}
        at={startFrame + 4}
        surface="ivory"
        style={{position: 'absolute', left: 160, right: 160, top: 248, height: 642, padding: '32px 52px 26px', zIndex: 36}}
      >
        {/* Brushed Brass Clip Header */}
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: 0,
            transform: 'translateX(-50%)',
            width: 240,
            height: 20,
            borderBottomLeftRadius: 12,
            borderBottomRightRadius: 12,
            background: 'linear-gradient(90deg, #9D7226, #E5B454, #9D7226)',
          }}
        />
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottomWidth: 2, borderBottomStyle: 'solid', borderBottomColor: 'rgba(24,22,20,0.14)', paddingBottom: 12}}>
          <span style={{fontFamily: FONT_BLACK, fontSize: 34, color: PALETTE.ink}}>{props.boardHeader}</span>
          <span style={{fontFamily: FONT_BLACK, fontSize: 28, color: PALETTE.goldDeep, letterSpacing: '0.10em'}}>
            {props.boardCode ?? 'CHECKLIST'}
          </span>
        </div>

        <div style={{display: 'flex', flexDirection: 'column', gap: 14, marginTop: 20}}>
          {checks.map((ch, idx) => {
            const vis = frame >= ch.at;
            const marked = frame >= ch.markAt;
            const mp = marked ? clamp01(spring({frame: frame - ch.markAt, fps, config: MOTION_PRESETS.slam})) : 0;
            const isPass = ch.status === 'pass';
            const badgeColor = isPass ? PALETTE.jade : PALETTE.vermilion;
            return (
              <div
                key={idx}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 24,
                  padding: '14px 26px',
                  borderRadius: 12,
                  background: marked ? (isPass ? 'rgba(26,133,101,0.10)' : 'rgba(199,59,46,0.10)') : 'rgba(24,22,20,0.05)',
                  borderLeftWidth: 5,
                  borderLeftStyle: 'solid',
                  borderLeftColor: marked ? badgeColor : 'rgba(24,22,20,0.22)',
                  opacity: vis ? 1 : 0,
                }}
              >
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 10,
                    background: marked ? badgeColor : 'transparent',
                    ...explicitBorder(2.5, marked ? badgeColor : 'rgba(24,22,20,0.34)'),
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: FONT_BLACK,
                    fontSize: 30,
                    color: '#FFFBF2',
                    transform: marked ? `scale(${lerp(1.4, 1, mp).toFixed(3)})` : undefined,
                    flexShrink: 0,
                  }}
                >
                  {marked ? (isPass ? '✓' : '✕') : ''}
                </div>
                <div style={{flex: 1}}>
                  <div style={{fontFamily: FONT_SERIF, fontSize: 34, color: PALETTE.ink}}>{ch.title}</div>
                  <div style={{fontFamily: FONT_SANS, fontWeight: 700, fontSize: 28, color: PALETTE.inkSoft, marginTop: 2}}>{ch.sub}</div>
                </div>
                {ch.badge && (
                  <span style={{fontFamily: FONT_BLACK, fontSize: 28, color: badgeColor, whiteSpace: 'nowrap'}}>{ch.badge}</span>
                )}
              </div>
            );
          })}
        </div>
      </MaterialCard>

      {props.finalStamp && (
        <EditorialStamp
          frame={frame}
          at={props.finalStamp.at}
          outAt={endFrame - 10}
          x={1520}
          y={156}
          text={props.finalStamp.text}
          variant={props.finalStamp.variant ?? 'jade'}
          size="md"
          tiltDeg={-5}
        />
      )}
    </SceneTransitionRig>
  );
};

/* =====================================================================
 * 42. radialMythFlip — 核心房产认知大反转圆弧舞台 MG（赛道五）
 * ===================================================================== */
export const RenderRadialMythFlip: React.FC<{scene: RadialMythFlipScene}> = ({scene}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const {startFrame, endFrame, props} = scene;
  const flipped = frame >= props.flipAt;
  const sweepP = flipped ? easeOutQuart(clamp01((frame - props.flipAt) / 18)) : 0;
  const truthPop = flipped ? clamp01(spring({frame: frame - props.flipAt, fps, config: MOTION_PRESETS.slam})) : 0;

  return (
    <SceneTransitionRig
      startFrame={startFrame}
      endFrame={endFrame}
      inTransition={scene.inTransition}
      outTransition={scene.outTransition}
      impacts={scene.impacts}
    >
      <FullBleedVisual backdrop={scene.backdrop ?? {src: 'ambient:warmCharcoal', kind: 'mg'}} startFrame={startFrame} endFrame={endFrame} />

      {/* Center Dramatic Semicircle Arc Sweep + Drafting Concentric Rings */}
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0, zIndex: 32, pointerEvents: 'none'}}>
        <circle cx={960} cy={560} r={540} fill="none" stroke="rgba(246,223,170,0.08)" strokeWidth={1.5} strokeDasharray="8 12" />
        <circle cx={960} cy={560} r={700} fill="none" stroke="rgba(246,223,170,0.06)" strokeWidth={1.5} />
        <path
          d="M 320 560 A 640 640 0 0 1 1600 560"
          fill="none"
          stroke={flipped ? PALETTE.jadeStrong : PALETTE.vermilionStrong}
          strokeWidth={6}
          strokeOpacity={0.48}
          pathLength="1"
          strokeDasharray="1"
          strokeDashoffset={flipped ? 1 - sweepP : 0.25}
        />
      </svg>

      {/* Top Eyebrow with icon */}
      <div style={{position: 'absolute', left: 0, right: 0, top: 118, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12, zIndex: 36}}>
        <RealEstateIcon name={flipped ? 'shield' : 'tag'} size={30} color={PALETTE.goldBright} accent={flipped ? PALETTE.jadeBright : PALETTE.vermilionBright} />
        <span style={{fontFamily: FONT_BLACK, fontSize: 30, color: PALETTE.goldBright, letterSpacing: '0.16em'}}>
          {props.kicker}
        </span>
      </div>

      {/* Phase 1: Old Myth card (struck down when flipped) */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: flipped ? 206 : 318,
          transform: `translateX(-50%) scale(${flipped ? 0.78 : 1})`,
          padding: '32px 58px',
          borderRadius: 16,
          background: 'linear-gradient(172deg, #421916, #280F0D)',
          ...explicitBorder(2, PALETTE.vermilionStrong),
          textAlign: 'center',
          opacity: flipped ? 0.62 : 1,
          zIndex: 36,
        }}
      >
        <div style={{fontFamily: FONT_BLACK, fontSize: 28, color: PALETTE.vermilionBright}}>{props.mythLabel ?? '常见误区'}</div>
        <div style={{position: 'relative', fontFamily: FONT_SERIF, fontSize: 64, color: PALETTE.white, marginTop: 10, whiteSpace: 'nowrap'}}>
          {props.mythText}
          {flipped && (
            <div style={{position: 'absolute', left: -16, right: -16, top: '50%', height: 6, background: PALETTE.vermilionStrong, borderRadius: 3}} />
          )}
        </div>
        <div style={{fontFamily: FONT_SANS, fontWeight: 700, fontSize: 28, color: '#F6C2BA', marginTop: 8}}>{props.mythSub}</div>
      </div>

      {/* Phase 2: Truth Reveal Card */}
      {flipped && (
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: 438,
            transform: `translateX(-50%) scale(${lerp(0.88, 1, truthPop).toFixed(4)})`,
            padding: '44px 72px',
            borderRadius: 18,
            background: MATERIAL_STYLES.jade.bg,
            ...explicitBorder(3, PALETTE.jadeStrong),
            boxShadow: '0 26px 64px rgba(0,0,0,0.52), 0 0 42px rgba(52,211,153,0.22)',
            textAlign: 'center',
            zIndex: 40,
            opacity: Math.min(1, truthPop * 1.4),
          }}
        >
          <div style={{fontFamily: FONT_BLACK, fontSize: 28, color: PALETTE.jadeBright, letterSpacing: '0.12em'}}>
            {props.truthLabel ?? '核心真相'}
          </div>
          <div style={{fontFamily: FONT_SERIF, fontSize: 78, color: PALETTE.white, marginTop: 12, whiteSpace: 'nowrap'}}>
            {props.truthText}
          </div>
          <div style={{fontFamily: FONT_SANS, fontWeight: 700, fontSize: 30, color: PALETTE.jadeSoft, marginTop: 14}}>
            {props.truthSub}
          </div>
        </div>
      )}

      {/* Bottom dual comparison bars */}
      {flipped && (props.leftBar || props.rightBar) && (
        <div style={{position: 'absolute', left: 260, right: 260, bottom: 118, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 36, zIndex: 38, opacity: sweepP}}>
          {props.leftBar && (
            <ArchPlate frame={frame} at={props.flipAt + 6} text={`${props.leftBar.label}  ${props.leftBar.value}`} surface="obsidian" accent={resolveToneColor(props.leftBar.tone ?? 'vermilion')} fontSize={30} style={{justifyContent: 'center'}} />
          )}
          {props.rightBar && (
            <ArchPlate frame={frame} at={props.flipAt + 10} text={`${props.rightBar.label}  ${props.rightBar.value}`} surface="ivory" accent={resolveToneColor(props.rightBar.tone ?? 'jade', false)} fontSize={30} style={{justifyContent: 'center'}} />
          )}
        </div>
      )}
    </SceneTransitionRig>
  );
};

/* =====================================================================
 * 45. donutBreakdownChart — 3D 厚切发光环形饼状图＋配套图标占比图例（赛道四）
 * ===================================================================== */
export const RenderDonutBreakdownChart: React.FC<{scene: DonutBreakdownChartScene}> = ({scene}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const {startFrame, endFrame, props} = scene;
  const segs = props.segments.slice(0, 5);
  const totalPct = segs.reduce((acc, s) => acc + Math.max(0, s.pct), 0) || 100;
  const toneHex = {
    gold: '#E5B454',
    jade: '#25B88B',
    vermilion: '#DF5042',
    teal: '#4DC4D4',
    amber: '#D48A28',
  };

  let activeIdx = 0;
  for (let i = 0; i < segs.length; i++) {
    if (frame >= segs[i].at) activeIdx = i;
  }

  const cx = 330;
  const cy = 288;
  const r = 166;
  const strokeW = 76;
  const circ = 2 * Math.PI * r;
  let accAngleDeg = -90;
  let accLen = 0;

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
        y={96}
        fontSize={58}
      />
      {props.illustrative && (
        <div style={{position: 'absolute', right: 110, top: 114, zIndex: 38}}>
          <ArchPlate frame={frame} at={startFrame + 4} text="结构占比示意" surface="obsidian" accent={PALETTE.goldBright} fontSize={26} />
        </div>
      )}

      {/* Left 3D Thick-Rim Donut Chart Stage */}
      <MaterialCard
        frame={frame}
        at={startFrame + 4}
        surface="obsidian"
        style={{position: 'absolute', left: 110, top: 262, width: 700, height: 616, padding: '20px', zIndex: 36}}
      >
        <svg width={660} height={576} viewBox="0 0 660 576" style={{display: 'block'}}>
          {/* Ground 3D depth shadow ellipse */}
          <ellipse cx={cx} cy={cy + 20} rx={212} ry={200} fill="rgba(0,0,0,0.45)" />
          {/* Base recessed track */}
          <circle cx={cx} cy={cy} r={r} fill="none" stroke="rgba(255,248,236,0.06)" strokeWidth={strokeW + 10} />
          {/* Subtle calibration rings */}
          <circle cx={cx} cy={cy} r={r + 54} fill="none" stroke="rgba(246,223,170,0.16)" strokeWidth={1.5} strokeDasharray="6 8" />
          <circle cx={cx} cy={cy} r={r - 52} fill="#141210" stroke="rgba(246,223,170,0.22)" strokeWidth={1.5} />

          {/* Animated 3D thick slices */}
          {segs.map((seg, idx) => {
            const frac = Math.max(0, seg.pct) / totalPct;
            const segLen = frac * circ;
            const midAngleRad = ((accAngleDeg + frac * 180) * Math.PI) / 180;
            const pop = frame >= seg.at ? clamp01(spring({frame: frame - seg.at, fps, config: MOTION_PRESETS.appleSpring})) : 0;
            const sweep = frame >= seg.at ? easeOutQuart(clamp01((frame - seg.at) / 18)) : 0;
            const isActive = idx === activeIdx;
            const offsetAmt = isActive ? 10 * pop : 0;
            const dx = Math.cos(midAngleRad) * offsetAmt;
            const dy = Math.sin(midAngleRad) * offsetAmt;
            const labelR = r + 76;
            const lx = cx + Math.cos(midAngleRad) * labelR + dx;
            const ly = cy + Math.sin(midAngleRad) * labelR + dy;
            const startOffset = -accLen;
            const color = toneHex[seg.tone];

            accAngleDeg += frac * 360;
            accLen += segLen;

            return (
              <g key={idx} transform={`translate(${dx.toFixed(1)}, ${dy.toFixed(1)})`}>
                {/* 3D dark extrusion bottom thickness */}
                <circle
                  cx={cx}
                  cy={cy + 9}
                  r={r}
                  fill="none"
                  stroke="#0A0908"
                  strokeWidth={strokeW}
                  opacity={sweep * 0.6}
                  strokeDasharray={`${Math.max(0, segLen * sweep - 5).toFixed(2)} ${circ.toFixed(2)}`}
                  strokeDashoffset={startOffset.toFixed(2)}
                  transform={`rotate(-90 ${cx} ${cy + 9})`}
                />
                {/* Luminous slice face */}
                <circle
                  cx={cx}
                  cy={cy}
                  r={r}
                  fill="none"
                  stroke={color}
                  strokeWidth={isActive ? strokeW + 6 : strokeW}
                  strokeDasharray={`${Math.max(0, segLen * sweep - 5).toFixed(2)} ${circ.toFixed(2)}`}
                  strokeDashoffset={startOffset.toFixed(2)}
                  transform={`rotate(-90 ${cx} ${cy})`}
                />
                {/* Outer crisp % label */}
                {sweep > 0.6 && (
                  <text
                    x={lx}
                    y={ly + 8}
                    textAnchor="middle"
                    fill={isActive ? color : '#FFFBF2'}
                    fontFamily={FONT_BLACK}
                    fontSize={isActive ? 30 : 25}
                    style={{paintOrder: 'stroke', stroke: '#141210', strokeWidth: 6, strokeLinejoin: 'round'}}
                  >
                    {seg.pct}%
                  </text>
                )}
              </g>
            );
          })}

          {/* Center Hero Metric */}
          <text x={cx} y={cy - 28} textAnchor="middle" fill="#D4C9B6" fontFamily={FONT_SANS} fontWeight={700} fontSize={26}>
            {props.centerLabel}
          </text>
          <text x={cx} y={cy + 26} textAnchor="middle" fill={PALETTE.goldBright} fontFamily={FONT_BLACK} fontSize={54}>
            {props.centerValue}
          </text>
          {props.centerSub && (
            <text x={cx} y={cy + 62} textAnchor="middle" fill="#AFA594" fontFamily={FONT_SANS} fontWeight={700} fontSize={22}>
              {props.centerSub}
            </text>
          )}
        </svg>
      </MaterialCard>

      {/* Right aligned legend rows with vector icons & proportional bars */}
      <div style={{position: 'absolute', left: 846, right: 110, top: 262, height: 616, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 16, zIndex: 36}}>
        <div style={{display: 'flex', flexDirection: 'column', gap: 14, flex: 1}}>
          {segs.map((seg, idx) => {
            const p = frame >= seg.at ? easeOutQuart(clamp01((frame - seg.at) / 14)) : 0;
            const color = toneHex[seg.tone];
            const isActive = idx === activeIdx;
            const iconName = seg.icon ?? inferRealEstateIcon(`${seg.label} ${seg.sub ?? ''}`, 'floorplan');
            return (
              <div
                key={idx}
                style={{
                  flex: 1,
                  borderRadius: 14,
                  background: isActive ? 'linear-gradient(150deg, #312921, #1B1713)' : 'linear-gradient(150deg, #211D19, #151210)',
                  borderTopWidth: isActive ? 2 : 1,
                  borderRightWidth: isActive ? 2 : 1,
                  borderBottomWidth: isActive ? 2 : 1,
                  borderLeftWidth: 6,
                  borderTopStyle: 'solid',
                  borderRightStyle: 'solid',
                  borderBottomStyle: 'solid',
                  borderLeftStyle: 'solid',
                  borderTopColor: isActive ? color : 'rgba(246,223,170,0.18)',
                  borderRightColor: isActive ? color : 'rgba(246,223,170,0.18)',
                  borderBottomColor: isActive ? color : 'rgba(246,223,170,0.18)',
                  borderLeftColor: color,
                  padding: '14px 26px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 20,
                  opacity: frame >= seg.at ? Math.max(0.2, p) : 0.16,
                  transform: p >= 0.999 ? undefined : `translate3d(${((1 - p) * 24).toFixed(1)}px, 0, 0)`,
                }}
              >
                <div
                  style={{
                    width: 60,
                    height: 60,
                    borderRadius: 14,
                    background: 'rgba(0,0,0,0.30)',
                    ...explicitBorder(1.5, color),
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <RealEstateIcon name={iconName} size={32} color="#FFFBF2" accent={color} />
                </div>
                <div style={{flex: 1, minWidth: 0}}>
                  <div style={{display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 12}}>
                    <span style={{fontFamily: FONT_SERIF, fontSize: 34, color: PALETTE.white, whiteSpace: 'nowrap'}}>{seg.label}</span>
                    <span style={{fontFamily: FONT_BLACK, fontSize: 34, color, whiteSpace: 'nowrap'}}>
                      {seg.displayValue ?? `${seg.pct}%`}
                    </span>
                  </div>
                  <div style={{height: 10, borderRadius: 5, background: 'rgba(0,0,0,0.42)', overflow: 'hidden', marginTop: 8}}>
                    <div style={{width: `${(clamp01(seg.pct / totalPct) * 100 * p).toFixed(1)}%`, height: '100%', borderRadius: 5, background: color}} />
                  </div>
                  {seg.sub && (
                    <div style={{fontFamily: FONT_SANS, fontWeight: 700, fontSize: 24, color: '#CFC6B8', marginTop: 6, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis'}}>
                      {seg.sub}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {props.verdict && (
          <MaterialCard frame={frame} at={props.verdict.at} surface="ivory" style={{padding: '16px 28px', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
            <span style={{fontFamily: FONT_BLACK, fontSize: 30, color: PALETTE.ink}}>
              {props.verdict.text}
            </span>
          </MaterialCard>
        )}
      </div>
    </SceneTransitionRig>
  );
};

/* =====================================================================
 * 46. groupedBarCompare3D — 3D 双方案分组对比柱状图＋差值徽章（赛道四）
 * ===================================================================== */
export const RenderGroupedBarCompare3D: React.FC<{scene: GroupedBarCompare3DScene}> = ({scene}) => {
  const frame = useCurrentFrame();
  const {startFrame, endFrame, props} = scene;
  const groups = props.groups.slice(0, 4);
  const maxVal = Math.max(
    ...groups.flatMap((g) => [g.valA, g.valB]),
    1,
  );
  const tonePalette = {
    vermilion: {front: '#CF4538', top: '#F0776A', side: '#8A251C', text: '#FF9E94'},
    amber: {front: '#C47A1D', top: '#F2B154', side: '#7F4D10', text: '#FFD08A'},
    gold: {front: '#C8983C', top: '#F6DFAA', side: '#825F1D', text: '#F6DFAA'},
    jade: {front: '#1C9972', top: '#5CE2B4', side: '#105B44', text: '#7CF0C7'},
    teal: {front: '#239AA8', top: '#79E2EE', side: '#145B64', text: '#7EE2EE'},
  };
  const palA = tonePalette[props.seriesA.tone ?? 'vermilion'];
  const palB = tonePalette[props.seriesB.tone ?? 'jade'];

  const render3DBar = (x: number, baseY: number, w: number, h: number, pal: typeof palA, label: string, opacity: number) => {
    const dx = 14;
    const dy = -12;
    const topY = baseY - h;
    return (
      <g opacity={opacity}>
        {/* Right 3D face */}
        <polygon points={`${x + w},${topY} ${x + w + dx},${topY + dy} ${x + w + dx},${baseY + dy} ${x + w},${baseY}`} fill={pal.side} />
        {/* Top 3D face */}
        <polygon points={`${x},${topY} ${x + dx},${topY + dy} ${x + w + dx},${topY + dy} ${x + w},${topY}`} fill={pal.top} />
        {/* Front luminous face */}
        <rect x={x} y={topY} width={w} height={h} rx={3} fill={pal.front} stroke="rgba(255,255,255,0.22)" strokeWidth={1.2} />
        {/* Crisp top value */}
        <text x={x + w / 2 + dx * 0.35} y={topY - 22} textAnchor="middle" fill={pal.text} fontFamily={FONT_BLACK} fontSize={28}>
          {label}
        </text>
      </g>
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
        y={96}
        fontSize={58}
      />

      {/* Full-width Architectural Data Stage */}
      <MaterialCard
        frame={frame}
        at={startFrame + 4}
        surface="obsidian"
        style={{position: 'absolute', left: 110, right: 110, top: 262, height: 616, padding: '24px 40px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', zIndex: 36}}
      >
        {/* Top legend & unit bar */}
        <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 28}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 10}}>
              <span style={{width: 22, height: 22, borderRadius: 5, background: palA.front, ...explicitBorder(1.5, palA.top)}} />
              <span style={{fontFamily: FONT_BLACK, fontSize: 28, color: '#FFFBF2'}}>{props.seriesA.name}</span>
            </div>
            <div style={{display: 'flex', alignItems: 'center', gap: 10}}>
              <span style={{width: 22, height: 22, borderRadius: 5, background: palB.front, ...explicitBorder(1.5, palB.top)}} />
              <span style={{fontFamily: FONT_BLACK, fontSize: 28, color: '#FFFBF2'}}>{props.seriesB.name}</span>
            </div>
          </div>
          <div style={{fontFamily: FONT_SANS, fontWeight: 700, fontSize: 26, color: PALETTE.goldBright}}>
            {props.unit ? `单位：${props.unit}` : ''}{props.illustrative ? ' · 对比示意' : ''}
          </div>
        </div>

        {/* 3D Dual Grouped Columns SVG */}
        <svg width={1620} height={416} viewBox="0 0 1620 416" style={{display: 'block'}}>
          {[0.25, 0.5, 0.75, 1].map((lv, idx) => {
            const gy = 332 - lv * 246;
            return <line key={idx} x1={40} y1={gy} x2={1580} y2={gy} stroke="rgba(246,223,170,0.14)" strokeWidth={1.5} strokeDasharray="8 8" />;
          })}
          {/* Ground datum shelf */}
          <polygon points="30,332 1590,332 1574,348 46,348" fill="rgba(246,223,170,0.14)" />
          <line x1={30} y1={332} x2={1590} y2={332} stroke="rgba(246,223,170,0.48)" strokeWidth={2.5} />

          {groups.map((g, idx) => {
            const slotW = 1520 / Math.max(1, groups.length);
            const gx = 50 + idx * slotW + slotW / 2;
            const p = easeOutQuart(clamp01((frame - g.at) / 18));
            const hA = Math.max(24, (g.valA / maxVal) * 238 * p);
            const hB = Math.max(24, (g.valB / maxVal) * 238 * p);
            const topMaxY = 332 - Math.max(hA, hB);
            const iconName = g.icon ?? inferRealEstateIcon(g.label, 'building');

            return (
              <g key={idx}>
                {render3DBar(gx - 88, 332, 74, hA, palA, g.displayA, p)}
                {render3DBar(gx + 8, 332, 74, hB, palB, g.displayB, p)}
                {g.deltaBadge && p > 0.4 && (
                  <g opacity={clamp01((p - 0.4) / 0.5)}>
                    <rect x={gx - 68} y={Math.max(6, topMaxY - 82)} width={136} height={36} rx={18} fill="rgba(24,22,20,0.92)" stroke={PALETTE.goldBright} strokeWidth={1.8} />
                    <text x={gx} y={Math.max(32, topMaxY - 56)} textAnchor="middle" fill={PALETTE.goldBright} fontFamily={FONT_BLACK} fontSize={22}>
                      {g.deltaBadge}
                    </text>
                  </g>
                )}
                {/* Icon + Category label beneath baseline (wide non-overlapping spacing) */}
                <g transform={`translate(${gx}, 382)`}>
                  <RealEstateSvgIcon name={iconName} x={-76} y={-2} size={28} color="#FFFBF2" accent={PALETTE.goldBright} />
                  <text x={8} y={8} textAnchor="middle" fill="#FFFBF2" fontFamily={FONT_BLACK} fontSize={28}>
                    {g.label}
                  </text>
                </g>
              </g>
            );
          })}
        </svg>

        {/* Bottom compact takeaway strip */}
        {props.takeaway && (
          <div
            style={{
              padding: '16px 28px',
              borderRadius: 12,
              background: MATERIAL_STYLES[props.takeaway.surface ?? 'ivory'].bg,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 24,
              opacity: easeOutQuart(clamp01((frame - props.takeaway.at) / 14)),
            }}
          >
            <span style={{fontFamily: FONT_SERIF, fontSize: 34, color: MATERIAL_STYLES[props.takeaway.surface ?? 'ivory'].textMain}}>
              {props.takeaway.title}
            </span>
            <span style={{fontFamily: FONT_SANS, fontWeight: 700, fontSize: 26, color: MATERIAL_STYLES[props.takeaway.surface ?? 'ivory'].isLight ? PALETTE.vermilion : PALETTE.jadeBright}}>
              {props.takeaway.sub}
            </span>
          </div>
        )}
      </MaterialCard>
    </SceneTransitionRig>
  );
};
