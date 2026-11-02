# 旁批 — IBM Carbon（为什么这样写）

## 1

**Light 300、Regular 400、Semibold 600**

官方 Typography 页明确数字体验只用这三档，600 给节标题、不用于长文本。写死三档，防 AI 给大标题加 Bold/Black 撑气场——Carbon 的层级靠字号差与灰阶完成，不靠字重堆叠，这是 Plex 字感的关键。

## 2

**时长六档 token：70/110/150/240/400/700ms**

六档是官方 motion 页 duration token 原值：70ms 给按钮微交互，700ms 只给背景压暗。productive 与 expressive 的快慢分工也是官方明说的节奏；写死档位，动效才不会被做成华丽转场。

## 3

**primary（实底蓝，每屏只留一颗，页头/弹窗/侧栏除外）**

官方 Button 页原文：每页只有一颗 primary（页头、弹窗、侧栏另计）；secondary 只与 primary 成对、承担取消/返回类负向动作，不得单独使用。这是 Carbon 控件语法最易做错处，括号除外条款照原文保留。

## 4

**间距走 2/4/8/12/16/24/32 阶梯**

即官方 spacing token 序列（$spacing-01 起），与 2×2 网格共用 2 的倍数算术；官方 FAQ 明说应避免偏离此阶梯。只列常用前七档，防 AI 自造 5px、18px 这类破坏网格节奏的值。
