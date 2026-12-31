import React from 'react';

/**
 * 小滕视频风格 7.0 · 自研多层次房产与城市配套矢量图标库
 * -------------------------------------------------------------------
 * 严禁系统 Emoji；全部采用圆润精致的双色层次建筑/财经/城市配套矢量图形。
 * 同时提供：
 *  - RealEstateIcon    （HTML/React 卡片容器内使用）
 *  - RealEstateSvgIcon （SVG <g> 坐标系内直接嵌套使用）
 *  - inferRealEstateIcon(label)（按文案关键词自动匹配对应贴图）
 */
export type RealEstateIconName =
  | 'subway'
  | 'mall'
  | 'school'
  | 'hospital'
  | 'park'
  | 'highway'
  | 'power'
  | 'bus'
  | 'building'
  | 'house'
  | 'elevator'
  | 'sun'
  | 'wind'
  | 'floorplan'
  | 'ruler'
  | 'crane'
  | 'wallet'
  | 'contract'
  | 'hammer'
  | 'water'
  | 'shield'
  | 'tag'
  | 'trendUp'
  | 'trendDown';

export function inferRealEstateIcon(text: string | undefined, fallback: RealEstateIconName = 'building'): RealEstateIconName {
  if (!text) return fallback;
  const s = text.trim();
  if (/地铁|轨交|轻轨|换乘|站点/.test(s)) return 'subway';
  if (/公交|巴士|接驳|枢纽/.test(s)) return 'bus';
  if (/商业|商圈|商场|综合体|万象|购物|超市|街区/.test(s)) return 'mall';
  if (/学校|学区|小学|中学|教育|名校|幼儿园/.test(s)) return 'school';
  if (/医院|三甲|医疗|诊所|急救|健康/.test(s)) return 'hospital';
  if (/公园|绿地|江景|湖景|河滨|景观|森林|湿地/.test(s)) return 'park';
  if (/高架|快速路|主干道|立交|高速|路噪|车流|通勤/.test(s)) return 'highway';
  if (/变电站|高压|垃圾|加油站|殡仪|嫌恶|铁塔|配电/.test(s)) return 'power';
  if (/电梯|轿厢|梯户|等待|高峰/.test(s)) return 'elevator';
  if (/采光|日照|冬至|太阳|西晒|阳光|隔热/.test(s)) return 'sun';
  if (/通风|穿堂风|风向|新风|空气|潮湿|闷热/.test(s)) return 'wind';
  if (/户型|公摊|套内|得房|空间|格局|赠送|动线|面积/.test(s)) return 'floorplan';
  if (/标尺|间距|米|进深|开间|面宽|层高|测量/.test(s)) return 'ruler';
  if (/期房|工地|塔吊|施工|交房|交付|烂尾|建设/.test(s)) return 'crane';
  if (/首付|房款|总价|预算|现金|银行|贷款|月供|资金|存款|账本/.test(s)) return 'wallet';
  if (/契税|税费|中介|佣金|合同|签约|产权|备案|证|手续/.test(s)) return 'contract';
  if (/装修|家具|家电|硬装|软装|精装|毛坯|改造|维修/.test(s)) return 'hammer';
  if (/漏水|渗水|返潮|防水|水电|水管|排水|雨/.test(s)) return 'water';
  if (/备用|保障|安全|风险|物业|避坑|核查|兜底|保值/.test(s)) return 'shield';
  if (/砍价|折扣|优惠|底价|让利|挂牌|报价|返点|团购|价签/.test(s)) return 'tag';
  if (/涨|上升|升值|领跑|增长|抬升/.test(s)) return 'trendUp';
  if (/跌|下降|衰减|下跌|回调|折价|缩水/.test(s)) return 'trendDown';
  if (/住宅|洋房|别墅|独栋|底商|老破小|家|小区|房子|居住/.test(s)) return 'house';
  return fallback;
}

interface GlyphProps {
  color: string;
  accent: string;
}

const renderGlyphPaths = (name: RealEstateIconName, {color, accent}: GlyphProps) => {
  switch (name) {
    case 'subway':
      return (
        <g strokeLinecap="round" strokeLinejoin="round">
          <rect x="6" y="3.5" width="12" height="12.5" rx="3" fill={accent} fillOpacity="0.24" stroke={color} strokeWidth="1.9" />
          <rect x="8.2" y="5.8" width="7.6" height="4.4" rx="1" fill={color} fillOpacity="0.92" />
          <circle cx="9.4" cy="13.1" r="1.1" fill={accent} />
          <circle cx="14.6" cy="13.1" r="1.1" fill={accent} />
          <path d="M9 16.5 L6.8 20.5 M15 16.5 L17.2 20.5 M8.5 18.8 L15.5 18.8" stroke={color} strokeWidth="1.8" fill="none" />
        </g>
      );
    case 'mall':
      return (
        <g strokeLinecap="round" strokeLinejoin="round">
          <path d="M4.5 9.5 L19.5 9.5 L18.2 20 L5.8 20 Z" fill={accent} fillOpacity="0.22" stroke={color} strokeWidth="1.8" />
          <path d="M3.5 9.5 L5.2 4.5 L18.8 4.5 L20.5 9.5 Z" fill={accent} fillOpacity="0.7" stroke={color} strokeWidth="1.7" />
          <path d="M9 9.5 L9 6 M15 9.5 L15 6" stroke={color} strokeWidth="1.4" />
          <rect x="9.5" y="13.5" width="5" height="6.5" rx="0.8" fill={color} fillOpacity="0.85" />
        </g>
      );
    case 'school':
      return (
        <g strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 3.5 L20 7.6 L12 11.7 L4 7.6 Z" fill={accent} fillOpacity="0.75" stroke={color} strokeWidth="1.8" />
          <path d="M6.8 9.2 L6.8 15.2 C6.8 17.1 9.1 18.5 12 18.5 C14.9 18.5 17.2 17.1 17.2 15.2 L17.2 9.2" fill={accent} fillOpacity="0.2" stroke={color} strokeWidth="1.8" />
          <path d="M19.8 7.8 L19.8 14.5" stroke={accent} strokeWidth="1.9" />
          <circle cx="19.8" cy="15.3" r="1.2" fill={accent} />
        </g>
      );
    case 'hospital':
      return (
        <g strokeLinecap="round" strokeLinejoin="round">
          <rect x="4" y="4" width="16" height="16" rx="3.5" fill={accent} fillOpacity="0.22" stroke={color} strokeWidth="1.9" />
          <path d="M12 7.5 L12 16.5 M7.5 12 L16.5 12" stroke={accent} strokeWidth="3.2" />
          <path d="M12 7.5 L12 16.5 M7.5 12 L16.5 12" stroke={color} strokeWidth="1.5" />
        </g>
      );
    case 'park':
      return (
        <g strokeLinecap="round" strokeLinejoin="round">
          <circle cx="9.2" cy="9.2" r="4.6" fill={accent} fillOpacity="0.55" stroke={color} strokeWidth="1.7" />
          <circle cx="15.4" cy="10.4" r="3.6" fill={accent} fillOpacity="0.35" stroke={color} strokeWidth="1.6" />
          <path d="M9.2 13.8 L9.2 20 M15.4 14 L15.4 20 M4.5 20 L19.5 20" stroke={color} strokeWidth="1.9" fill="none" />
        </g>
      );
    case 'highway':
      return (
        <g strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 15.5 L21 15.5" stroke={color} strokeWidth="2.4" />
          <path d="M3 11.2 Q12 6.8 21 11.2" fill="none" stroke={accent} strokeWidth="2.2" />
          <path d="M7 11.5 L7 20 M17 11.5 L17 20 M4.5 15.5 L5.8 11 M19.5 15.5 L18.2 11" stroke={color} strokeWidth="1.7" />
          <path d="M10.5 15.5 L13.5 15.5" stroke={accent} strokeWidth="1.8" strokeDasharray="2 2" />
        </g>
      );
    case 'power':
      return (
        <g strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 3 L16.5 20.5 M12 3 L7.5 20.5 M6 9 L18 9 M7.5 14 L16.5 14" stroke={color} strokeWidth="1.8" fill="none" />
          <path d="M12 3 L9 14 M12 3 L15 14" stroke={accent} strokeWidth="1.3" fill="none" opacity="0.85" />
          <polygon points="13.2,8.5 10.6,12.8 12.6,12.8 11.2,16.8 14.4,11.8 12.4,11.8" fill={accent} />
        </g>
      );
    case 'bus':
      return (
        <g strokeLinecap="round" strokeLinejoin="round">
          <rect x="5" y="4" width="14" height="13.5" rx="2.8" fill={accent} fillOpacity="0.22" stroke={color} strokeWidth="1.9" />
          <line x1="5" y1="11.2" x2="19" y2="11.2" stroke={color} strokeWidth="1.5" />
          <circle cx="8.5" cy="14.6" r="1.2" fill={accent} />
          <circle cx="15.5" cy="14.6" r="1.2" fill={accent} />
          <path d="M7.5 17.8 L7.5 20 M16.5 17.8 L16.5 20" stroke={color} strokeWidth="2.1" />
        </g>
      );
    case 'building':
      return (
        <g strokeLinecap="round" strokeLinejoin="round">
          <rect x="5" y="3.5" width="9.5" height="17" rx="1.2" fill={accent} fillOpacity="0.22" stroke={color} strokeWidth="1.8" />
          <rect x="14.5" y="9" width="5" height="11.5" rx="1" fill={accent} fillOpacity="0.45" stroke={color} strokeWidth="1.7" />
          <path d="M7.8 7 H9.2 M10.6 7 H12 M7.8 10.5 H9.2 M10.6 10.5 H12 M7.8 14 H9.2 M10.6 14 H12" stroke={accent} strokeWidth="1.8" />
          <path d="M9.7 20.5 V17.2" stroke={color} strokeWidth="1.8" />
        </g>
      );
    case 'house':
      return (
        <g strokeLinecap="round" strokeLinejoin="round">
          <path d="M3.5 11.2 L12 4 L20.5 11.2" fill="none" stroke={accent} strokeWidth="2.2" />
          <path d="M6 9.8 L6 19.5 L18 19.5 L18 9.8" fill={accent} fillOpacity="0.2" stroke={color} strokeWidth="1.8" />
          <rect x="9.8" y="13.5" width="4.4" height="6" rx="0.8" fill={color} fillOpacity="0.86" />
        </g>
      );
    case 'elevator':
      return (
        <g strokeLinecap="round" strokeLinejoin="round">
          <rect x="5" y="3.5" width="14" height="17" rx="2" fill={accent} fillOpacity="0.2" stroke={color} strokeWidth="1.8" />
          <line x1="12" y1="3.5" x2="12" y2="20.5" stroke={color} strokeWidth="1.5" opacity="0.65" />
          <path d="M8.5 13 L8.5 8.5 M6.8 10.2 L8.5 8.5 L10.2 10.2" stroke={accent} strokeWidth="1.8" fill="none" />
          <path d="M15.5 11 L15.5 15.5 M13.8 13.8 L15.5 15.5 L17.2 13.8" stroke={color} strokeWidth="1.8" fill="none" />
        </g>
      );
    case 'sun':
      return (
        <g strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="4.6" fill={accent} fillOpacity="0.65" stroke={color} strokeWidth="1.8" />
          <path d="M12 2.8 V5.2 M12 18.8 V21.2 M2.8 12 H5.2 M18.8 12 H21.2 M5.4 5.4 L7.2 7.2 M16.8 16.8 L18.6 18.6 M18.6 5.4 L16.8 7.2 M7.2 16.8 L5.4 18.6" stroke={accent} strokeWidth="1.9" />
        </g>
      );
    case 'wind':
      return (
        <g strokeLinecap="round" strokeLinejoin="round" fill="none">
          <path d="M3.5 9.2 H14.5 C16.3 9.2 17.5 7.9 17.5 6.4 C17.5 4.9 16.2 4 14.8 4" stroke={accent} strokeWidth="2.1" />
          <path d="M3.5 13.5 H18.2 C19.8 13.5 21 14.6 21 16.2 C21 17.8 19.6 19 18 19" stroke={color} strokeWidth="2" />
          <path d="M5.5 17.2 H13.5" stroke={accent} strokeWidth="1.9" opacity="0.8" />
        </g>
      );
    case 'floorplan':
      return (
        <g strokeLinecap="round" strokeLinejoin="round">
          <rect x="4" y="4" width="16" height="16" rx="1.5" fill={accent} fillOpacity="0.18" stroke={color} strokeWidth="1.9" />
          <path d="M4 12.2 H11 M14.8 12.2 H20 M12.2 4 V9" stroke={color} strokeWidth="1.7" fill="none" />
          <path d="M11 12.2 A3.8 3.8 0 0 1 14.8 16" fill="none" stroke={accent} strokeWidth="1.8" strokeDasharray="1.8 1.6" />
          <line x1="11" y1="12.2" x2="11" y2="16" stroke={accent} strokeWidth="1.8" />
        </g>
      );
    case 'ruler':
      return (
        <g strokeLinecap="round" strokeLinejoin="round">
          <rect x="3.5" y="8" width="17" height="8" rx="1.4" fill={accent} fillOpacity="0.28" stroke={color} strokeWidth="1.8" />
          <path d="M7.5 8 V11.5 M11 8 V12.8 M14.5 8 V11.5 M18 8 V12.2" stroke={color} strokeWidth="1.6" />
        </g>
      );
    case 'crane':
      return (
        <g strokeLinecap="round" strokeLinejoin="round" fill="none">
          <path d="M8 20.5 V4.5 M5.5 20.5 H11.5" stroke={color} strokeWidth="2" />
          <path d="M3.5 6.8 L20.5 6.8 L8 3.8 Z" fill={accent} fillOpacity="0.35" stroke={color} strokeWidth="1.7" />
          <path d="M17.5 6.8 V13.5" stroke={accent} strokeWidth="1.8" />
          <rect x="15.7" y="13.5" width="3.6" height="3" rx="0.6" fill={accent} stroke={color} strokeWidth="1.3" />
        </g>
      );
    case 'wallet':
      return (
        <g strokeLinecap="round" strokeLinejoin="round">
          <rect x="3.5" y="5.5" width="17" height="13.5" rx="2.5" fill={accent} fillOpacity="0.22" stroke={color} strokeWidth="1.9" />
          <path d="M14.2 10.2 H20.5 V14.6 H14.2 C13 14.6 12.2 13.7 12.2 12.4 C12.2 11.1 13 10.2 14.2 10.2 Z" fill={accent} fillOpacity="0.72" stroke={color} strokeWidth="1.6" />
          <circle cx="14.9" cy="12.4" r="1.05" fill={color} />
        </g>
      );
    case 'contract':
      return (
        <g strokeLinecap="round" strokeLinejoin="round">
          <path d="M5.5 3.5 H15 L18.8 7.3 V20.5 H5.5 Z" fill={accent} fillOpacity="0.2" stroke={color} strokeWidth="1.8" />
          <path d="M8.5 9.2 H15.5 M8.5 12.5 H15.5 M8.5 15.8 H12" stroke={color} strokeWidth="1.6" />
          <circle cx="15.2" cy="16.4" r="2.1" fill={accent} stroke={color} strokeWidth="1.2" />
        </g>
      );
    case 'hammer':
      return (
        <g strokeLinecap="round" strokeLinejoin="round">
          <path d="M13.5 9.5 L6.2 16.8 C5.5 17.5 5.5 18.6 6.2 19.3 C6.9 20 8 20 8.7 19.3 L16 12" fill={accent} fillOpacity="0.32" stroke={color} strokeWidth="1.8" />
          <path d="M11.6 7.4 L14.5 4.5 L19.8 9.8 L16.9 12.7 Z" fill={accent} fillOpacity="0.82" stroke={color} strokeWidth="1.7" />
        </g>
      );
    case 'water':
      return (
        <g strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 3.5 C12 3.5 5.5 11.2 5.5 14.8 C5.5 18.4 8.4 20.8 12 20.8 C15.6 20.8 18.5 18.4 18.5 14.8 C18.5 11.2 12 3.5 12 3.5 Z" fill={accent} fillOpacity="0.45" stroke={color} strokeWidth="1.9" />
          <path d="M9.5 14.6 C9.5 16.2 10.6 17.3 12 17.5" fill="none" stroke={color} strokeWidth="1.6" />
        </g>
      );
    case 'shield':
      return (
        <g strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 3.5 L19 6.5 V12 C19 16.2 15.8 19.2 12 20.8 C8.2 19.2 5 16.2 5 12 V6.5 Z" fill={accent} fillOpacity="0.28" stroke={color} strokeWidth="1.9" />
          <path d="M9 12 L11.2 14.2 L15.4 9.8" fill="none" stroke={accent} strokeWidth="2.4" />
        </g>
      );
    case 'tag':
      return (
        <g strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 12.2 V4.5 H11.8 L20 12.8 L12.8 20 Z" fill={accent} fillOpacity="0.32" stroke={color} strokeWidth="1.9" />
          <circle cx="8.2" cy="8.2" r="1.4" fill={accent} stroke={color} strokeWidth="1.2" />
        </g>
      );
    case 'trendUp':
      return (
        <g strokeLinecap="round" strokeLinejoin="round" fill="none">
          <path d="M3.5 17.5 L9.5 11.5 L13.5 15 L20.2 7.2" stroke={accent} strokeWidth="2.4" />
          <path d="M15.4 7.2 H20.2 V12" stroke={color} strokeWidth="2.2" />
        </g>
      );
    case 'trendDown':
      return (
        <g strokeLinecap="round" strokeLinejoin="round" fill="none">
          <path d="M3.5 7 L9.5 13 L13.5 9.5 L20.2 17" stroke={accent} strokeWidth="2.4" />
          <path d="M15.4 17 H20.2 V12.2" stroke={color} strokeWidth="2.2" />
        </g>
      );
  }
};

export interface RealEstateIconProps {
  name: RealEstateIconName;
  size?: number;
  color?: string;
  accent?: string;
  style?: React.CSSProperties;
}

export const RealEstateIcon: React.FC<RealEstateIconProps> = ({
  name,
  size = 34,
  color = '#FFFBF2',
  accent = '#F6DFAA',
  style,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    style={{display: 'block', flexShrink: 0, ...style}}
  >
    {renderGlyphPaths(name, {color, accent})}
  </svg>
);

export interface RealEstateSvgIconProps {
  name: RealEstateIconName;
  x: number;
  y: number;
  size?: number;
  color?: string;
  accent?: string;
}

/** 用于 SVG <g> 画布内精确居中定位（x, y 为图标中心坐标） */
export const RealEstateSvgIcon: React.FC<RealEstateSvgIconProps> = ({
  name,
  x,
  y,
  size = 28,
  color = '#FFFBF2',
  accent = '#F6DFAA',
}) => {
  const s = size / 24;
  return (
    <g transform={`translate(${(x - size / 2).toFixed(2)}, ${(y - size / 2).toFixed(2)}) scale(${s.toFixed(4)})`}>
      {renderGlyphPaths(name, {color, accent})}
    </g>
  );
};
