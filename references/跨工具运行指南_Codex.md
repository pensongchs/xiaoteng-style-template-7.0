# 小滕视频风格 7.0 双 Skill 安装与跨工具运行指南

## 一、安装模板时必须一并装好两个 Skill

学员电脑只需运行一条命令（自动识别 `~/.codex/skills` 或 `~/.agents/skills`，也可通过 `--target <目录>` 指定）：

```bash
npm run install:skills -- --setup
```

该命令会同时安装/更新两个 Skill 并共享同一份本机缓存（`~/.cache/xiaoteng-template-7-0/`，不重复下载模型）：
1. **`xiaoteng-style-template-7-0`**（模板主 Skill · 42 款组件与 16 项导演门禁）
2. **`generate-timestamped-subtitles`**（随包内嵌的时间码字幕生成工具 3.0 Skill · 写入 `engine.json` 指向主模板引擎）

### 系统前置工具
- Node.js ≥ 20.18 + npm
- FFmpeg 与 ffprobe ≥ 5.0（macOS：`brew install ffmpeg`；Windows：`winget install Gyan.FFmpeg`）
- Whisper.cpp 1.5.5 编译工具（macOS 需要 Xcode Command Line Tools；兼容复用 `~/.cache/xiaoteng-template-6-5/whisper.cpp` 与 `WHISPER_BIN` / `WHISPER_MODEL`）

### `npm run setup:whisper` 自动准备的内容
- Remotion 4.0.484、React 19.2.7、TypeScript 5.9.3（复用 `~/.codex/shared-node-dependencies/` 共享运行组如存在）
- 4 款免费商用字体（`HealthReg.ttf`、`HealthBold.ttf`、`PHBlack.woff2`、`JCSong.ttf`，SHA256 校验）
- Remotion Chrome Headless Shell
- Whisper.cpp 1.5.5 与多语言 `ggml-small.bin`（约 488 MB）

安装完成后报告两个 Skill 的就绪状态与缺项并停止，不建测试工程、不渲染样片。

## 二、收到口播音频后的自动协作流程

学员只需向启用了 7.0 的 AI 丢入一份口播音频，AI 将自动串联字幕 3.0 → 导演编排 → 配图/实景 → 混音 → 质检 → 渲染：
1. `node <SKILL_ROOT>/scripts/create-project.mjs ./episodes/本期主题`
2. `cd ./episodes/本期主题 && npm run setup`
3. `npm run captions -- "<音频绝对路径>" "当期中文主题"`（内置字幕 3.0 先拆字幕，导出 0ms 原声与音浪）
4. 校字后严格按[画面编排与组件组合导演指令](画面编排与组件组合导演指令.md)使用 `@句.词` 编排 `src/episode.json` 并运行 `npm run align`
5. 生成定制配图 / `npm run fetch:media` / 目检后 `npm run media:approve`（无生图工具时加 `--no-images`）
6. `npm run build:audio` 合成律动开场 + 激昂片尾 BGM 与 24 类微变调音效
7. `npm run typecheck && npm run plan:check && npm run stills` 逐帧目检
8. `npm run render` 输出同名 SRT 与 1080p MP4（`-14 ± 0.8 LUFS`、`TP ≤ -1.0 dBFS`）

## 三、字幕 3.0 Skill 独立调用
如需单独导出剪映字幕包，也可直接调用：
```bash
node ~/.codex/skills/generate-timestamped-subtitles/scripts/run.mjs "/路径/口播.mp3" "当期中文主题" --zip
```
