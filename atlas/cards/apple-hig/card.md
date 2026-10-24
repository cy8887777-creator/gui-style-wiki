---
id: apple-hig
name_zh: 苹果 HIG
name_en: Apple Human Interface Guidelines
family: reference
era: 2007
mode: both
tags: ["大圆角", "柔影", "大量留白", "玻璃透明"]
best_for: ["iOS/macOS 应用", "苹果生态产品"]
avoid_for: ["跨平台差异化需求强的产品"]
search_terms: ["苹果 HIG", "Apple Human Interface Guidelines", "大圆角", "柔影", "大量留白", "玻璃透明"]
source: ref
verified: "官方规范"
fingerprint:
  圆角: "10-16px 连续曲率"
  阴影: "柔"
  色数: "语义色"
  字体: "SF 系"
  大标题: "签名模式"
  密度: "舒适"
---

# 苹果 HIG（Apple Human Interface Guidelines）

> 家族：reference · 年代：2007

## 1 一句话

苹果 HIG：界面退后，内容当主角——克制是最好的高级。

**观感**：

## 2 家族层

- **年代**：2007
- **来历与演化**：1987 年首本 Macintosh HIG 问世；2007 iPhone HIG 确立三原则；2023 visionOS 扩展到空间。官方 developer.apple.com/design。SF Pro/SF Symbols 排版系统构成苹果护城河。

**易混淆判别**：

- **vs quiet-luxury**：静奢是奢侈品修辞；HIG 是工程化的克制（有明确规范条文）

## 3 GUI 实现层

- **结构**：安全区+导航层级（nav bar/tab bar）；iOS 大标题模式；动态字阶。
- **字体**：SF Pro / SF Compact / PingFang SC（简中官配）；Dynamic Type 无障碍字阶。
- **颜色**：

| 色值 | 名称 | 用途约束 |
|---|---|---|
| `#0071E3` | 苹果蓝 | 交互 |
| `#F5F5F7` | 苹果灰白 | 底 |
| `#1D1D1F` | 近黑 | 文字 |

系统语义色（systemBlue 等）+ Dynamic Type + 暗色模式自动适配。

- **排版**：Large Title 折叠导航；正文 17px 基准；行高 1.47。
- **动效**：spring 物理曲线、转场空间连续性；120Hz 流畅。
- **不要**：不要抢内容的装饰、不要非系统弹窗、不要破坏手势语义。
- **素材方针**：毛玻璃 nav bar、SF Symbols 图标。

**适用品类**：iOS/macOS 应用、苹果生态产品
**避开品类**：跨平台差异化需求强的产品

## 4 机器层

指纹速览：圆角 10-16px 连续曲率 · 阴影 柔 · 色数 语义色 · 字体 SF 系 · 大标题 签名模式 · 密度 舒适

**可复制 AI 提示词**：

```
用 Apple HIG 风格设计：苹果灰白底 #F5F5F7、SF Pro 排版（Large Title 折叠导航、正文 17px）、苹果蓝 #0071E3 胶囊按钮、SF Symbols 图标；Clarity/Deference/Depth——界面退后内容当主角，spring 物理动效。
```

## 5 血统

- 来源状态：`ref`（官方规范）
- 血统说明：官方 developer.apple.com/design；1987 首本 HIG 脉络。
