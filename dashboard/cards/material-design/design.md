---

status: "compiled"

sources: ["https://github.com/material-components/material-web/blob/main/tokens/versions/v0_192/_md-sys-color.scss", "https://github.com/material-components/material-web/blob/main/tokens/versions/v0_192/_md-ref-palette.scss", "https://github.com/material-components/material-web/blob/main/tokens/versions/v0_192/_md-sys-typescale.scss", "https://github.com/material-components/material-web/blob/main/tokens/versions/v0_192/_md-ref-typeface.scss", "https://github.com/material-components/material-web/blob/main/tokens/versions/v0_192/_md-sys-elevation.scss", "https://github.com/material-components/material-web/blob/main/tokens/versions/v0_192/_md-sys-shape.scss", "https://github.com/material-components/material-web/blob/main/tokens/versions/v0_192/_md-sys-motion.scss", "https://github.com/material-components/material-web/tree/main/tokens"]

fetched_at: "2026-10-25"

note: "整理稿：Material 官方无单一 design.md；m3.material.io 本环境不可访问，本稿数值全部取自 Google Material 3 官方 token 生成文件（v0.192）。动态取色/Material You 只作定性描述；布局网格与触控规格如实标注未获取。wiki 旧卡中的 teal #00BFA5 强调色与 200-300ms 缓动说法在官方 M3 令牌中无对应档位，本稿未采用。"

---


# Material Design 3 核心令牌（整理稿）

> 数值取自 Google Material 3 官方令牌生成文件（material-web 仓库 tokens/versions/v0_192/，文件头标注 Design system display name: Google Material 3、Design system version: v0.192、THIS FILE WAS AUTOMATICALLY GENERATED）。抓取日期：2026-10-25。m3.material.io 规范站本环境不可访问，规范正文未逐页核对。

## 色彩（角色制）
亮色方案角色映射（角色 → 参考调色板档位）：primary=primary40、on-primary=primary100、primary-container=primary90、on-primary-container=primary10；secondary=secondary40、secondary-container=secondary90；tertiary=tertiary40、tertiary-container=tertiary90；error=error40、error-container=error90；surface=surface=neutral98、on-surface=neutral10、surface-variant=neutral-variant90、on-surface-variant=neutral-variant30；outline=neutral-variant50、outline-variant=neutral-variant80；surface-container-lowest/low/container/high/highest=neutral100/96/94/92/90；background=neutral98、on-background=neutral10；surface-tint=primary40；scrim=neutral0。
暗色方案：primary=primary80、on-primary=primary20、primary-container=primary30、surface=neutral6、on-surface=neutral90、surface-container=neutral12、outline=neutral-variant60、outline-variant=neutral-variant30。
基线参考调色板取值：primary10 #21005D、primary20 #381E72、primary30 #4F378B、primary40 #6750A4、primary50 #7F67BE、primary60 #9A82DB、primary70 #B69DF8、primary80 #D0BCFF、primary90 #EADDFF、primary99 #FFFBFE；secondary40 #625B71、secondary90 #E8DEF8；tertiary40 #7D5260、tertiary90 #FFD8E4；error40 #B3261E、error90 #F9DEDC、error100 #FFFFFF；neutral0 #000000、neutral4 #0F0D13、neutral6 #141218、neutral10 #1D1B20、neutral12 #211F26、neutral17 #2B2930、neutral22 #36343B、neutral24 #3B383E、neutral87 #DED8E1、neutral90 #E6E0E9、neutral92 #ECE6F0、neutral94 #F3EDF7、neutral95 #F5EFF7、neutral96 #F7F2FA、neutral98 #FEF7FF、neutral100 #FFFFFF；neutral-variant30 #49454F、neutral-variant50 #79747E、neutral-variant60 #938F99、neutral-variant80 #CAC4D0、neutral-variant90 #E7E0EC。
来源：_md-sys-color.scss、_md-ref-palette.scss

## 字体（Type scale）
字体：brand 与 plain 均 Roboto；字重 regular 400、medium 500、bold 700。
字号/行高（rem→px 按 16px 根）：display-large 3.5625/4（57/64，brand 字体）、display-medium 2.8125/3.25（45/52）、display-small 2.25/2.75（36/44）；headline-large 2/2.5（32/40）、headline-medium 1.75/2.25（28/36）、headline-small 1.5/2（24/32）；title-large 1.375/1.75（22/28，400）、title-medium 1/1.5（16/24，500，字距 0.15px）、title-small 0.875/1.25（14/20，500，0.1px）；body-large 1/1.5（16/24，400，0.5px）、body-medium 0.875/1.25（14/20，400，0.25px）、body-small 0.75/1（12/16，400，0.4px）；label-large 0.875/1.25（14/20，500，0.1px）、label-medium 0.75/1（12/16，500，0.5px）、label-small 0.6875/1（11/16，500，0.5px）。
来源：_md-sys-typescale.scss、_md-ref-typeface.scss

## 海拔（Elevation）
level0=0、level1=1、level2=3、level3=6、level4=8、level5=12（dp）。
来源：_md-sys-elevation.scss

## 形状（Shape）
corner-none 0px、corner-extra-small 4px、corner-small 8px、corner-medium 12px、corner-large 16px、corner-extra-large 28px、corner-full 9999px；局部档：extra-large-top (28px 28px 0px 0px)、extra-small-top (4px 4px 0px 0px)、large-top (16px 16px 0px 0px)、large-start (16px 0px 0px 16px)、large-end (0px 16px 16px 0px)。
来源：_md-sys-shape.scss

## 动效（Motion）
时长：short1-4 = 50/100/150/200ms；medium1-4 = 250/300/350/400ms；long1-4 = 450/500/550/600ms；extra-long1-4 = 700/800/900/1000ms。
缓动：standard = cubic-bezier(0.2, 0, 0, 1)；standard-accelerate = cubic-bezier(0.3, 0, 1, 1)；standard-decelerate = cubic-bezier(0, 0, 0, 1)；emphasized = cubic-bezier(0.2, 0, 0, 1)；emphasized-accelerate = cubic-bezier(0.3, 0, 0.8, 0.15)；emphasized-decelerate = cubic-bezier(0.05, 0.7, 0.1, 1)；legacy = cubic-bezier(0.4, 0, 0.2, 1)；linear = cubic-bezier(0, 0, 1, 1)。
来源：_md-sys-motion.scss

## 组件覆盖面（官方 token 目录清单）
按钮四件套（filled/filled-tonal/outlined/text）、icon-button 四态、FAB（含 small/medium/large、branded、extended 四色）、卡片三态（elevated/filled/outlined）、dialog、full-screen dialog、bottom sheet、snackbar、chips（assist/suggestion/filter/input）、switch、checkbox、radio、slider、menu、tabs（primary/secondary）、top-app-bar（small/centered/medium/large）、navigation bar/rail/drawer、search bar/view、date/time picker、data table、badge、divider、progress 等——均有独立组件 token 文件。已逐文件核实的组件取值示例：对话框容器形状 corner-extra-large 28px、海拔 level3、底色 surface-container-high、标题 headline-small；filled 卡片形状 corner-medium 12px、底色 surface-container-highest、常态海拔 level0（拖拽升 level3）；底部弹层 docked 容器形状 extra-large-top (28px 28px 0 0)、底色 surface-container-low、拖拽把手 4px×32px。
来源：https://github.com/material-components/material-web/tree/main/tokens

## 未获取（调研缺口，不硬造）
基线布局网格（4dp/8dp）与间距体系、触控目标尺寸、状态层（state layer）透明度数值、ripple 具体参数、M3 Expressive（2025）新增形状/动效档——m3.material.io 无法访问，均未核实，不作要求。
