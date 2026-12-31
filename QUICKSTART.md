# 小滕视频风格 7.0 快速上手（双 Skill 一体安装）

## 1. 一键安装模板 + 字幕 3.0 双 Skill（只需一次）
```bash
npm run install:skills -- --setup
```
同时安装并配置：
- `xiaoteng-style-template-7-0`（模板主 Skill · 42 款组件）
- `generate-timestamped-subtitles`（时间码字幕生成工具 3.0 Skill · 共享模型不重复下载）

## 2. 新建单期工程（严禁在 Skill 目录内直接做片）
```bash
node "<SKILL_ROOT>/scripts/create-project.mjs" "/路径/我的新视频"
cd "/路径/我的新视频"
npm run setup
```

## 3. 丢入单个口播音频 → 自动先拆字幕再匹配画面
```bash
npm run captions -- "/路径/口播.mp3" "当期中文主题"
# 校对 work/captions-draft.json，按 references/画面编排与组件组合导演指令.md 编排 42 款组件
npm run align        # @句.词 严格对轨并生成 work/media-tasks.json
npm run fetch:media  # 下载实景辅助航拍（按任务生成 5-8 张定制配图）
npm run media:approve
npm run build:audio  # 合成律动开场+激昂片尾 BGM 与 24 类微变调音效
npm run typecheck && npm run plan:check && npm run stills && npm run render
```

> 无生图工具环境：运行 `npm run plan:check -- --no-images` 与 `npm run render -- --no-images`，并在 `src/episode.json` 中设 `"noImages": true`。
