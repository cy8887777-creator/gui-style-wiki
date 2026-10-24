---
id: material-design
name_zh: Material Design
name_en: Material Design
family: reference
era: 2014
mode: both
tags: ["柔影", "大圆角", "网格", "高饱和"]
best_for: ["安卓应用", "Google 生态产品", "跨平台工具"]
avoid_for: ["拟物/复古项目"]
search_terms: ["Material Design", "Material Design", "柔影", "大圆角", "网格", "高饱和"]
source: ref
verified: "官方规范"
fingerprint:
  圆角: "4-28px"
  阴影: "层级影 z1-z24"
  色数: "动态色板"
  网格: "8dp"
  波纹: "签名反馈"
  密度: "常规"
---

# Material Design（Material Design）

> 家族：reference · 年代：2014

## 1 一句话

Material Design：界面是一叠会发光的纸——影子的深浅，就是信息的轻重。

**观感**：

## 2 家族层

- **年代**：2014
- **来历与演化**：Google 2014 I/O 发布（Matias Duarte 主导），2021 进化 Material You（动态取色 Material 3）；官方规范 material.io 持续维护。它是安卓生态的强制美学底座。

**易混淆判别**：

- **vs flat-2x**：Material 是扁平 2.0 思想的系统化规范版（层级阴影有严格规则）

## 3 GUI 实现层

- **结构**：纸张层级：应用条 z1 / 卡片 z2 / FAB z3+，影深与层级绑定；8dp 网格；波纹反馈。
- **字体**：Roboto / Google Sans / Noto 思源系列。
- **颜色**：

| 色值 | 名称 | 用途约束 |
|---|---|---|
| `#6750A4` | M3 主紫 | 主操作 |
| `#00BFA5` | teal | 次强调 |
| `#F5F3F7` | M3 面 | 表面 |

M3 动态取色从壁纸生成色板；语义色 role 制（primary/secondary/tertiary/surface）。

- **排版**：左对齐；按钮大写字母间距 +0.5px；行高 1.5。
- **动效**：波纹扩散、共享轴转场、层级浮动 200-300ms 强缓动曲线。
- **不要**：不要违反层级影规则、不要乱用 z 轴。
- **素材方针**：纸张隐喻、墨水波纹、插画色块。

**适用品类**：安卓应用、Google 生态产品、跨平台工具
**避开品类**：拟物/复古项目

## 4 机器层

指纹速览：圆角 4-28px · 阴影 层级影 z1-z24 · 色数 动态色板 · 网格 8dp · 波纹 签名反馈 · 密度 常规

**可复制 AI 提示词**：

```
用 Material Design 3 风格设计：8dp 网格，纸面层级（应用条/卡片/FAB 影深分级），主色 #6750A4 配动态取色语义色板；Roboto/Noto 字体；波纹反馈与共享轴转场，200-300ms 强缓动。影子深浅就是信息轻重。
```

## 5 血统

- 来源状态：`ref`（官方规范）
- 血统说明：官方规范 material.io；CSV 相邻条目佐证。
