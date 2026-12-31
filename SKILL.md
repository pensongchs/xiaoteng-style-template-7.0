---
name: xiaoteng-style-template-7-0
description: 使用小滕视频风格 7.0 模板将单个口播音频或视频制作成 16:9 高定杂志风房产、财经讲解视频。内置 46 款邦泰丝绒光影、3D 空间画廊、环形饼图与 3D 分组柱图、房产配套矢量图标及专属 MG 组件、五赛道反重复导演指令、按文案多生图规范、律动开场与激昂升华片尾、24 类微变调实录音效及一体安装的时间码字幕 3.0 Skill，交付同名 SRT 和 1080p MP4。
---

# 小滕视频风格 7.0 模板（v7.2.0 · 46 款组件 × 字幕 3.0 一体双装）

**安装、部署或更新时，必须同时安装两个 Skill**：
1. `xiaoteng-style-template-7-0`（模板主 Skill）
2. `generate-timestamped-subtitles`（随包内嵌的时间码字幕生成工具 3.0 Skill，位于 `bundled-skills/generate-timestamped-subtitles/`）

在目标电脑执行 `npm run install:skills -- --setup`（或在模板目录按[安装清单](references/跨工具运行指南_Codex.md)补齐系统工具后运行 `npm run setup:whisper`），一次性把**两个 Skill**装好并共享同一份 Whisper.cpp 引擎、多语言 `small` 模型、4 款字体、运行包与渲染浏览器。报告两个 Skill 的安装结果和缺项后停止，不建视频工程、不运行测试或渲染。以下制作步骤仅在收到当期口播素材后执行。

> **7.0 核心能力总览**：
> 1. **先拆字幕再配画面（100% 音画同步）**：丢入单份口播音频后，自动先跑字幕 3.0 拆出逐词时间码，校字后再用 `@句.词` 严丝合缝驱动画面、MG 与音效。
> 2. **46 款高定声明式模块（含 12 款房地产专属 MG + 2 款 3D 空间画廊 + 2 款精雕饼图/分组柱图 + 24 款自研房产配套矢量图标 `RealEstateIcons`）**：覆盖 3D 纵深画廊、扇形实体相片卡组、3D 发光环形饼图、3D 双方案分组对比柱图、楼栋立面选筹、冬至日照光柱、穿堂风/声学衰减、生活圈与嫌恶设施雷达（带地铁/商业/学区/医院/公园/变电站矢量贴图）、有限预算滑块、得房率矩阵切片、买房全账本钱包（内嵌迷你环形占比图）、多维雷达 PK、砍价报价阶梯、30 年生命周期曲线、验房核对夹板、认知反转圆弧舞台等。
> 3. **高品质航拍视频背景 & 关键场景背景图融入**：`npm run fetch:media` 根据每幕文案主题自动下载干净无水印的 1080p 航拍大片作为动态氛围底景（如 `openingHook`、`cometTimeline`、`brassBalanceScale`、`causalArcFlow`、`materialBanners`、`radialMythFlip` 等），同时在关键场景（如 `archiveDiff` 左右对比框、`photoCalloutStage`、`spatialGallery3D`、`fanDeckShowcase`、重点转折页等）主动融入对应文案的高清配图作背景，杜绝整片单调纯色黑底。
> 4. **防雷同画面编排指令 + 16 项导演硬门禁**：严格按[画面编排与组件组合导演指令](references/画面编排与组件组合导演指令.md)执行单期内四防重复与跨期轮换，片头 ≤ 11s，相邻两幕禁止撞同赛道，2 分钟默认 5–8 张定制配图（支持 `--no-images` 降级）。
> 5. **无人物片头/片尾 + 律动开场 × 激昂升华片尾**：片头片尾均无人物，全新双栏片尾保留醒目 **点赞收藏 + 关注双按钮光标点击星爆**；开场默认 `urban_groove (#738)`，片尾默认 `epic_uplift (#680)` / `rousing_anthem (#676)`，搭配 24 类微变调实录音效、60ms 前瞻侧链与 `audioDrops`。

---

## 一、五大赛道与 46 款模块速查（相邻两幕严禁撞同赛道！）

| 视觉赛道 | 核心定位 | 内置模块 (`module`) |
|---|---|---|
| **赛道一 · 开场与叙事锚点** | 钩住前 3–10 秒、极简过渡 | `openingHook`（≤10s）、`hookMontage`、`hookSplitDuel`、`kineticStatement`、`hostMagazineCard` |
| **赛道二 · 定制图文与 3D 空间画廊** | 按文案多生图、3D 景深相框指着图讲 | `spatialGallery3D`、`fanDeckShowcase`、`photoCalloutStage`、`accordionGallery`、`flipRevealCards`、`dossierFolder`、`shredEvidenceList`、`splitPhotoDuel` |
| **赛道三 · 动态 MG 机理与空间物理** | 房产空间/物理/配套雷达仿真 | `buildingElevationLab`、`sunlightSpacingLab`、`windAcousticFlow`、`districtRadiusRadar`、`commuteTimeVsSpace`、`pipSlideSheet`、`cometTimeline`、`causalArcFlow`、`prismForkRibbons`、`policyCompassOrbit`、`framelessFloorLaser`、`brassBalanceScale` |
| **赛道四 · 精雕数据、饼图与算账可视化** | 饼图/3D分组柱/算账/面积/雷达/阶梯 | `donutBreakdownChart`、`groupedBarCompare3D`、`areaEfficiencyBreakdown`、`costLayerWallet`、`radarScoreDuel`、`negotiationPriceLadder`、`housingLifecycleCurve`、`divergingBar3D`、`swissPressureGauge`、`rateWaterfallPair`、`fiscalSankeyFlow`、`dualCitySparkHud`、`economistLadder3D` |
| **赛道五 · 档案对照、清单与升华片尾** | 清单核验、反转与点赞关注片尾 | `inspectionChecklistBoard`、`radialMythFlip`、`newsprintCommunique`、`archiveDiff`、`materialBanners`、`slashedConsensus`、`threeMaterialPillars`、`ivoryMagazineOutro`（无人物点赞+关注） |

---

## 二、标准出片 8 步流程

将本 Skill 所在目录记作 `SKILL_ROOT`，单期输出工作目录记作 `PROJECT_ROOT`。**严禁在 `SKILL_ROOT` 内制作单期工程！**

1. **初始化工程**：`node "<SKILL_ROOT>/scripts/create-project.mjs" "<PROJECT_ROOT>" && cd "<PROJECT_ROOT>" && npm run setup`
2. **字幕 3.0 先拆字幕**：`npm run captions -- "/绝对路径/口播音频.mp3" "当期中文主题"`（自动产出三份时间码文件与 `work/captions-draft.json`；校对同音错字和违禁词，**只改字不改帧号**）。
3. **按导演指令编排 `src/episode.json`**：先读[画面编排与组件组合导演指令](references/画面编排与组件组合导演指令.md)，检查近期工程主动轮换开场与主力组件；设 `schemaVersion: "7.0.0"`、`isDemo: false`、`captions: []`，用 `@句.词` 绑定全部切点与动画，运行 `npm run align`。
4. **定制配图 & 辅助实景**：按 `work/media-tasks.json` 生成 5–8 张风格统一配图（无生图环境传 `--no-images` 并设 `"noImages": true`）；运行 `npm run fetch:media`，目检后 `npm run media:approve`。
5. **音频合成**：开场 `urban_groove`/`urban_pulse`，中段 `driving_strings`/`hazy_beat`，片尾 `epic_uplift`/`rousing_anthem`，金句加 `audioDrops`，运行 `npm run build:audio` 并核对人声清晰余量。
6. **16 项导演质检与类型检查**：`npm run typecheck && npm run plan:check`
7. **全片抽帧目检**：`npm run stills`，逐张查看 `preview/` 与总览图确认无压字、无越界、无逗号、无重复堆砌。
8. **渲染广播级母带成片**：`npm run render`（输出同名 `.srt` 与 `-14 LUFS / ≤ -1.0 dBFS` 的 1080p `.mp4`）。

---

## 三、深度参考手册索引

- **[画面编排与组件组合导演指令](references/画面编排与组件组合导演指令.md)** — **必读**：音画同步四步、10 类房产语义多候选矩阵、单期四防重、跨期轮换与 5 套蓝图范例
- [组件与模块目录](references/组件与模块目录.md) — 46 款模块完整字段索引
- [视觉与五材质规范](references/视觉与五材质规范.md) — V9.0 邦泰丝绒五材质、6 套动效性格与防坑清单
- [音效与混音手册](references/音效与混音手册.md) — 8 首实听精选 BGM + 24 类音效 ID + 前瞻侧链与 `audioDrops`
- [字幕 3.0 与素材取材指南](references/字幕3.0与素材取材指南.md) — 多生图 3 大预设与无人物安全区规范
- [跨工具运行指南](references/跨工具运行指南_Codex.md) — **双 Skill 一键安装**、macOS / Windows 依赖与 `--no-images` 降级指南
