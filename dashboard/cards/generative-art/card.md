---
id: generative-art
zh: 生成艺术
en: Generative Art
family: ai-spatial
era: 2010s
mode: both
tags: ["渐变", "等宽字", "像素", "粒子流场", "算法生成"]
best_for: ["数字艺术", "品牌动态资产", "音乐可视化", "科技发布会"]
avoid_for: ["传统行业正式场合", "儿童内容", "功能优先的常规产品界面"]
source: known
fp: ["母题 流场分形噪声", "色数 2-4算法插值", "辉光 粒子光晕", "seed 恒定复现", "署名 等宽参数注释", "构图 生成物满幅", "动效 持续流动生长", "随机 受规则约束"]
colors: [{"h": "#101423", "name": "参数夜蓝", "use": "底"}, {"h": "#4FD1C5", "name": "流场青", "use": "主生成色"}, {"h": "#F687B3", "name": "扰动粉", "use": "对撞色"}, {"h": "#F2B705", "name": "采样黄", "use": "点缀"}]
cover: {"t": "genart", "bg": "#101423", "fg": "#4FD1C5", "ac": "#F687B3", "x2": "#F2B705"}
gui_tier: pers
heat: 4.5
demo_pages:
  - {"label": "Web 演示", "device": "web", "path": "demos/generative-art/web.html"}
  - {"label": "移动演示", "device": "mobile", "path": "demos/generative-art/mobile.html"}
---

# 生成艺术（Generative Art）

> 家族：ai-spatial · 年代：2010s · 通用性：个性

## 1 一句话

生成艺术（Generative Art）：艺术家写规则，算法来作画——每一帧都是限量款。

## 2 家族层

- **年代**：2010s
- **来历与演化**：1960s 计算机图形实验（Béla Julesz 等）→ 2001 Processing 语言（Casey Reas/Fry） democratize → 2021 Art Blocks 生成平台引爆市场。p5.js/TD/blender geometry nodes 是当代工具链；噪声函数（Perlin/Simplex）是公共语法。
- **vs glitch-art**：故障是破坏现成图像；生成是从零按规则生长
- **vs big-typography**：big-typography 动的是字的大小与排布；生成艺术动的是形态系统（粒子/流场/规则）

## 3 GUI 实现层

- **结构**：参数化构图：算法主体（流场/分形/粒子）占满画面 + 极小的参数签名（seed/版本号）；随机但受控。
- **字体**：等宽注释（seed 号、参数）像科学仪器读数；标题可有可无。
- **颜色**：

| 色值 | 名称 | 用途约束 |
|---|---|---|
| `#101423` | 参数夜蓝 | 底 |
| `#4FD1C5` | 流场青 | 主生成色 |
| `#F687B3` | 扰动粉 | 对撞色 |
| `#F2B705` | 采样黄 | 点缀 |
- **动效**：即作品本体：流场流动、粒子受噪声驱动、分形生长；60fps 实时或逐帧渲染。
- **不要**：不要手绘痕迹混入（纯算法纯净度）、不要无意义随机（规则是灵魂）、不要重复粘贴同一帧。
- **素材方针**：粒子、噪声场、分形、流线、网格变形。

**适用品类**：数字艺术、品牌动态资产、音乐可视化、科技发布会

**避开品类**：传统行业正式场合、儿童内容、功能优先的常规产品界面

## 4 机器层

指纹速览：母题 流场分形噪声 · 色数 2-4算法插值 · 辉光 粒子光晕 · seed 恒定复现 · 署名 等宽参数注释 · 构图 生成物满幅 · 动效 持续流动生长 · 随机 受规则约束

## 5 血统

- 来源状态：`known`
- 血统说明：Processing（2001）社区与 Art Blocks（2021）平台脉络；待核验。

## 6 提示词集

### 旧版九槽提示词

```
用生成艺术（Generative Art）手法设计：深蓝夜空底 #101423，Perlin 噪声驱动的粒子流场（流场青 #4FD1C5 主色、扰动粉 #F687B3 对撞、采样黄点缀）40 颗粒子沿流线蜿蜒，七条细流线从底部上升；左下角等宽注释 seed 号与参数签名。艺术家写规则，算法作画——每一帧都独一无二。
```

**负面约束**：不要手绘痕迹混入（纯算法纯净度）、不要无意义随机（规则是灵魂）、不要重复粘贴同一帧。

## 7 演示与实例

**双端演示**：
- Web 演示（web）：`demos/generative-art/web.html`
- 移动演示（mobile）：`demos/generative-art/mobile.html`

**生成实例**：
- 实例1 · 旧版提示词：demos/generative-art-L-v2/web.html（GLM-5.3-Flash，2026-10-28）

