---
id: glitch-art
zh: 故障艺术
en: Glitch Art
family: neon-nostalgia
era: 2010s
mode: both
tags: ["高对比", "拼贴", "像素"]
best_for: ["音乐视觉", "游戏彩蛋", "艺术项目", "科技活动邀请函"]
avoid_for: ["正文阅读", "无障碍场景", "企业产品"]
source: known
fp: ["手法 通道分离/像素排序/撕裂", "重影 偏移2-6px原层在上", "色数 主色+青品红分离对", "质感 扫描线压缩噪点", "宿主 正常版式打底", "故障 局部聚焦", "动效 间歇脉冲2-4s"]
colors: [{"h": "#141414", "name": "主体黑", "use": "原色层"}, {"h": "#00E5FF", "name": "通道青", "use": "R/G/B 分离"}, {"h": "#FF0055", "name": "通道品红", "use": "分离与干扰条"}]
cover: {"t": "glitch", "bg": "#F2F2F2", "fg": "#141414", "ac": "#FF0055"}
gui_tier: pers
heat: 2.5
demo_pages:
  - {"label": "Web 演示", "device": "web", "path": "demos/glitch-art/web.html"}
  - {"label": "移动演示", "device": "mobile", "path": "demos/glitch-art/mobile.html"}
---

# 故障艺术（Glitch Art）

> 家族：neon-nostalgia · 年代：2010s · 通用性：个性

## 1 一句话

故障艺术（Glitch Art）：把系统崩溃的瞬间裱起来——错位、撕裂、花屏，错误即审美。

## 2 家族层

- **年代**：2010s
- **来历与演化**：源于 1978년 After the Bang？——可靠谱系：1978 年 Jamie Fenton 的《Digital TV（D hacks itself）》实验与 2000s datamosh 风潮；2010 年代经 Kanye《Yeezus》、X-Men 片头进入主流。RGB split/datamosh/pixel-sorting 是三大手法。
- **vs cyberpunk-ui**：赛博朋克用故障讲世界观；故障艺术只研究错误本身，无叙事
- **vs acid-graphics**：酸性用液态 chrome 与字体变形；故障用数据损坏手法

## 3 GUI 实现层

- **结构**：宿主版式 + 故障层：任意干净版式上叠加通道分离、横条撕裂、像素排序、扫描错行；故障集中在视觉焦点。
- **字体**：等宽/系统字加 RGB split 双色重影；文字可被横条切断错位。
- **颜色**：

| 色值 | 名称 | 用途约束 |
|---|---|---|
| `#141414` | 主体黑 | 原色层 |
| `#00E5FF` | 通道青 | R/G/B 分离 |
| `#FF0055` | 通道品红 | 分离与干扰条 |
- **动效**：随机故障抖动（每 2-4s 一次脉冲）、撕裂条滑动、通道漂移；间歇性，不持续。
- **不要**：不要持续狂闪（光敏风险）、不要全屏不可读、不要忘记原版式——故障要有宿主。
- **素材方针**：datamosh 视频帧、像素排序图、CRT 拍屏、损坏文件缩略图。

**适用品类**：音乐视觉、游戏彩蛋、艺术项目、科技活动邀请函

**避开品类**：正文阅读、无障碍场景、企业产品

## 4 机器层

指纹速览：手法 通道分离/像素排序/撕裂 · 重影 偏移2-6px原层在上 · 色数 主色+青品红分离对 · 质感 扫描线压缩噪点 · 宿主 正常版式打底 · 故障 局部聚焦 · 动效 间歇脉冲2-4s

## 5 血统

- 来源状态：`known`
- 血统说明：datamosh/RGB split 手法脉络（1978 Fenton 实验 → 2010s 主流化）；待核验。

## 6 提示词集

### 旧版九槽提示词

```
用故障艺术（Glitch Art）手法设计：在干净版式的视觉焦点上叠加数字错误效果——RGB 三通道分离重影（青 #00E5FF / 品红 #FF0055 各偏移 2-6px）、横向撕裂条错位、像素排序纹理；故障间歇性脉冲（2-4 秒一次），区域外保持正常可读。把系统崩溃的瞬间裱成艺术。
```

**负面约束**：不要持续狂闪（光敏风险）、不要全屏不可读、不要忘记原版式——故障要有宿主。

## 7 演示与实例

**双端演示**：
- Web 演示（web）：`demos/glitch-art/web.html`
- 移动演示（mobile）：`demos/glitch-art/mobile.html`

**生成实例**：
- 实例1 · 旧版提示词：demos/glitch-art-L-v2/web.html（GLM-5.3-Flash，2026-10-29）

