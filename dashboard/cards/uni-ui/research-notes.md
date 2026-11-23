# 「原生uni app」风格卡 · 调研取证报告（uni-ui 默认视觉语言）

- 调研代理：solo-tool-line-cy-wiki-card-gen 派发（parent: session-82d0befe-177f-4106-a6eb-2b7c8a175267）
- 抓取时间：2026-11-23 10:00–10:20（Asia/Shanghai）
- 抓取方式：全程 `curl.exe -sL -A "Mozilla/5.0"` PowerShell 直连；每条 URL 标注实抓 HTTP 码。
- 搜索渠道实况：本机 web_search 插件端点 404 不可用；DuckDuckGo html `HTTP 000`（网络不可达）；Bing HTML 可用（HTTP 200）但 `site:` 操作符被忽略。全部结论以直连一手源为准。
- 原始证据：本目录 raw-*.html / raw-*.json / raw-*.scss 共 30+ 文件，可复核。

---

## 0. 最重要的修正：不是「两套变量并存」，是「三层」

Lead 底稿说 uni-app 脚手架默认与 uni-ui 组件库默认「两套并存」。实测确认为**三层变量体系**，且 uni-ui 内部还有新旧两套色板：

| 层 | 载体 | 主色 | 灰阶/边框特征 | 出处（实抓） |
|---|---|---|---|---|
| ① uni-app 脚手架默认 uni.scss | HBuilderX/CLI 新项目模板 | `$uni-color-primary: #007aff`（iOS 蓝） | 文字 #333/#999/#808080/#c0c0c0，背景 #fff/#f8f8f8，边框 #c8c7cc，字号 12/14/16 | https://raw.githubusercontent.com/dcloudio/uni-preset-vue/master/template/default/uni.scss → HTTP 200, 2239B |
| ② uni-ui 遗产 theme.scss（包内 `lib/uni-scss/theme.scss`） | 老版 uni-ui 主题文件 | `$uni-primary: #2979ff` | success #4cd964 / warning #f0ad4e / error #dd524d / info #909399；文字 #303133/#606266/#909399/#C0C4CC；边框 #DCDFE6/#E4E7ED/#EBEEF5/#F2F6FC；`$uni-radius-root: 5px`；`$uni-space-root: 2` | https://cdn.jsdelivr.net/npm/@dcloudio/uni-ui@1.5.12/lib/uni-scss/theme.scss → HTTP 200, 31 行（全文已存 raw-theme.scss） |
| ③ uni-ui 现行官方色板（官方文档「色彩说明」页 + 包内 `lib/uni-scss/variables.scss`） | 当前文档权威 | `$uni-primary: #2979ff`（disable #94bcff / light #d4e4ff） | success #18bc37 / warning #f3a73f / error #e43d33 / info #8f939c（各带 disable/light 三阶）；文字 #3a3a3a/#6a6a6a/#909399/#c7c7c7；边框 #f0f0f0/#ededed/#dcdcdc/#b9b9b9；背景 #f7f7f7 | https://uniapp.dcloud.net.cn/component/uniui/color.html → HTTP 200, 90844B；https://cdn.jsdelivr.net/npm/@dcloudio/uni-ui@1.5.12/lib/uni-scss/variables.scss → HTTP 200（两者数值逐项一致） |

> 结论： Lead 底稿的 theme.scss 参数全部核验属实（#2979ff / 5px 圆角 / 四档灰阶 / 三档边框），但它属「②遗产层」；官方文档现行色规范是「③层」（场景色、中性色、边框数值都不同）。做卡建议以 ③ 为准、② 标注为兼容层、① 标注为脚手架底色。

---

## 1. 组件族清单（官方三源交叉验证）

### 1a. 官方文档侧边栏（最权威，SSR 静态可抓）
入口页 https://uniapp.dcloud.net.cn/component/uniui/uni-ui.html（「介绍」页）→ HTTP 200, 83071B，静态 HTML 含正文。侧边栏「扩展组件（uni-ui）」下共 **45 个组件文档页 + 4 个辅助页**（实抓链接清单）：

- 辅助页：介绍 `uni-ui.html` / 开始使用 `quickstart.html` / **色彩说明 `color.html`** / **ui 设计资源 `resource.html`** / uni-sass 辅助样式 `uni-sass.html`
- 45 组件（docs 官方中文对照）：uni-badge 数字角标、uni-breadcrumb 面包屑、uni-calendar 日历、uni-card 卡片、uni-collapse 折叠面板、uni-combox 组合框、uni-countdown 倒计时、uni-data-checkbox 数据选择器、uni-data-picker 级联选择器、uni-data-select 下拉框、uni-dateformat 日期格式化、uni-datetime-picker 日期选择器、uni-drawer 抽屉、uni-easyinput 增强输入框、uni-fab 悬浮按钮、uni-fav 收藏按钮、uni-file-picker 文件选择上传、uni-forms 表单、uni-goods-nav 商品导航、**uni-grid 宫格**、uni-group 分组、uni-icons 图标、**uni-indexed-list 索引列表**、uni-link 超链接、**uni-list 列表**、uni-load-more 加载更多、uni-nav-bar 自定义导航栏、uni-notice-bar 通告栏、**uni-number-box 数字输入框（步进器）**、uni-pagination 分页器、**uni-popup 弹出层**、uni-rate 评分、uni-row 布局-行、**uni-search-bar 搜索栏**、uni-section 标题栏、uni-segmented-control 分段器、**uni-steps 步骤条**、uni-swipe-action 滑动操作、uni-swiper-dot 轮播图指示点、uni-table 表格、uni-tag 标签、uni-title 章节标题、uni-tooltip 文字提示、uni-transition 过渡动画。每页 URL 形如 `https://uniapp.dcloud.net.cn/component/uniui/<组件名>.html`。

### 1b. 旁证两源
- npm 包 README（@dcloudio/uni-ui@1.5.12，https://unpkg.com/@dcloudio/uni-ui@1.5.12/README.md → HTTP 200, 11827B）：45 行组件表，中文名与 docs 基本一致（个别措辞差异：data-picker「数据驱动的picker选择器」、data-select「下拉框选择器」、tooltip「提示文字」、另有 uni-scss「辅助样式」行）。
- 插件市场「uni-ui 介绍」页 https://ext.dcloud.net.cn/plugin?name=uni-ui → HTTP 200, 177238B，服务端渲染，含 40 项「扩展组件清单」表（比 README 少 breadcrumb / data-select / scss / section / tooltip 五项）。原文：「uni-ui 是uni-app内置组件的扩展……uni-ui不包括基础组件，它是基础组件的补充。」

### 1c. 官方「分类」的真实形状（重要）
- 官方文档侧边栏是**平铺清单，无「基础/布局/表单/反馈」子分类**。docs 顶层分类只有：「组件 > 内置组件 / 扩展组件（uni-ui）」+「其他规范」（datacom 组件规范、App扩展规范 HTML5 Plus——均为接口规范，非视觉规范）。
- Lead 若要卡内分组（宫格/列表类、表单类、反馈类…），属自拟分类，须在卡内注明「非官方分类」。
- Lead 给的入口 URL `https://uniapp.dcloud.net.cn/component/uniui.html` **不是有效内容页**：实抓返回 85717B 通用 SPA 壳、无正文（见 §5 判定法）。正确入口是 `…/component/uniui/uni-ui.html`。

### 1d. ⚠️ 仓库现状警示：默认分支已是「uni-ui x」
https://api.github.com/repos/dcloudio/uni-ui → HTTP 200：`default_branch=x-release`。该分支 README（https://raw.githubusercontent.com/dcloudio/uni-ui/x-release/README.md → HTTP 200, 10245B）开头即「uni-ui x，是DCloud为 uni-app x 提供的扩展组件库……与为uni-app做的uni-ui不同」，并附老 uni-ui 全量组件→uni-app x 映射表。做卡引用组件视觉时务必以 npm 包 1.5.12（经典 uni-ui）与 net.cn 文档为准，勿把 uni-ui x 的「无写死颜色」理念混入。

---

## 2. 主色与关键视觉参数（官方文档 + 源码双证）

### 2a. 官方色彩说明页（= 官方颜色规范页，问题 2 的答案：有）
https://uniapp.dcloud.net.cn/component/uniui/color.html「色彩说明」→ HTTP 200, 90844B。原文与数值：
- 「为了避免视觉传达差异，使用一套特定的调色板来规定颜色」；「主色……使用了令人安静并放松的蓝色」
- 主色三阶：`$uni-primary: #2979ff`、`$uni-primary-disable: #94bcff`、`$uni-primary-light: #d4e4ff`
- 场景色三阶（主/禁用/浅）：success `#18bc37/#8cde9b/#d1f2d7`、warning `#f3a73f/#f9d39f/#fdedd9`、error `#e43d33/#f29e99/#fad8d6`、info `#8f939c/#c7c9ce/#e9e9eb`
- 中性色（文字）：主要 `#3a3a3a`、常规 `#6a6a6a`、次要 `#909399`、辅助说明 `#c7c7c7`
- 边框四档：`$uni-border-1..4 = #f0f0f0 / #ededed / #dcdcdc / #b9b9b9`
- 背景：`$uni-bg-color: #f7f7f7`

### 2b. 源码佐证（npm 包内 uni-scss）
均经 jsdelivr 直连（HTTP 200）：
- `theme.scss`（31 行全文）：见 §0 表②；另有 `$uni-black: #000000; $uni-white: #ffffff`。
- `variables.scss`：与 color.html 数值逐项一致（边框为 #F0F0F0/#EDEDED/#DCDCDC/#B9B9B9），并有 `$uni-primary-disable: mix(#fff,$uni-primary,50%)` 等生成式写法。
- `styles/setting/_variables.scss`：`$uni-radius-root: 5px !default`；半径档 `null:5px / 'lg':2× / 'xl':6× / 'pill':9999px / 'circle':50%`；`$body-font-family: 'Roboto', sans-serif`；字阶 `h1 32px/300/50px、h2 28px/300/40px、h3 24px/400/32px…`（_text.scss 据此输出 .uni-h1 等辅助类）。
- `styles/setting/_styles.scss`：组件按压态 mixin——`active 时 background: mix($-color-black,$color,10%)`（按下=加深约 10% 黑，uni-ui 组件按压反馈的通用配方）。

### 2c. uni-sass 辅助样式文档页
https://uniapp.dcloud.net.cn/component/uniui/uni-sass.html → HTTP 200, 106852B。要点：安装后于项目根 `uni.scss` 内 `@import '@/uni_modules/uni-scss/variables.scss'`；`$uni-spacing-base: 15px`；`$uni-shadow-sm: 0 0 5px rgba(#d8d8d8,0.5)`；辅助类 `uni-radius-${direction}-${size}`。⚠️ 页面文本写「$border-radius-root 默认值为 0.25rpx」，与源码 `$uni-radius-root: 5px` 冲突 → 已列入 §7 复核点。

### 2d. 官方风格定调（docs 介绍页原文，适合写卡）
https://uniapp.dcloud.net.cn/component/uniui/uni-ui.html「3、风格扩展」原文：
> 「uni-ui的默认风格是中型的，与uni-app基础组件风格一致。但它支持 uni.scss，可以方便的扩展和切换应用的风格。」
> 「UI 是一种需求非常发散的产品，DCloud官方也无意用uni-ui压制第三方 UI 插件的空间，但官方有义务在性能和跨端方面提供一个开源的标杆给大家。」

---

## 3. hello uniapp 官方演示（问题 3：已核到在线 demo）

- **H5 在线 demo：https://hellouniapp.dcloud.net.cn/ → HTTP 200**，title「hello uni-app」，971B uni-app 编译 SPA 壳（加载 `/assets/index-CFIOsdIg.js`）。demo 源码 README（https://raw.githubusercontent.com/dcloudio/hello-uniapp/master/README.md → HTTP 200, 5363B）亦引用此地址，并附 App Store 链接（id1417078253）与多端二维码。
- GitHub 仓库：https://api.github.com/repos/dcloudio/hello-uniapp → HTTP 200：stars **3048**、default_branch master、pushed 2026-05-29、desc「uni-app框架演示示例」。

## 4. 热度依据（问题 4：npm 周下载 + GitHub star 双源）

- https://registry.npmjs.org/@dcloudio/uni-ui/latest → HTTP 200：latest **1.5.12**，repo git+https://github.com/dcloudio/uni-ui.git。
- https://api.npmjs.org/downloads/point/last-week/@dcloudio/uni-ui → HTTP 200：**周下载 6,798**（区间 2026-11-15~2026-11-21）。
- https://api.npmjs.org/downloads/point/last-month/@dcloudio/uni-ui → HTTP 200：**月下载 27,368**（2026-10-23~2026-11-21）。
- https://api.github.com/repos/dcloudio/uni-ui → HTTP 200：**stars 2,090**、forks 658、created 2018-12-03、pushed 2026-11-20（default branch x-release，见 §1d 警示）。
- 口径提示：uni-ui 主流安装走 HBuilderX/uni_modules/插件市场（不经 npm），npm 数字系统性低估生态热度；插件市场主页面 177KB 实抓成功即为佐证。

## 5. 官方设计规范页（问题 5：有「色彩说明/设计资源/uni-sass」三专页，无总纲页）

- **色彩说明**：https://uniapp.dcloud.net.cn/component/uniui/color.html → HTTP 200（见 §2a，这就是官方颜色规范页）。
- **ui 设计资源**：https://uniapp.dcloud.net.cn/component/uniui/resource.html → HTTP 200, 75533B。原文「我们提供uni-ui组件的Sketch设计资源，您可以根据需要进行下载。Axure资源正在整理和完善中。」Sketch 直链（页面内实抓）：**https://qiniu-web-assets.dcloud.net.cn/unidoc/zh/uniui.sketch**。文档源码仓亦暴露：gitcode.com/dcloud/unidocs-zh（resource.md 编辑链接）。
- **uni-sass 辅助样式**：见 §2c。
- **无「设计规范」总纲页**（对照 element-plus 那种设计指南不存在）。判定法（可复核）：本站真实内容页为 SSR（uni-ui.html 83071B 且含正文关键词），任意无效路由返回 **85717B 通用壳**；实测 `component/uniui.html`、`component/design.html`、`design.html`、`component/uniui/uni-scss.html`（正确拼写是 uni-**sass**）均返回 85717B 壳且无正文 → 判定不存在。
- 检索渠道：Bing（HTTP 200 可用）搜「设计规范」未发现官方规范页（首屏命中的是快速上手与第三方文章）；DuckDuckGo HTTP 000；本机 web_search 插件 404。诚实结论：三渠道均未发现，加壳证伪，按「不存在」收录，Lead 如有内部线索可推翻。

## 6. RuoYi-App 仓库核验（问题 6）

https://gitee.com/api/v5/repos/y_project/RuoYi-App → HTTP 200：
- full_name `y_project/RuoYi-App`，human_name「若依/RuoYi-App」
- **stars 7,851**（与 Lead 数字完全一致）、forks 6,723
- **default_branch `master`** ✓
- **updated_at 2026-11-20T10:46:22+08:00；pushed_at 2026-09-23T21:16:44+08:00**（最近代码推送约 2 个月前，仍属现役维护）
- desc：「🎉 RuoYi APP 移动端框架，**基于uniapp+uniui封装**的一套基础模版，支持H5、APP、微信小程序、支付宝小程序等，实现了与RuoYi-Vue、RuoYi-Cloud后台完美对接。」——官方简介自证 uni-ui 现役实现，可直接作卡内引用。

## 7. 需 Lead 复核的不确定点

1. **双色板取舍**：theme.scss（#4cd964/#f0ad4e/#dd524d + element 灰阶）与 color.html/variables.scss（#18bc37/#f3a73f/#e43d33/#8f939c）均为官方产物。本报告建议卡以 color.html 为「现行默认」，theme.scss 标「遗留兼容」——请 Lead 拍板口径。
2. **uni-sass.html 文本「$border-radius-root 默认 0.25rpx」与源码 `$uni-radius-root: 5px` 冲突**（疑文档笔误或抓取断行失真）。圆角基准建议按源码 5px + lg=10px + xl=30px，标注此疑点。
3. **docs 入口 URL 纠偏**：`component/uniui.html`（Lead 底稿 URL）实为 85717B 通用壳；有效入口是 `component/uniui/uni-ui.html`。卡片引用请用后者。
4. **官方无子分类**：卡内若按「宫格/列表/表单/反馈」等分组，须注明自拟；官方仅「内置 vs 扩展（uni-ui）」两层。
5. **uniui.dcloud.net.cn → HTTP 000**：域名不可达（不存在或本网封锁），Lead 若见过此域名出处请提供，否则按失效处理。
6. **uni-ui x 混淆风险**：GitHub 默认分支已是 uni-app x 新库（中性无色理念），卡内「默认视觉」必须锚定经典 uni-ui 1.5.12 + net.cn 文档。
7. **npm 周下载 6,798 是否采信为热度指标**：主渠道 uni_modules 不经 npm，建议卡内并列 GitHub star（2,090）与 RuoYi-App star（7,851）佐证生态位。
8. **hello uniapp 在线 demo 仅验证壳层**（HTTP 200 + 标题 + 资源脚本）；深层页面渲染效果未走查，截图取证需真浏览器。
9. **hello-uniapp 与 RuoYi-App 的 star 数为抓取时点值**（2026-11-23），引用时建议标注「截至」日期。
10. **docs 源码仓在 gitcode.com/dcloud/unidocs-zh**（由编辑链接推得，未实抓 raw md 复核色值）——如需逐字引用文档原文可从该仓拉 md 二次核对。
