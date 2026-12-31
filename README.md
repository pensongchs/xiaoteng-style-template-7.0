# 小滕视频风格 7.0 模板（`xiaoteng-style-template-7.0`）

> **定位**：面向房产/财经知识创作者的 **46 款高定组件（含 3D 空间画廊、环形饼图、3D 分组柱图与 24 款房产配套矢量图标）× 五赛道反重复 × 字幕 3.0 双 Skill 一体安装** 单音频直出 1080p 视频模板。

## 7.0 核心亮点

- **46 款声明式模块（含 12 款房地产专属 MG + 2 款 3D 空间画廊 + 2 款精雕数据图表 + `RealEstateIcons` 24 款矢量配套贴图）**：覆盖 3D 纵深画廊、扇形实体相片卡组、3D 厚切环形饼图、3D 分组对比柱图、楼栋立面选筹（含窗格/阳台/电梯钢缆）、冬至日照光柱（含绿植与量角器）、穿堂风（含极简室内家具）/隔音模拟、生活圈与嫌恶设施雷达（带地铁/商圈/医院/学校/公园/变电站矢量贴图）、有限预算双轴滑块、得房率矩阵切片、买房全账本钱包（内嵌迷你环形图）、多维雷达 PK、砍价阶梯、30 年生命周期曲线、验房核对夹板、认知反转圆弧舞台等。
- **高品质航拍视频背景 + 关键场景配图融入**：自动按当期文案主题下载干净无水印的 1080p 航拍大片作为动态氛围底景，并在关键对比与转折场景（如 `archiveDiff` 双页对比框、`spatialGallery3D`、`fanDeckShowcase`、`photoCalloutStage` 等）融入对应定制配图，画面层次丰满通透。
- **防雷同画面编排指令**：内置[画面编排与组件组合导演指令](references/画面编排与组件组合导演指令.md)，涵盖 10 类房产语义多候选选型矩阵、单期四防重、跨期轮换规则与 5 套差异化蓝图范例。
- **双 Skill 一体安装**：运行 `npm run install:skills -- --setup` 一次装齐 **`xiaoteng-style-template-7-0`** 与 **`generate-timestamped-subtitles`（字幕 3.0）**，共用同一份 Whisper.cpp 引擎和模型缓存，丢入音频自动先拆字幕再配画面。
- **邦泰 V9.0 丝绒光影 × 无人物点赞关注片尾**：四层丝绒五材质、黄金三字体、标题零逗号、180° 零压字表盘、全新双栏片尾保留醒目点赞收藏＋关注双按钮光标点击星爆。
- **律动开场 × 激昂升华片尾 × 24 类微变调音效**：`urban_groove (#738)` 节奏开场 + `epic_uplift (#680)` / `rousing_anthem (#676)` 激昂片尾 + 60ms 前瞻侧链 + `audioDrops` 金句停顿抽离 + `-14 LUFS` 广播级母带。

## 画面效果预览

### 1. 7.0 精雕总览与房产专属 MG 矩阵

![小滕视频风格 7.0 精雕改造对比总览](previews/17_7.0%E7%B2%BE%E9%9B%95%E6%94%B9%E9%80%A0%E5%AF%B9%E6%AF%94%E6%80%BB%E8%A7%88.jpg)

### 2. 空间感画廊与精雕数据图表（7.0 新增）

| 3D 纵深立体画廊（`spatialGallery3D`） | 3D 扇形展开相片卡组（`fanDeckShowcase`） |
| :---: | :---: |
| ![3D 纵深立体画廊](previews/13_spatialGallery3D.jpg) | ![3D 扇形展开相片卡组](previews/14_fanDeckShowcase.jpg) |

| 3D 厚切发光环形饼图（`donutBreakdownChart`） | 3D 双方案分组对比柱图（`groupedBarCompare3D`） |
| :---: | :---: |
| ![3D 厚切发光环形饼图](previews/15_donutBreakdownChart.jpg) | ![3D 双方案分组对比柱图](previews/16_groupedBarCompare3D.jpg) |

### 3. 开场反差、图文标图与无人物点赞片尾

| 斜切金光双图开场（`hookSplitDuel`） | 光学靶点引线标图舞台（`photoCalloutStage`） |
| :---: | :---: |
| ![斜切金光双图开场](previews/01_s0_open_hookSplitDuel_f108.jpg) | ![光学靶点引线标图舞台](previews/02_s1_callout_photoCalloutStage_f247.jpg) |

| 手风琴多图展开画廊（`accordionGallery`） | 无人物点赞＋关注双按钮片尾（`ivoryMagazineOutro`） |
| :---: | :---: |
| ![手风琴多图展开画廊](previews/04_s3_gallery_accordionGallery_f506.jpg) | ![无人物点赞关注双按钮片尾](previews/07_s6_outro_ivoryMagazineOutro_f862.jpg) |

### 4. 实景融入对照、自适应天平与房产专属 MG

| 双页档案对比＋实景配图融入（`archiveDiff`） | 航拍底景＋拉丝黄铜物理天平（`brassBalanceScale`） |
| :---: | :---: |
| ![双页档案对比配图融入](previews/18_archiveDiff_%E9%85%8D%E5%9B%BE%E8%9E%8D%E5%85%A5.jpg) | ![航拍底景拉丝黄铜物理天平](previews/19_brassBalanceScale_%E8%87%AA%E9%80%82%E5%BA%94%E9%98%B2%E6%BA%A2%E5%87%BA.jpg) |

| 得房率与公摊矩阵切片（`areaEfficiencyBreakdown`） | 六维蛛网雷达双盘 PK（`radarScoreDuel`） |
| :---: | :---: |
| ![得房率与公摊矩阵切片](previews/11_areaEfficiencyBreakdown.jpg) | ![六维蛛网雷达双盘 PK](previews/12_radarScoreDuel.jpg) |

## 快速开始与文档导航

- [快速上手指南（QUICKSTART.md）](QUICKSTART.md) — 双 Skill 一体安装与出片步骤
- [模板主入口（SKILL.md）](SKILL.md) — 46 款模块总览与标准 8 步流程
- [画面编排与组件组合导演指令](references/%E7%94%BB%E9%9D%A2%E7%BC%96%E6%8E%92%E4%B8%8E%E7%BB%84%E4%BB%B6%E7%BB%84%E5%90%88%E5%AF%BC%E6%BC%94%E6%8C%87%E4%BB%A4.md)
- [46 款组件与模块目录](references/%E7%BB%84%E4%BB%B6%E4%B8%8E%E6%A8%A1%E5%9D%97%E7%9B%AE%E5%BD%95.md)
- [字幕 3.0 与素材取材指南](references/%E5%AD%97%E5%B9%953.0%E4%B8%8E%E7%B4%A0%E6%9D%90%E5%8F%96%E6%9D%90%E6%8C%87%E5%8D%97.md)
- [音效与混音手册](references/%E9%9F%B3%E6%95%88%E4%B8%8E%E6%B7%B7%E9%9F%B3%E6%89%8B%E5%86%8C.md)
