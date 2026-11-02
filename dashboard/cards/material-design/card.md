---
id: material-design
zh: Google Material Design
en: Material Design
family: reference
era: 2014
mode: both
tags: ["柔影", "大圆角", "网格", "高饱和"]
best_for: ["安卓应用", "Google 生态产品", "跨平台工具"]
avoid_for: ["拟物/复古项目"]
source: ref
fp: ["圆角 形状档4-28px+全圆", "阴影 层级影 z1-z24", "色彩 语义角色+动态取色", "字体 Roboto 五组字阶", "网格 8dp", "组件 FAB 悬浮主操作", "反馈 按压波纹 ripple", "动效 emphasized 强缓动", "密度 常规"]
colors: [{"h": "#6750A4", "name": "M3 主紫", "use": "主操作"}, {"h": "#00BFA5", "name": "teal", "use": "次强调（旧版 M2 强调色，非 M3 基线）"}, {"h": "#F5F3F7", "name": "M3 面", "use": "表面"}]
cover: {"t": "flat", "bg": "#F5F3F7", "fg": "#5E35B1", "ac": "#00BFA5", "x2": "#7C4DFF"}
gui_tier: main
heat: 10.0
demo_pages:
  - {"label": "Web 演示", "device": "web", "path": "demos/material-design/web.html"}
  - {"label": "移动演示", "device": "mobile", "path": "demos/material-design/mobile.html"}
---

# Google Material Design（Material Design）

> 家族：reference · 年代：2014 · 通用性：通用

## 1 一句话

Material Design：界面是一叠会发光的纸——影子的深浅，就是信息的轻重。

## 2 家族层

- **年代**：2014
- **来历与演化**：Google 2014 I/O 发布（Matias Duarte 主导），2021 进化 Material You（动态取色 Material 3）；官方规范 material.io 持续维护。它是安卓生态的强制美学底座。
- **vs flat-2x**：Material 是扁平 2.0 思想的系统化规范版（层级阴影有严格规则）

## 3 GUI 实现层

- **结构**：纸张层级：应用条 z1 / 卡片 z2 / FAB z3+，影深与层级绑定；8dp 网格；波纹反馈。
- **字体**：Roboto / Google Sans / Noto 思源系列。
- **颜色**：

| 色值 | 名称 | 用途约束 |
|---|---|---|
| `#6750A4` | M3 主紫 | 主操作 |
| `#00BFA5` | teal | 次强调（旧版 M2 强调色，非 M3 基线） |
| `#F5F3F7` | M3 面 | 表面 |
- **动效**：波纹扩散、共享轴转场、层级浮动过渡（200-300ms 为旧口径；官方 M3 为四档时长体系，见 design.md）。
- **不要**：不要违反层级影规则、不要乱用 z 轴。
- **素材方针**：纸张隐喻、墨水波纹、插画色块。

**适用品类**：安卓应用、Google 生态产品、跨平台工具

**避开品类**：拟物/复古项目

## 4 机器层

指纹速览：圆角 形状档4-28px+全圆 · 阴影 层级影 z1-z24 · 色彩 语义角色+动态取色 · 字体 Roboto 五组字阶 · 网格 8dp · 组件 FAB 悬浮主操作 · 反馈 按压波纹 ripple · 动效 emphasized 强缓动 · 密度 常规


**可复制 AI 提示词（九段合并版）**：

```
整体风格
Google Material Design 3：界面是一叠有弹性的纸面层级——层级靠海拔与色调表面表达，形体圆润友好，配色由语义角色组成、可随源色动态生成。辨识元素：全圆角药丸按钮、悬浮操作按钮（FAB）、大圆角容器与按压波纹反馈。

色彩
语义角色制，不是固定色板：primary/secondary/tertiary/error 四组 + surface 系角色构成整套方案。官方基线代表值（亮色）：primary #6750A4、surface #FEF7FF、surface-container #F3EDF7、outline-variant #CAC4D0；暗色下主色变浅、surface 变深。动态取色（Material You）按源色生成整套调色板。先定角色再填色值，不要只换 primary 而硬编码其余颜色。完整角色表见设计系统文档。

字体
Roboto 一族，字重只用 400 与 500；字阶分 Display/Headline/Title/Body/Label 五组——正文 16px、次级 14px、大标题从 32px 起跳，层级靠字号对比而非加粗。完整字阶表见设计系统文档。

图形与图像
图标用几何形符号（填充/描边两态，Material Symbols 风格）；插画走扁平几何色块路线；图像可整幅出血或圆角/圆形裁切，保持色块化。

材质与光影
层级两条腿走路：柔和弥散的海拔阴影 + 随海拔增强的色调叠加；同级分区用描边与分隔线。阴影永不做装饰，不要锐利重投影与玻璃拟态。

布局与排版
基线网格数值未查清，不作要求——但间距要成体系，用 4/8 倍数与模块化卡片分区；左对齐、密度常规；移动优先，大屏用导航栏/侧栏适配。

控件与容器
按钮四件套：filled（主色实底）、tonal（容器色底）、outlined（描边）、text（无底），全圆角药丸形；FAB 为大圆角悬浮主操作；卡片圆角 medium 档 12px；对话框与底部弹层用 extra-large 档 28px。圆角只从官方形状档（4/8/12/16/28/全圆）里选；控件高度与触控数值未查清，不作要求。

动效与反馈
时长四档：短 50-200ms（小件状态）、中 250-400ms（容器进出场）、长 450-600ms（大转场）、超长 700-1000ms（全屏转场）；缓动主力 emphasized 曲线；状态变化配状态层叠加。签名反馈是按压波纹（ripple）。不要线性匀速运动、不要无反馈的点击。

限定与排除
适合安卓应用、Google 生态产品与跨端工具；不要做拟物、复古或锐利直角体系。不限定业务结构与具体技术实现。
```

## 5 血统

- 来源状态：`ref`
- 血统说明：官方规范 material.io；CSV 相邻条目佐证。

## 6 提示词集

### 旧版九槽提示词

```
用 Material Design 3 风格设计：8dp 网格，纸面层级（应用条/卡片/FAB 影深分级），主色 #6750A4 配动态取色语义色板；Roboto/Noto 字体；波纹反馈与共享轴转场，200-300ms 强缓动。影子深浅就是信息轻重。
```

**负面约束**：不要违反层级影规则、不要乱用 z 轴。

### 九段合并版（当前主用）

```
整体风格
Google Material Design 3：界面是一叠有弹性的纸面层级——层级靠海拔与色调表面表达，形体圆润友好，配色由语义角色组成、可随源色动态生成。辨识元素：全圆角药丸按钮、悬浮操作按钮（FAB）、大圆角容器与按压波纹反馈。

色彩
语义角色制，不是固定色板：primary/secondary/tertiary/error 四组 + surface 系角色构成整套方案。官方基线代表值（亮色）：primary #6750A4、surface #FEF7FF、surface-container #F3EDF7、outline-variant #CAC4D0；暗色下主色变浅、surface 变深。动态取色（Material You）按源色生成整套调色板。先定角色再填色值，不要只换 primary 而硬编码其余颜色。完整角色表见设计系统文档。

字体
Roboto 一族，字重只用 400 与 500；字阶分 Display/Headline/Title/Body/Label 五组——正文 16px、次级 14px、大标题从 32px 起跳，层级靠字号对比而非加粗。完整字阶表见设计系统文档。

图形与图像
图标用几何形符号（填充/描边两态，Material Symbols 风格）；插画走扁平几何色块路线；图像可整幅出血或圆角/圆形裁切，保持色块化。

材质与光影
层级两条腿走路：柔和弥散的海拔阴影 + 随海拔增强的色调叠加；同级分区用描边与分隔线。阴影永不做装饰，不要锐利重投影与玻璃拟态。

布局与排版
基线网格数值未查清，不作要求——但间距要成体系，用 4/8 倍数与模块化卡片分区；左对齐、密度常规；移动优先，大屏用导航栏/侧栏适配。

控件与容器
按钮四件套：filled（主色实底）、tonal（容器色底）、outlined（描边）、text（无底），全圆角药丸形；FAB 为大圆角悬浮主操作；卡片圆角 medium 档 12px；对话框与底部弹层用 extra-large 档 28px。圆角只从官方形状档（4/8/12/16/28/全圆）里选；控件高度与触控数值未查清，不作要求。

动效与反馈
时长四档：短 50-200ms（小件状态）、中 250-400ms（容器进出场）、长 450-600ms（大转场）、超长 700-1000ms（全屏转场）；缓动主力 emphasized 曲线；状态变化配状态层叠加。签名反馈是按压波纹（ripple）。不要线性匀速运动、不要无反馈的点击。

限定与排除
适合安卓应用、Google 生态产品与跨端工具；不要做拟物、复古或锐利直角体系。不限定业务结构与具体技术实现。
```

## 7 演示与实例

**双端演示**：
- Web 演示（web）：`demos/material-design/web.html`
- 移动演示（mobile）：`demos/material-design/mobile.html`

**生成实例**：
- 实例1 · 仅 design.md：demos/material-design-A-v2/web.html（GLM-5.3-Flash，2026-10-27）
- 实例2 · 仅风格提示词：demos/material-design-B-v2/web.html（GLM-5.3-Flash，2026-10-27）
- 实例3 · 官方提示词：demos/material-design-C-v2/web.html（GLM-5.3-Flash，2026-10-27）
- 实例4 · 旧版九槽提示词：demos/material-design/web.html（模型未记录，）

