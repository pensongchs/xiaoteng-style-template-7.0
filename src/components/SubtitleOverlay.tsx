import React from 'react';
import {useCurrentFrame} from 'remotion';
import type {CaptionEntry} from '../types/episode';
import {FONT_SANS, PALETTE, clamp01, explicitBorder} from './DesignSystem';

/**
 * 底部居中无标点关键词高亮字幕 + 随真实人声 RMS 响度跳动的 4 柱音频均衡器
 * 零 backdropFilter 闪跳，自动在暖炭黑曜与暖象牙浅底间切换。
 */
export const SubtitleOverlay: React.FC<{
  captions: CaptionEntry[];
  voiceLevels: number[];
  accentColor?: string;
  lightTheme?: boolean;
}> = ({captions, voiceLevels, accentColor = PALETTE.goldBright, lightTheme = false}) => {
  const frame = useCurrentFrame();
  const active = captions.find((c) => frame >= c.startFrame && frame < c.endFrame);
  if (!active) return null;

  const fadeIn = clamp01((frame - active.startFrame) / 4);
  const fadeOut = clamp01((active.endFrame - frame) / 4);
  const opacity = 0.72 + 0.28 * Math.min(fadeIn, fadeOut);
  const yOffset = (1 - fadeIn) * 6;

  const level = voiceLevels[Math.min(voiceLevels.length - 1, Math.max(0, frame))] ?? 0.35;
  const bars = [0, 1, 2, 3].map((i) => {
    const wave = 0.52 + 0.48 * Math.sin(frame * 0.48 + i * 1.5);
    return Math.max(5, Math.min(22, 5 + level * 19 * wave));
  });

  const renderHighlighted = (text: string, hl: string[] = []) => {
    const valid = hl.filter((w) => w && text.includes(w));
    if (!valid.length) return text;
    const escaped = valid.map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|');
    const regex = new RegExp(`(${escaped})`, 'g');
    const parts = text.split(regex);
    return parts.map((part, idx) => {
      const isHl = valid.includes(part);
      return (
        <span
          key={idx}
          style={
            isHl
              ? {
                  color: lightTheme ? '#B83226' : accentColor,
                  fontWeight: 700,
                }
              : undefined
          }
        >
          {part}
        </span>
      );
    });
  };

  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: 30,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 95,
        pointerEvents: 'none',
        opacity,
        transform: `translate3d(0, ${yOffset.toFixed(1)}px, 0)`,
      }}
    >
      <div
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 16,
          padding: '10px 30px 10px 22px',
          borderRadius: 10,
          background: lightTheme
            ? 'linear-gradient(172deg, rgba(250, 246, 238, 0.98), rgba(238, 230, 215, 0.98))'
            : 'linear-gradient(172deg, rgba(26, 23, 20, 0.95), rgba(16, 14, 12, 0.97))',
          ...explicitBorder(1.5, lightTheme ? 'rgba(170, 138, 84, 0.56)' : 'rgba(246, 223, 170, 0.30)'),
          boxShadow: lightTheme
            ? '0 10px 28px rgba(24, 18, 10, 0.16), inset 0 1px 0 rgba(255,255,255,0.96)'
            : '0 12px 32px rgba(0, 0, 0, 0.48), inset 0 1px 0 rgba(255, 246, 226, 0.16)',
          maxWidth: '90%',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            paddingRight: 12,
            borderRightWidth: 1,
            borderRightStyle: 'solid',
            borderRightColor: lightTheme ? 'rgba(24,22,20,0.16)' : 'rgba(255,255,255,0.18)',
          }}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path d="M4 9.5H8.2L13.5 5V19L8.2 14.5H4V9.5Z" fill={lightTheme ? '#B83226' : accentColor} opacity={0.95} />
          </svg>
          <div style={{display: 'flex', alignItems: 'center', gap: 3, height: 22}}>
            {bars.map((h, idx) => (
              <div
                key={idx}
                style={{
                  width: 3,
                  height: h,
                  borderRadius: 2,
                  background: lightTheme ? '#B83226' : accentColor,
                }}
              />
            ))}
          </div>
        </div>

        <div
          style={{
            fontFamily: FONT_SANS,
            fontSize: 34,
            fontWeight: 700,
            lineHeight: 1.24,
            letterSpacing: '0.03em',
            color: lightTheme ? '#181614' : '#FFFBF2',
            whiteSpace: 'nowrap',
          }}
        >
          {renderHighlighted(active.text, active.hl)}
        </div>
      </div>
    </div>
  );
};
