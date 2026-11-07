# 调研笔记 — candy-neubrutalism（糖果新粗野主义）

建档代理：wiki-card-gen 阶段 ①（2026-11-05）。纪律：零编造；每条结论带出处；打不开的渠道写明原因。
本笔记是 card.json / prompt_v2 唯一取证回链点。

## 一、渠道总则

- web_search / web_fetch 插件端点按任务书预警全程未用，一律 PowerShell `Invoke-WebRequest -UseBasicParsing -TimeoutSec 20 -UserAgent 'Mozilla/5.0'` 直连。
- B 站用 bilibili_video 工具直读（bilibili_search 风控未试）；bilibili_subtitles 需登录态，本会话不可用。
- so.com 间歇可用：首个查询正常返回，第二个查询即触发"访问异常页面"风控页。

## 二、URL 验证表（URL | 状态码 | 标题关键词 | 结论）

| URL | 状态 | 标题/证据关键词 | 结论 |
|---|---|---|---|
| https://www.bilibili.com/video/BV1Fk4b6HELk | 200（工具直读） | 设计科普08｜新粗野主义：一句骂人的话，怎么变成了最讨喜的界面 | UP 主风格卡全文直读（见下） |
| https://www.neobrutalism.dev/ | 200 | Neobrutalism components - Start making neobrutalism layouts today | 组件库本体，CSS 直证见下 |
| https://www.neobrutalism.dev/styling | 200 | Styling - Neobrutalism components | 主题生成器；JS chunk 直取 16 色系数据 |
| https://www.neobrutalism.dev/docs/button | 200 | Button 文档页 | 按钮类名直证：rounded-base + border-2 border-border + hover 位移吃影 |
| https://www.nngroup.com/articles/neobrutalism/ | 200 | Neobrutalism: Definition and Best Practices - NN/G | 权威定义稿；实心影 4px 例；Gumroad/Figma 载体表述 |
| https://www.zcool.com.cn/article/ZMTY2NDIxNg==.html | 200 | 设计风格指南：新粗野主义设计_Rico的设计漫想-站酷ZCOOL | 中文设计媒体参考（正文含"插画"×8、"描边"×2，无"圆角/糖果"字样，正文多为图片） |
| https://www.dodonut.com/ | 200 | Migrate to a Website Your Team Can Run \| Bejamas | dodonut.com 已由 Bejamas 接管（内容与 bejamas.com 完全一致，len=116474）；页面正文无 dodonut 字样 |
| https://bejamas.com/ | 200 | 同上 | 同上 |
| gumroad.com 与 www.gumroad.com | 超时×2 | —（20s/25s 均无字节返回） | 渠道失败不录；Gumroad 用色/圆角未能实测。NN/g 文内三处提及其为 neubrutalism 载体（"uses neobrutalism's raw aesthetic"），文案引用走 NN/g |
| web.archive.org 与 archive.org/wayback/available | 连接失败 | — | Wayback 全线不可达；DODONUT 档案页与 Gumroad 存档均取不到 |
| https://www.figma.com/community/search?...query=neubrutalism%20candy | 403 | — | Figma Community 搜索被拒；Figma kit 渠道失败不录 |

## 三、B 站视频直读（UP 主风格卡，唯一权威转述源）

BV1Fk4b6HELk《设计科普08｜新粗野主义：一句骂人的话，怎么变成了最讨喜的界面》，UP 主：路北路陈，发布 2026-11-05，时长 782s，播放 606。

- **时间轴（简介章节直读）**：1955 年班纳姆文章（建筑 New Brutalism，"起初是一句骂人的话"）→ 2014 年起粗野主义网页（"互联网上最丑的网站"上过报道）→ 2022 年起"加了个 Neu"成为界面潮流 → 后来变成设置里的一个主题。
- **UP 风格卡·一句话**：粗黑描边、实心硬投影、大块平涂的亮色、又大又粗的字，今天常配上友好的圆角。
- **UP 风格卡·五样**：① 卡片、按钮、输入框、图片都套粗黑框 ② 投影是一整块实心的黑，往右下错开一两根描边宽 ③ 黄、粉、紫、绿、蓝平涂，几乎不用渐变，配黑白 ④ 标题粗大，正文照样好读 ⑤ 圆角卡片、胶囊按钮也很常见。
- **易翻车**：颜色一多、框一多就挤；文字和底色对比度要够，元素多就多留白，标题正文分清主次。
- **别名（UP 记录）**：网上也有"新野兽派""新野蛮主义"的叫法。
- **别名核查（本代理）**：so.com 搜"柔和新粗野主义"返回头部结果均为"新粗野主义"系文章，该别名未独立成词——如实记录、不采。
- **制作说明（简介直读）**："今天的作品来自作者或品牌的官方发布，画面里都标了出处，参考来源见视频结尾"——但字幕轨需登录（BILIBILI_LOGIN_REQUIRED，按协议不重试），本会话亦无 frames 工具，**视频内"今天的作品"逐条清单与片尾参考来源取不到，如实记缺口**。
- **UP 的"复制给 AI 的描述"**（糖果化表述的旁证）："浅色底……可以用圆角卡片和胶囊按钮"。

## 四、neobrutalism.dev 组件库 CSS/JS 直证（本卡色值与档位的唯一直证源）

页面：首页 / /styling / /docs/button 均 HTTP 200。抓取链路：首页 HTML → 两个 CSS 链接 → c1b954fcfdc612d4.css（167KB 主表）→ /styling 页 JS chunk app/styling/page-ae2732b1eb385ce1.js。

### 4.1 结构直证（CSS 与类名直取）
- `--border-radius: 5px`（基础圆角默认档）；`--radius-md: .375rem`(6px)、`--radius-lg: .5rem`(8px)；pill（3.40282e+38px，即全圆胶囊）4 处；另见 5px/10px/15px !important 与 .25rem 档。
- Button 文档页类名直取：`rounded-base border-2 border-border shadow-nav ... transition-all hover:translate-x-[4px] hover:translate-y-[4px] hover:shadow-none`——按钮=圆角+2px 黑描边+实心影，悬停位移吃影。
- /styling 主题模板直取：`--shadow: Xpx Ypx 0px 0px var(--border)`（实心、0 模糊）；默认 state 直取：radius=5px、shadow 偏移=[4,4]、字重=[heading 700, base 500]；`--border/--foreground/--main-foreground = oklch(0% 0 0)`（描边/正文/主按钮文字全纯黑——**主按钮是亮面黑字，不是白字**）；`--overlay: oklch(0% 0 0 / 0.8)`。
- 首页字体直取：DM Sans（可变字重 100-1000）。

### 4.2 色值谱系（出处等级标注）
/styling 页主题生成器为 monochromatic（主色+同系极浅底）/duotone 两模式 × 16 色系。浅糖果底=高明度（L 88-95%）同系色，饱和点缀=中高饱和（L 42-76%）。

**直证级（首页 CSS hex 直取）**：#5294ff、#ff4d50、#05e17a、#facc00、#7a83ff、**#dcebfe**（浅天蓝底，与下表 blue 系 bg 换算 #DCEBFE 吻合）、#fff/#000、#0000001a（10% 黑，浮层/分隔类）。

**案例归纳级（/styling JS 数据直取后换算 hex）**：

| 色系 | 饱和点缀 main（直取 HSL→换算） | 浅糖果底 bg（直取 HSL→换算） |
|---|---|---|
| yellow | hsl(49,100%,49%) → #FACC00（首页 CSS 同现 #facc00，升直证） | hsl(54,92%,88%) → **#FDF7C4** |
| orange | hsl(28,100%,51%) → #FF7A05 | hsl(33,100%,92%) → #FFEDD6 |
| pink | hsl(332,96%,69%) → **#FC64AB** | hsl(327,73%,95%) → **#FCE9F3** |
| violet | hsl(258,100%,76%) → **#A985FF** | hsl(259,94%,95%) → #EEE6FE |
| green | hsl(152,96%,45%) → #05E17A（首页 CSS 同现） | hsl(142,84%,93%) → **#DEFCE9** |
| sky | hsl(204,100%,50%) → #0099FF | hsl(214,95%,93%) → **#DCEBFE**（首页 CSS #dcebfe 直证吻合） |
| cyan | hsl(190,100%,47%) → #00C8F0 | hsl(190,95%,90%) → #CDF6FE |
| blue | hsl(217,100%,66%) → #5294FF（首页 CSS 直证） | （duotone 模式换底） |

结构色直证：纯黑 #000（oklch(0% 0 0)）、纯白 #fff、10% 黑 #0000001a。

### 4.3 字体清单（/styling 可换装 20 款，模块 39324 直取）
DM Sans（默认，400-900）、Archivo、Archivo Black（仅 400=特粗黑体档）、Bricolage Grotesque、Chivo、Geist、IBM Plex Sans、Inter、Instrument Sans、Lexend、Manrope、Outfit、Poppins、Public Sans、Rubik、Sora、Space Grotesk、Space Mono、Syne、Work Sans。默认字重 heading 700 / base 500 → 气质判断：DM Sans/Poppins/Rubik/Manrope 属圆几何无衬线，"圆润俏皮"有档位支撑（案例归纳级）。

### 4.4 出处等级总结（任务书红线要求）
- **糖果版没有官方规范站**——本卡全部色值与档位的依据=neobrutalism.dev 组件库（社区事实参考实现）CSS/JS 直取，浅底 hex 为 JS 数据换算（案例归纳级）；UP 主五样⑤给"圆角卡片、胶囊按钮也很常见"的定性（无数值）。
- NN/g 权威定义稿全文无 round/candy/pastel 特征词——圆角糖果化的证据链**不来自权威文本**，来自组件库直证+UP 主五样⑤，不冒充官方。

## 五、时间线

| 年份 | 事件 | 出处 |
|---|---|---|
| 1955 | 班纳姆建筑评论文章，New Brutalism 命名（"一句骂人的话"） | BV1Fk4b6HELk 简介章节 |
| 2014 | 粗野主义网页运动（"互联网上最丑的网站"上报道） | BV1Fk4b6HELk 简介章节；web-brutalism 卡 origin |
| 2022 | "加了个 Neu"——界面潮流成型 | BV1Fk4b6HELk 简介章节（07:08） |
| 2022 后 | 糖果变体成为市面主流形态；neobrutalism.dev 组件库默认即柔和版 | 本卡实证（第四节）；Lead 立项口径 |
| 2026-11-05 | UP 主科普视频发布，五样做法收编圆角糖果形态 | BV1Fk4b6HELk |
| 2024 | DODONUT（等距插画机构，视频案例出处）并入 BEJAMAS | Lead 口径 + dodonut.com 现指向 Bejamas 直证；并入年份的独立文字源未取到（Wayback 不可达），**记缺口** |

## 六、代表作品/载体清单（逐条实开情况）

| 载体 | 实开情况 | 用法 |
|---|---|---|
| neobrutalism.dev 组件库 | 200，CSS/JS 直证 | 圆角柔和版的事实参考实现（本卡色值/档位唯一直证源） |
| Gumroad | 直连超时×2，Wayback 不可达 | 不作色值出处；作为载体仅引 NN/g 文内表述 |
| DODONUT（等距插画世界） | dodonut.com→Bejamas 200 | 并入事实直证；插画作品本体取不到档案，插画驱动表述降级为"案例归纳级+Lead 视频考证" |
| Figma Community kit | 403 | 渠道失败不录，不凑数 |
| 站酷 Rico 新粗野主义指南 | 200 | 中文媒体参考；含插画语料 8 处 |

## 七、与近邻卡的实证分界（confuse 底稿）

对照基准：dashboard/manifest.js 与各卡 card.json 直读。

1. **vs neubrutalism（直角街头版，heat 60）**：他们 fp=圆角 0-2px、高饱和撞色 3-4 色大块、破格错位卡片；本卡实证档=圆角 5-15px、浅糖果大面（L 88-95%）+饱和色只作点缀、卡片整齐成系统、插画可当主角。三重分界：圆角档 / 色板明度结构 / 插画与容器章法。
2. **vs web-brutalism（2014 反设计运动，heat 25）**：他们拒绝装修、原生 HTML 裸体、浏览器默认样式、零动效；本卡是规则化的甜——描边、影、圆角、色板全是有章法的系统。分界：反设计与规则化。
3. **vs claymorphism（heat 45）**：同为糖果色+圆角，但黏土是双层弥散软影+无描边+哑光 3D 质感；本卡是实心错位影（0 模糊）+2px 黑描边+全平面。分界：影的物理与描边有无。
4. **vs gen-z-chaos（heat 25）**：同用黑描边+高饱和色，但 Gen Z Chaos 是贴纸截图弹幕乱堆、无栅格、密度高；本卡是容器系统整齐、密度中、留白舒适。分界：母题与栅格。

## 八、CSV #54 血统（渠道说明）

- 原 styles.csv 不在本工作区（glob **/*.csv 无结果）；"#38 经典版与 #54 糖果变体并存"的记载存于库内 neubrutalism 卡 origin 与 cases.domain.js lineage（.tmp-session-log/groupA-cards.json 同文可对勘）。
- 本卡 origin 按"经 neubrutalism 卡 lineage 转记"口径落笔，不冒充一手 CSV。

## 九、调研缺口（如实留空，不编造）

1. UP 主视频"今天的作品"逐条清单+片尾参考来源：字幕需登录、无 frames 工具——取不到。
2. Gumroad 当前版本用色/圆角直测：直连超时——取不到；色值不引它。
3. DODONUT 等距插画作品档案：Wayback 不可达——取不到；"2024 并入"年份引 Lead 口径+dodonut.com 现状直证。
4. Figma Community candy/neubrutalism kit：403——渠道失败。
5. "柔和新粗野主义"别名：头部结果未独立成词——不采，如实记录。

## 十、阶段 2 收尾补充验证（2026-11-05，建档代理·阶段 2）

本节只补阶段 2 新增链接与渠道实测，不改动上文任何结论。逐条 PowerShell `Invoke-WebRequest -UseBasicParsing -TimeoutSec 20/25 -UserAgent 'Mozilla/5.0'` 实开。

### 10.1 入卡 URL 全表（状态码 | 标题 | 用槽）

| URL | 状态 | 标题 | 用槽 |
|---|---|---|---|
| https://www.neobrutalism.dev/ | 200（承 ①+②复开） | Neobrutalism components - Start making neobrutalism layouts today | real_cases[0]（自证"本风格来源"）+ references[0]（official，Lead 指定双槽同链接，见 10.4） |
| https://www.nngroup.com/articles/neobrutalism/ | 200（承 ①+②复开） | Neobrutalism: Definition and Best Practices - NN/G | references[1]（article） |
| https://www.zcool.com.cn/article/ZMTY2NDIxNg==.html | 200（承 ①+②复开） | 设计风格指南：新粗野主义设计_Rico的设计漫想-站酷ZCOOL | references[2]（article） |
| https://www.bilibili.com/video/BV1Fk4b6HELk | 200（承 ①+②复开） | 设计科普08｜新粗野主义：一句骂人的话，怎么变成了最讨喜的界面_哔哩哔哩_bilibili | references[3]（design-media，阶段 2 新增入 references） |
| https://www.dodonut.com/ | 200（承 ①+②复开） | Migrate to a Website Your Team Can Run \| Bejamas | real_cases[1]（血统载体留档，desc 已如实写明现状） |
| https://atomgit.com/gh_mirrors/ne/neobrutalism-components | 200（②新增） | neobrutalism-components:基于 shadcn/ui 的新粗野主义风格组件库 - AtomGit | resources[0] |
| https://atomgit.com/gh_mirrors/retr/neobrutalism | 200（②新增） | neobrutalism:基于 Tailwind CSS 的复古风格组件库项目 - AtomGit | resources[1] |

### 10.2 resources 渠道实测（新链接证据链）

- GitHub API 可达（api.github.com 200）：`ekmas/neobrutalism-components` homepage 字段=**https://neobrutalism.dev**（同源绑定直证），MIT，★5638；`neobrutalism/neobrutalism` homepage=**https://neobrutalism.com/**，MIT，★1634（"A NeoBrutalism styled React + TailwindCSS UI library"）。
- github.com 网页直连 2 次失败（"连接被意外关闭"，TLS1.2 强制无效）——GitHub 网页在本网络不稳，故 resources 走 AtomGit 镜像。
- AtomGit 搜索 "neubrutalism" 200（17 处命中）；**精确名 "neubrutalism_ui" 搜索=暂无结果**——派工单所记名称未寻得，实际镜像名为 neobrutalism-components / neobrutalism（gh_mirrors 组）。
- npm registry API 200（"neobrutalism" 相关包 59 个）；npmjs.com 包页 403×2——npm 网页渠道失败不录。
- GitCode 搜索页返回内容与 AtomGit 完全一致（同 LEN 同命中数，疑同源/重定向），未单独采信。
- Gitee 搜索返回 JS 空壳（len=849，0 命中）——不可判，不录。

### 10.3 槽位判定备注（需 Lead 复核）

1. neobrutalism.dev 同链接入 real_cases[0]（自证）与 references[0]（official）：派工单两处各点名一次，且有库内 neubrutalism 卡 NN/g 同链接双槽先例；如按"一链接一槽"从严，可删 references[0] 保 real_cases。
2. B 站科普视频（BV1Fk4b6HELk）系阶段 2 新增入 references[3]（design-media）：超出派工单列举的三条 references，但为 origin 时间线唯一权威转述源且实开 200；如需收缩可删。
3. real_cases 共 2 条（自证+DODONUT 留档）：Gumroad 超时、Figma kit 403 不录（承 ①）；neobrutalism.dev/styling 页（16 色系主题生成器）未入卡，如需加厚 real_cases 可由 Lead 定夺。


## 色彩段原版存档（2026-11-07 色号移出提示词前 · 考据底档）

以下为本次「色彩段去色号」改写前的原版内容，色值考据以此为准（card.json colors 为指纹级精选，完整谱系在此）：

三层结构：浅糖果大面+黑白灰托底+饱和原色点缀。底色用高明度浅糖果色大面平涂：奶油黄 #FDF7C4、浅粉 #FCE9F3、薰衣草 #EEE6FE、薄荷 #DEFCE9、浅天蓝 #DCEBFE、浅橙 #FFEDD6 一类，纯白底同样常用。全饱和原色退居点缀：糖果粉 #FC64AB、糖果黄 #FACC00、薄荷绿 #05E17A、香芋紫 #A985FF、天蓝 #0099FF 一类，只给主按钮、标签徽章、小色块和插画重点，不铺大底。黑色是结构色：描边、正文、实心影全用纯黑；灰阶做次级文字与分隔。渐变禁用，一切平涂（色值为组件库实证档，糖果版无官方规范）。
