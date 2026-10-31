---
id: ai-native
zh: AI 原生界面
en: AI-Native UI
family: ai-spatial
era: 2020s
mode: both
tags: ["大圆角", "柔影", "低饱和", "等宽字"]
best_for: ["AI 助手", "知识工具", "创作辅助", "客服自动化"]
avoid_for: ["无 AI 能力的普通产品硬蹭"]
source: csv
fp: {"圆角": "16px 气泡", "阴影": "极淡", "色数": "中性+1 AI 色", "渐变": "微", "流式": "必需语法", "密度": "对话流"}
colors: [{"h": "#16161E", "name": "暗夜底", "use": "底（或纯白亮版）"}, {"h": "#3F3F5A", "name": "用户灰", "use": "用户气泡"}, {"h": "#7C7CF0", "name": "AI 靛", "use": "AI 气泡与强调"}]
cover: {"t": "chat", "bg": "#16161E", "fg": "#3F3F5A", "ac": "#7C7CF0", "x2": "#7C7CF0"}
gui_tier: main
heat: 7.5
demo_pages:
  - {"label": "Web 演示", "device": "web", "path": "demos/ai-native/web.html"}
  - {"label": "移动演示", "device": "mobile", "path": "demos/ai-native/mobile.html"}
---

# AI 原生界面（AI-Native UI）

> 家族：ai-spatial · 年代：2020s · 通用性：通用

## 1 一句话

AI 原生界面（AI-Native UI）：打字点先说话，界面再跟上——对话就是新的操作系统。

## 2 家族层

- **年代**：2020s
- **来历与演化**：2022 年 11 月 ChatGPT 发布后「对话式界面」爆发：流式输出（streaming）、markdown 实时渲染、上下文引用卡片成为新语法；CSV #43（AI-Native UI）记录其指纹（typing indicators、streaming、ambient）。Perplexity/Claude/Gemini 各自演化但共享语法。
- **vs notion-style**：Notion 块是人写的静态；AI 气泡是流式生成的活字

## 3 GUI 实现层

- **结构**：对话流为主画布：用户气泡（右）+ AI 回复块（左，可含 markdown/表格/代码）；顶部极简导航；输入框常驻底部。
- **字体**：系统无衬线正文（15-16px）+ 等宽代码块；AI 文本行高 1.7 便于流式阅读。
- **颜色**：

| 色值 | 名称 | 用途约束 |
|---|---|---|
| `#16161E` | 暗夜底 | 底（或纯白亮版） |
| `#3F3F5A` | 用户灰 | 用户气泡 |
| `#7C7CF0` | AI 靛 | AI 气泡与强调 |
- **动效**：流式逐字输出、打字点三点脉冲、气泡滑入；思考中可显示推理摘要条。
- **不要**：不要满屏按钮（对话优先）、不要把 AI 文本一次性甩出（流式是信任感来源）、不要无中断的长输出。
- **素材方针**：极简；头像可用几何生成图；卡片为上下文引用件。

**适用品类**：AI 助手、知识工具、创作辅助、客服自动化

**避开品类**：无 AI 能力的普通产品硬蹭

## 4 机器层

指纹速览：圆角 16px 气泡 · 阴影 极淡 · 色数 中性+1 AI 色 · 渐变 微 · 流式 必需语法 · 密度 对话流

## 5 血统

- 来源状态：`csv`
- 血统说明：styles.csv #43（AI-Native UI）；ChatGPT 2022 后的对话范式为通识。

## 6 提示词集

### 旧版九槽提示词

```
用 AI 原生界面（AI-Native UI）风格设计：深底 #16161E 对话流画布——用户灰气泡 #3F3F5A 在右、AI 靛蓝气泡 #7C7CF0 在左，回复支持流式逐字输出与 markdown 渲染，底部输入框常驻，三点打字指示灯脉冲；正文 15px 行高 1.7，代码块等宽深底。对话就是操作系统——它正在打字，像有人在认真听。
```

**负面约束**：不要满屏按钮（对话优先）、不要把 AI 文本一次性甩出（流式是信任感来源）、不要无中断的长输出。

## 7 演示与实例

**双端演示**：
- Web 演示（web）：`demos/ai-native/web.html`
- 移动演示（mobile）：`demos/ai-native/mobile.html`

**生成实例**：
- 实例1 · 旧版提示词：demos/ai-native-L-v2/web.html（GLM-5.3-Flash，2026-10-28）

