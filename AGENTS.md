# 小滕视频风格 7.0 模板 Agent 入口

使用本模板前先阅读 `SKILL.md` 及 `references/画面编排与组件组合导演指令.md`：
- **双 Skill 一体安装**：安装模板时必须通过 `npm run install:skills -- --setup` 一并装好 `xiaoteng-style-template-7-0` 与 `generate-timestamped-subtitles`（共享同一份 Whisper.cpp 与模型缓存）。
- **先拆字幕再编排**：收到音频后先运行 `npm run captions` 拆出字幕 3.0 时间码，校字后再按 `@句.词` 绑定 42 款组件、定制配图与 24 类音效，确保 100% 音画同步。
- **反 PPT 与防雷同底线**：严格通过 `npm run plan:check`（16 项导演门禁），单期内相邻不撞赛道、同一组件 ≤ 2 次，跨期主动轮换开场 3 形态与主力 MG 组件。
- **零人物 + 律动音频底线**：片头片尾均无人物，片尾保留点赞收藏 + 关注双按钮点击星爆；开场用现代节奏曲（`urban_groove` / `urban_pulse`），片尾用激昂升华曲（`epic_uplift` / `rousing_anthem`），绝不盖人声。
