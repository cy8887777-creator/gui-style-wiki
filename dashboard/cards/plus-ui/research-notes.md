# ① 调研笔记 — plus-ui（取证于官方源码直证，2026-11-23；独立审读后勘误版）

## 勘误二（2026-11-23 用户实机官方演示抓偏后定案）

- **侧栏出厂默认是 slate 深，不是白**：settings.ts:15 `sideTheme: 'theme-dark'` + layout/components/Sidebar/index.vue:49 `bgColor = sideTheme==='theme-dark' ? '#111827' : '#ffffff'`（内联 style 挂 .sidebar-shell）。先前只读 tokens/_theme.scss 的 `--menuBg:#ffffff`（那是浅侧栏选项/亮色基线），未查默认 applied 主题，误把可切换选项写成"第一身份"并加"禁深侧栏"错误禁令——已全链纠正（prompt/gui/card.json/card.md/notes/cases/cover/demo）。
- 深侧栏菜单配方（_shell.scss .el-scrollbar.theme-dark）：文字 #e5edf8、hover 白 8%、active 主蓝 22% 软底+白字+border rgba(96,165,250,.24)+inset 3px #60a5fa 指示线；浅套（theme-light）：文字 #1f2937、hover 主蓝 8%、active 主蓝 12%+主蓝字+#409eff 线。
- **菜单项高 40px**（_menu.scss height:40px + margin:3px 8px → 行距 46），先前"50px"无据已纠。
- 悬浮几何直证：_shell.scss .sidebar-container fixed top:12px left:12px height:calc(100vh - 24px)，main-container margin-left=width+12 → 四向 12 内缩成立。
- 版本漂移排除：官方演示登录页品牌词（Plus UI Workspace / 企业级后台管理系统 / Workspace Sign In）与克隆 login.vue 逐字一致 → 演示跑的就是本 6.X 代码+默认设置。
- 用户第三张截图绿色脸=设置面板主题色切换器（蓝→绿），印证"主色可换"，非偏差。
- _theme-dark.scss scope 为 html.dark（整站暗色），与 sideTheme 深侧栏是两条独立链，勿混。

## 勘误（2026-11-23 独立审读后修正）

- 表格行内操作钮软底色：全局规则为 `--app-accent-soft` = rgba(64,158,255,.08)（28px 主蓝 8%，!important 压制页级变体 32px/#356DFF）——先前记录的 rgba(53,109,255,.08) 是 _page-shell.scss 页级混入变体，已被压制，勿再引用。
- 暗色令牌 _theme-dark.scss 现为 229 行（先前记 202 行已失真）；卡面不写行数。
- 门户层特例补录：登录/注册页 login.vue/register.vue 为深蓝多段渐变整页底（#071120→#0f1b33→#15345f + 双 radial 辉光）+ backdrop-filter 玻璃拟物品牌区（blur 18px）+ 28px 大圆角浮起面板——内容区白净与门户沉浸以登录动线为界，已写进九段材质段与限定段。
- 查询表单为固定宽规范（_form.scss：label 68px、输入/下拉 240px、日期 308px），非自适应宽度。
- 表格圆角归中档 10px（--app-radius-md）；14px 基准档归面板/卡片/弹层。
- 输入框聚焦态为 0 0 0 2px 主色淡环（非描边变色）。
- 断点机制：设备检测 + 页面级约 900px 混入（非 Element 栅格断点）。

## 对象与出处

- 对象：plus-ui（RuoYi-Vue-Plus 生态官方前端，dromara 社区 JavaLionLi 维护）
- 仓库：https://gitee.com/JavaLionLi/plus-ui（star 2746 / fork 4492，分支 6.X-Vue，2026-11-23 活跃更新）
- 官方文档站：https://plus-doc.dromara.org/（6.X 为默认版本）
- 家族成员：plus-ui-react（React+AntD 版）、ruoyi-plus-vben5（社区）、ruoyi-plus-soybean（社区）
- 取证底稿：`D:\plus-ui-official`（官方克隆 420 文件）；辅助样本 `D:\plus-ui`（JAM3A 项目，样式基线与官方零 diff 已验证）

## 视觉令牌直证（官方源码 src/assets/styles/tokens/）

- 主色：`$color-primary: #409eff`（_sass-vars.scss:30）——沿用 Element 官方蓝，未换品牌色
- 圆角体系：`--app-radius-base: 14px`（Element 默认 4px 的 3.5 倍），sm/md/lg 三档派生并反接 `--el-border-radius-base`
- 阴影三层：0 1px 2px / 0 8px 24px / 0 14px 36px rgba(15,23,42,…) slate 冷灰调
- 侧栏：白底 #ffffff（menuBg/menuBg-sub）+ 边框 #e5e7eb 分层（告别若依系深侧栏）
- 壳层：页面底 #f5f7fa，面板白，文字 slate 灰阶（menuColor #1f2937 / 表头 #475569 / 激活 #111827）
- 菜单：项高 50px、缩进 12px/8px 级差
- 表头专色：#f8fafc
- 暗色主题：_theme-dark.scss 202 行独立令牌（近黑底、透明度分级文字、accent-strong #60a5fa、固定列不透明处理）
- Element 覆写体系：vendors/element-plus/ 13 文件（card/dialog/dropdown/form/navigation/popper/shell/table/feedback/element-tokens/overrides/misc）
- 组件规范层：components/ 9 文件——页面壳 12px 纵向间距、查询表单 flex 规范、表格操作链接钮 28px 方形圆角+品牌色软底（rgba(53,109,255,.08)/暗色 rgba(64,158,255,.14)）、卡片壳、表格工具列、筛选 tab、选择弹窗

## 与近邻的差异（预埋 confuse）

- vs element-plus（素基准）：同主蓝，但圆角 14px vs 4px、阴影三层自定 vs 官方两档、白侧栏 slate 灰 vs 用户自配深/浅侧栏、操作钮方形软底 vs 官方文字链
- vs xiaoe（深侧栏全卡片容器）：同为 Element 系，xiaoe 深侧栏+一切装卡+渐变横幅门户；plus-ui 白侧栏+直铺面板+无插画门户（登录页分栏品牌区）
- vs tapd（清新双层）：tapd 深侧栏+渐变插画推荐卡门户+内页表格直铺；plus-ui 白侧栏+无渐变全站
- vs weui：完全不同门（移动端小程序规范，无关系）
- 与 ruoyi-ui（原版）：plus-ui 是"重新定参"（14px/三层阴影/灰阶体系），原版是"官方默认参数直接用"——同宗两代脸

## 待核（Lead 复核清单）

- zh 中文名候选：①"plus-ui 现代清爽后台"②"RuoYi-Plus 轻圆角后台"——用户拍板
- 真实案例：无官方在线演示站（README 无演示址）——案例候选：官方文档站 plus-doc、GitCode 仓库页、dromara RuoYi-Vue-Plus 官网页；JAM3A 为私有项目不入卡
- heat：对照 grid-module 族（xiaoe 40/tapd 55），star 2746+fork 4492 高采用率 → 候选 50-55
