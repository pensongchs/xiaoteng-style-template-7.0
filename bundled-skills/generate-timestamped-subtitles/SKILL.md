---
name: generate-timestamped-subtitles
description: 使用时间码字幕生成工具 3.0 将中文口播音频或视频转写为 SRT 字幕、Remotion 逐词动效时间轴 JSON 和视频对齐信息 JSON（可选导出 ZIP 字幕包）。与小滕视频风格 7.0 模板共享同一份本机 Whisper.cpp 引擎与模型，安装模板时自动一并安装。
---

# 时间码字幕生成工具 3.0（随 7.0 模板一体安装）

本 Skill 由 `xiaoteng-style-template-7-0` 的 `npm run install:skills` 自动一并安装，直接复用 7.0 模板的 `tools/subtitle3/pipeline.mjs` 与 `~/.cache/xiaoteng-template-7-0/` 中的 Whisper.cpp 1.5.5 引擎和多语言 `small` 模型（同时兼容复用 6.5 缓存及 `WHISPER_BIN` / `WHISPER_MODEL`）。

## 独立调用方式

```bash
node "<本Skill目录>/scripts/run.mjs" "/绝对路径/口播音频或视频.mp3" "当期中文主题" [输出目录] [--fps 30] [--zip] [--audio-stream 流编号]
```

- 完整保留 `0ms` 起点、停顿间隙和尾部静音时长，默认 30fps（视频可指定源帧率）。
- 默认产出三份文件：
  - `{当期中文主题}_自动时间码字幕.srt`
  - `{当期中文主题}_自动动效时间轴.json`
  - `{当期中文主题}_视频对齐信息.json`
- 追加 `--zip` 时同步输出 `{当期中文主题}_时间码字幕包.zip` 供剪映或外部工程读取。

## 在小滕视频风格 7.0 模板中协同工作

当学员向 7.0 模板丢入一份口播音频时，无需手动分别调用两个 Skill：
1. 7.0 模板的 `npm run captions -- "<音频>" "<主题>"` 会自动调用同一套字幕 3.0 引擎先拆字幕、导出 `0ms` 原声 `voiceover.wav`、计算每帧 RMS 音浪与 `work/captions-draft.json`；
2. AI 校对同音错字与违禁词后，再严格按逐词时间码（`@句.词`）匹配 42 款组件、定制配图和 24 类音效，确保 100% 音画同步。
