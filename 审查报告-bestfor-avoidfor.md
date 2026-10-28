# 全站 BEST FOR / AVOID FOR 场景标注审查报告

> 审查对象：`dashboard/data.js` 全部 **151 张风格卡**的 `best_for[]` / `avoid_for[]`（合计约 860 条标注）
> 审查方式：11 组并行独立审查（按家族分组）+ 主会话终审核对（全部误收判定与原文逐条比对）＋少量定向联网核证
> 审查判据：任务书四关（实务存在性 / 典型性分级 / 概念偷换检查 / avoid_for 反向核查），判错标尺 = swiss-style「后台系统」判例
> 红线：只读审查，未修改任何文件。以下全部为**建议**，经批准后由主会话统一落库。

---

## 一、总体结论

| 指标 | 数量 |
|---|---|
| 审查卡数 | 151 / 151（全量，无一遗漏） |
| **通过（无需修正）的卡** | **108 张** |
| **有修正建议的卡** | **43 张** |
| 修正建议总条数 | **55 条**（含 2 条数据格式修复） |
| ├ best_for 误收移除 | 13 条 |
| ├ best_for 改写 | 4 条 |
| ├ best_for 漏收新增 | 4 条 |
| ├ avoid_for 过度移除/收窄 | 7 条 |
| ├ avoid_for 漏收新增 | 25 条 |
| └ 文案/格式修复 | 2 条 |
| 存疑待证（不强制修正） | 6 条 |
| avoid_for「过度」误标（把少见组合当禁止） | 确认 5 处（已计入上表 7 条内） |

一句话总评：**标注体系整体质量高于预期**——151 卡中 108 张四关全过；问题高度集中于三类模式（见下节），没有发现成片性、系统性的乱标。历史最担忧的"设计史系概念偷换"实际命中 4 处（bauhaus 创意工具、nasa-punk 工具类产品、biopunk 生物科技品牌、voxel 数据可视化），全部与瑞士后台判例同构。

## 二、跨组共性发现（审查的真正产出）

1. **"泛化行业词当场景写"是最大错误模式（误收 13 条中占 9 条）**。
   表现为把"该风格的气质与某行业有关联"写成"适合某行业的产品"：`工具类产品`（nasa-punk · NASA 朋克）、`生物科技品牌`（biopunk · 生化朋克）、`金融面板`（glassmorphism · 玻璃拟态）、`创意工具`（bauhaus · 包豪斯风）、`开发者工具`（hud-fui · HUD/科幻 FUI）。判别方法一律回归瑞士判例：**该风格的视觉签名是否真被主流产品用于该场景，还是只有方法论/气质层面的关联**。
2. **同族 avoid_for 口径不一致（漏收 25 条的主因）**。
   同一家族里 A 卡列了「无障碍」「儿童」「长文阅读」，同害的 B 卡却没列：liquid-glass（液态玻璃）漏无障碍（前辈 glassmorphism · 玻璃拟态已列）、y2k（Y2K 千禧风）/cyberpunk-ui（赛博朋克界面）/web2-retro（Web 2.0 复古）/neon-sign（霓虹灯牌）漏阅读或无障碍、antd 系 5 张卡漏儿童（element-plus · 饿了么 Element Plus 已列）。**建议落库时顺带建立"avoid_for 家族基准词表"**，防止未来新增卡再漂移。
3. **avoid_for 条目过少的卡是漏收高发区**。
   raygun-gothic（射线枪哥特）仅 1 条、atomic-punk（原子朋克）/blueprint（工程蓝图）/web2-retro（Web 2.0 复古）各 1 条——凡是 avoid_for 只有 1-2 条的世界观系卡，几乎都存在该列未列的严肃场景雷区。
4. **把"少见但真实的正面组合"误标为禁止（过度 5 处）**。
   flat-2x（扁平 2.0）×休闲游戏（Alto's Adventure）、blueprint（工程蓝图）×极客婚礼、neumorphism（新拟物）×暗色模式、analog-horror（模拟恐怖）×万圣节商业营销（与自家 best_for 自相矛盾）、skeuomorphism（经典拟物）×认知无障碍（老年模式拟物化是真实做法）。
5. **数据质量瑕疵 3 处**（非标注错误，落库时顺手修）：monochrome（黑白单色）的「 needing…」中英混杂残缺文案、web-brutalism（网页粗野主义）「 Counter-culture」前导空格、victorian（维多利亚风）「茶饮律所」双场景捏合词组。

---

## 三、《修正建议清单》（55 条，待批准后落库）

> 格式：卡 id | 字段 | 操作 | 依据。每条均可独立执行；同一卡多条建议按序执行互不冲突。

### 3.1 best_for 误收移除（13 条）

| # | 卡 id | 卡名 | 字段 | 操作 | 一句依据 |
|---|---|---|---|---|---|
| 1 | bauhaus | 包豪斯风 | best_for | 移除「创意工具」 | 无主流创意工具以包豪斯视觉签名为产品语言（Figma/Adobe/Canva 均中性 UI），仅概念稿；"设计方法论源头"≠"视觉适配"，判例同构 |
| 2 | japandi | 日式北欧 Japandi | best_for | 移除「疗愈应用」 | 仅 Dribbble 概念稿与小众独立 App，无主流产品，未达 BEST FOR 典型性门槛（可替换「香氛/护肤品牌」） |
| 3 | glassmorphism | 玻璃拟态 | best_for | 移除「金融面板」 | 面板=长时凝视+高密度工作界面，半透明层叠损害读取效率，与瑞士后台判例同根因；真实银行/券商面板均扁平高密度 |
| 4 | neumorphism | 新拟物 | best_for | 移除「健康冥想」 | 举不出上线实证（仅概念稿）且非公认代表场景（公认原生题材=播放器+家电控件）；并入「概念演示」 |
| 5 | nasa-punk | NASA 朋克 | best_for | 移除「工具类产品」 | 范围过宽无选型信息量+概念偷换（系统工程方法论≠做旧视觉适配工具界面）+无实证，判例同构 |
| 6 | biopunk | 生化朋克 | best_for | 移除「生物科技品牌」 | 概念偷换：反乌托邦批判想象≠品牌语言；实务反证 Ginkgo Bioworks/Moderna 全走洁净现代实验室风 |
| 7 | mac-platinum | Mac 白金时代 | best_for | 移除「开发者文档」（或窄化为「复古计算社区文档」） | 默认读法（现代产品文档）无实证——Stripe/MDN 均现代风；仅复古计算社区窄义成立 |
| 8 | pixel-art-ui | 像素风 | best_for | 移除「创意市集」（可替换「独立创作平台」） | 线下市集主流视觉是手作插画/纸质质感，像素仅复古主题摊位偶见；真实存在但罕见+指向不明 |
| 9 | y2k-pro | 千禧 Y2K | best_for | 移除「复古企业主题」 | 同义反复——把风格定义复述成场景；真实落地（windows93.net 式戏仿 OS 页）已被「工具类怀旧彩蛋」覆盖 |
| 10 | voxel | 体素风 | best_for | 移除「数据可视化积木」 | 概念偷换——"方块构成的信息图表"（华夫图/单元图）≠体素美学适配数据可视化；实证仅一次性项目 |
| 11 | hud-fui | HUD / 科幻 FUI | best_for | 移除「智能家居」 | 真实智能家居产品（Apple Home/米家/SmartThings）无一采用 FUI；存在的只是概念演示视频，且是全天候操作的功能产品 |
| 12 | hud-fui | HUD / 科幻 FUI | best_for | 移除「开发者工具」 | VS Code/GitHub/JetBrains 无一采用 FUI 全息风；八小时生产力界面与"看"的风格错配，判例同构 |
| 13 | esports-hud | 电竞 HUD | best_for | 移除「运动竞技类 App」 | Keep/Strava/Nike Run Club 无一采用电竞 HUD；对抗色+爆炸反馈与大众健身性质错配 |

### 3.2 best_for 改写（4 条）

| # | 卡 id | 卡名 | 字段 | 操作 | 一句依据 |
|---|---|---|---|---|---|
| 14 | dieselpunk | 柴油朋克 | best_for | 「蒸汽波之外的复古科幻」→「复古科幻影视概念/插画项目」 | 原文是兜底分类语而非可验证场景；真实载体是《天空上尉与明日世界》式影视概念与插画 |
| 15 | dark-oled | 暗色 OLED | best_for | 「夜间阅读」→「夜间信息流/媒体浏览」 | 纯黑底白字与长文互斥（halation 效应+正极性可读性研究）；阅读 App 夜间模式实做是深灰 #121212，非本卡纯黑美学 |
| 16 | spatial-ui | 空间计算界面 | best_for | 「沉浸式展览」→「AR 展览导览」 | 沉浸展本体主流是投影映射与互动墙；空间 UI 在展览语境的真实载体是半透明 AR 导览层 |
| 17 | figma-style | Figma 风 | best_for | 「协作产品」→「可视化协作（白板/头脑风暴类）」 | 通用协作文档（Notion/飞书）并非 Figma 风典型，防概念泛化；白板类（tldraw/Excalidraw）才成立 |

### 3.3 best_for 漏收新增（4 条）

| # | 卡 id | 卡名 | 字段 | 操作 | 一句依据 |
|---|---|---|---|---|---|
| 18 | glassmorphism | 玻璃拟态 | best_for | 新增「天气类氛围应用」 | 实证 Apple 天气 App——玻璃面板浮于动态天气场景之上，最扎实的主力场景 |
| 19 | glassmorphism | 玻璃拟态 | best_for | 新增「加密货币营销页」 | 2021 加密牛市玻璃卡片营销页是金融域玻璃的真实主场 |
| 20 | esports-hud | 电竞 HUD | best_for | 新增「电竞比分与赛事数据平台」 | 实证 HLTV App、拳头赛事官网数据页——替代被移除「运动竞技类 App」的真实典型场景 |
| 21 | sketch-wireframe | 手绘线框 | best_for | 新增「设计工具官网/原型工具营销」 | Balsamiq/Excalidraw 官网本身就是手绘线框风——该风格最有说服力的商业实证场景 |

### 3.4 avoid_for 过度移除/收窄（7 条）

| # | 卡 id | 卡名 | 字段 | 操作 | 一句依据 |
|---|---|---|---|---|---|
| 22 | flat-2x | 扁平 2.0 | avoid_for | 「游戏」→「重度沉浸式游戏」 | Alto's Adventure（长阴影）、Two Dots 等休闲游戏以扁平 2.0 为成名语言；仅重度沉浸式游戏相斥 |
| 23 | neumorphism | 新拟物 | avoid_for | 移除「深色模式」 | 暗色软 UI（暗底+浅浮面+细高光）是大量存在的成熟变体；真硬伤是低对比，已被「无障碍优先」覆盖 |
| 24 | skeuomorphism | 经典拟物 | avoid_for | 「无障碍优先」→「需动态字体/主题适配的产品」 | 实体隐喻反而利于认知无障碍（老年模式大图标拟物化是真实做法）；硬伤仅纹理底细字与动态字体适配 |
| 25 | analog-horror | 模拟恐怖 | avoid_for | 移除「商业品牌」 | 与自家 best_for「万圣节活动」自相矛盾——恐怖片宣发/游戏/娱乐品牌 campaign 真实常见 |
| 26 | blueprint | 工程蓝图 | avoid_for | 移除「婚礼」（保留「儿童」） | 极客向蓝图婚礼请柬是真实存在的小众正面实践，属"少见组合"而非"互相伤害" |
| 27 | handcrafted | 手作质感 | avoid_for | 「科技公司」→「硬核工程工具」 | 反例 Etsy——手作质感恰是科技公司常用的人文软化剂；真实相克的是硬核/工程/性能型工具 |
| 28 | neo-fauvism | 新野兽派 | avoid_for | 「儿童（色彩过激）」→「儿童（笔触语义混乱、成人艺术语感）」 | 乐高/Crayola/Nickelodeon 证明儿童不忌高饱和猛色——方向可保留，依据必须改写 |

### 3.5 avoid_for 漏收新增（25 条）

| # | 卡 id | 卡名 | 字段 | 操作 | 一句依据 |
|---|---|---|---|---|---|
| 29 | analog-horror | 模拟恐怖 | avoid_for | 新增「信任敏感型品牌（金融/母婴/日用）」 | 恐怖语境真正伤害的是信任，替换被移除的「商业品牌」 |
| 30 | notion-style | Notion 文档风 | avoid_for | 新增「儿童/低龄教育产品」 | 低刺激黑白文档风与低龄产品所需高唤醒/大图形/强反馈互斥；同族卡均列"儿童"而本卡漏 |
| 31 | punk-zine | 朋克 Zine | avoid_for | 新增「无障碍要求高的场景」 | 剪贴拆词+扫描颗粒+手写批注对低视力用户与读屏为实质障碍；同族卡均已列 |
| 32 | glassmorphism | 玻璃拟态 | avoid_for | 新增「数据密集仪表盘/后台」 | 与移除「金融面板」互为表里，按瑞士判例补入边界 |
| 33 | liquid-glass | 液态玻璃 | avoid_for | 新增「无障碍优先产品」 | 2025 液态玻璃强透射引发大规模可读性批评、苹果专设辅助开关；前辈 glassmorphism 已列，此处漏列口径不一致 |
| 34 | hud-fui | HUD / 科幻 FUI | avoid_for | 新增「常规企业后台/生产力工具」 | 发光装饰与密集动效对高频操作界面互伤；与误收「开发者工具」互证划界 |
| 35 | generative-art | 生成艺术 | avoid_for | 新增「功能优先的常规产品界面」 | 生成结果不可复现，与功能 UI 所需可预期/状态一致本质冲突 |
| 36 | nasa-punk | NASA 朋克 | avoid_for | 新增「医疗、金融等高可信场景」 | 做旧漆面与任务徽章的"扮演感"削弱严肃服务可信度；本卡 avoid 仅 2 条偏薄 |
| 37 | atomic-punk | 原子朋克 | avoid_for | 新增「医疗健康」 | 辐射/核爆符号与健康语境直接冲突 |
| 38 | dieselpunk | 柴油朋克 | avoid_for | 新增「儿童」 | 战争、军械、煤烟意象不宜儿童场景 |
| 39 | raygun-gothic | 射线枪哥特 | avoid_for | 新增「日常生产力工具、严肃企业服务」 | pulp 玩具感与生产力场景互相伤害；本卡 avoid 仅 1 条为全库最少 |
| 40 | classic-mac-1bit | 初代 Mac 黑白 | avoid_for | 新增「电商、影像密集场景」 | 1bit 无法承载摄影与彩色商品图，属硬性能力冲突 |
| 41 | blueprint | 工程蓝图 | avoid_for | 新增「长文阅读场景」 | 深底白细线+密集标注的长时阅读易疲劳（与 terminal-aesthetic 同理） |
| 42 | y2k | Y2K 千禧风 | avoid_for | 新增「无障碍场景」 | 糖果渐变底+铬/白字对比普遍低于 WCAG，与同组 vaporwave/glitch 已列项对齐 |
| 43 | cyberpunk-ui | 赛博朋克界面 | avoid_for | 新增「正文阅读」 | 荧光强调色+暗底与长文互斥，同组 glitch-art 已列而此卡同害未收 |
| 44 | web2-retro | Web 2.0 复古 | avoid_for | 新增「无障碍场景」 | 果冻渐变/光泽底浅字对比不足；本卡 avoid 仅 1 条与同组明显失衡 |
| 45 | dark-oled | 暗色 OLED | avoid_for | 新增「长文深度阅读」 | 与 3.2-15 改写配套补位 |
| 46 | neon-sign | 霓虹灯牌 | avoid_for | 新增「长文阅读」 | 强发光描边伤正文持续阅读，与 acid-graphics「阅读产品」同理 |
| 47 | corporate-memphis | 企业孟菲斯 | avoid_for | 新增「高端/奢侈品牌」 | 通用免费感+去人化扁平与高端定位直接冲突；奢侈品牌数字视觉全部回避此类插画 |
| 48 | ant-design | 阿里 Ant Design | avoid_for | 新增「儿童产品」 | 中性密排企业风与儿童趣味需求互斥；对照 element-plus「儿童产品」基准逐卡查漏 |
| 49 | arco | 字节 Arco Design | avoid_for | 新增「儿童产品」 | 同上 |
| 50 | tdesign | 腾讯 TDesign | avoid_for | 新增「儿童产品」 | 同上 |
| 51 | carbon | IBM Carbon | avoid_for | 新增「儿童产品」 | 「轻快 C 端」未覆盖儿童维度，IBM Plex 网格秩序对儿童不适配 |
| 52 | fluent | Fluent 设计 | avoid_for | 新增「儿童产品」 | Fluent 中性企业感与儿童产品互斥 |
| 53 | apple-hig | 苹果 HIG | avoid_for | 新增「Web 中后台/数据密集系统」 | HIG 为触屏 App 设计，不提供后台表格/密排范式（「跨平台差异化」已列故不重复） |

### 3.6 文案/格式修复（2 条）

| # | 卡 id | 卡名 | 字段 | 操作 | 依据 |
|---|---|---|---|---|---|
| 54 | monochrome | 黑白单色 | avoid_for | 「 needing 色彩编码的场景（如数据可视化密集）」→「需要色彩编码的场景（如数据可视化密集）」 | 中英混杂替换残留，语义方向本身正确 |
| 55 | web-brutalism | 网页粗野主义 | best_for | 「 Counter-culture 品牌」去除前导空格 | 数据格式瑕疵 |

---

## 四、逐卡判定明细

> 43 张有修正的卡展开判定；108 张全过卡以紧凑行列出（✅ = 四关全过，附关键实证）。

### A 组 · swiss-minimal 家族（18 卡：14 ✅ + 4 ⚠️）

**swiss-style 瑞士风格** ✅ 全过。B 四条实证：Braun/IBM（企业官网）、Apple Developer/Stripe Docs（文档站）、MoMA（博物馆）、McKinsey/BCG（咨询报告）。A 三条成立。**专项判定**：「后台系统」已按判例移出 best_for，且**不应**反向加入 avoid_for——瑞士式克制在真实后台并不互伤（Linear 应用本身近瑞士极简），只是不构成风格签名。
**minimalism** ✅ 全过。Medium/iA（内容）、Things 3/Bear/Apple 系统应用（工具——签名确被主流产品采用，非概念偷换，此为它与 swiss→后台判例的本质区别）、COS/The Row（高级品牌）。
**swiss-modernism-2** ✅ 全过。Linear/Vercel（开发者产品/技术品牌）。
**flat-design** ✅ 全过。iOS 7+/Material 即风格本体（移动应用/工具类产品为界面语言本体，无偷换）。
**flat-2x 扁平 2.0** ⚠️ 修正 #22。B 四条全过（YouTube、淘宝/京东、Atlassian Atlaskit、Duolingo）；A「暗黑风品牌」通过。
**exaggerated-minimalism** ✅ 全过。Jacquemus/SSENSE（时装）。
**editorial** ✅ 全过。Medium/Kinfolk/The New Yorker/年报；A「工具后台」方向正确（同瑞士判例）。
**monochrome 黑白单色** ⚠️ 修正 #54。B 四条全过（Chanel/The Row）；A「 needing…」依据成立但文案残缺。
**big-typography** ✅ 全过。A「表单工具/数据后台」方向正确。
**newspaper** ✅ 全过。Paper.li、Morning Brew。
**bauhaus 包豪斯风** ⚠️ 修正 #1。B 前三条通过（包豪斯基金会/bauhaus100、文创百年母题、百年展览视觉）；B「创意工具」误收；A 两条通过。
**mid-century** ✅ 全过。Article/West Elm、美式 diner。
**japanese-minimal** ✅ 全过。MUJI、Ippodo/Shoyeido、Hobonichi；「冥想应用」实证偏弱但真实（Oak 禅圆相），典型性中等可保留。
**japandi** ⚠️ 修正 #2。B 其余三条通过（Japandi 即室内设计品类词、民宿头部风格词）。
**scandinavian** ✅ 全过。IKEA/HAY/ferm LIVING；「SaaS 营销页」通过——Zendesk(哥本哈根)/Pleo/Lunar，限定"营销页"非操作界面，无偷换。
**e-ink-paper** ✅ 全过。Kindle/微信读书、reMarkable（纸感即品类签名，非偷换）、iA Writer/OmmWriter、Light Phone。
**quiet-luxury** ✅ 全过。The Row/Loro Piana/Bottega Veneta、Pictet（私人银行）。
**japanese-magazine** ✅ 全过。BEAMS、マガジンハウス、CCHANNEL。

### B 组 · brutalist + grid-module（11 卡：8 ✅ + 3 ⚠️）

**neubrutalism** ✅ 全过。Gumroad（Gen Z 品牌/创意电商双实证）、HackerNoon 2022 改版+Figma Config（设计工具）、danluu.com 一脉（技术博客）。
**bento-grid** ✅ 全过。Apple 产品页/Raycast/Vercel（营销页恰是正主场）、bento.me（个人主页）；儿童/疗愈场景与它不互斥，不构成漏收。
**notion-style** ⚠️ 修正 #30。B 四条全过（Notion 本尊、AFFiNE/AppFlowy、notion.site 主页）；A「营销首页」「游戏娱乐」通过。
**web-brutalism** ⚠️ 修正 #55（格式）。B 全过（brutalistwebsites.com、独立刊物、danluu.com）；A「无障碍存疑场景慎用」措辞恰当不过度。
**anti-design** ✅ 全过。100 gecs/PC Music、MSCHF/Vetements。
**punk-zine** ⚠️ 修正 #31。B 四条全过（复印机文化本源、Supreme zine 文化）。
**gen-z-chaos** ✅ 全过。MSCHF drops。
**maximalism** ✅ 全过。La DoubleJ、The Face 复刊版。
**swiss-punk** ✅ 全过。Weingart/巴塞尔传统、海报双年展、Pangram Pangram/Dinamo（type foundry 惯例）。
**post-soviet** ✅ 全过。Vetements/Gosha Rubchinskiy、Calvert Journal、HBO《切尔诺贝利》主视觉。
**concrete-minimal** ✅ 全过。安藤忠雄系事务所、Norm Architects、美术馆灰阶惯例。

### C 组 · skeuomorph + glass-gloss（14 卡：10 ✅ + 4 ⚠️）

**neumorphism 新拟物** ⚠️ 修正 #4、#23。B「智能家居面板」「音乐播放器」「概念演示」通过（软 UI 浪潮标志性题材/风格起源题材）；A「数据密集后台」「无障碍优先」通过。
**skeuomorphism 经典拟物** ⚠️ 修正 #24。B 全过（炉石传说毡面牌桌、djay Pro 唱机、吉他效果器插件）；A「信息密集工具」「现代 SaaS」通过。
**claymorphism** ✅ 全过。Khan Academy Kids、Finch、Clay Jam。
**toy-3d** ✅ 全过。LEGO DUPLO、Discord Wumpus。
**3d-hyperrealism** ✅ 全过。Apple/Dyson 产品页、Balenciaga 3D 官网/Gucci Town、Razer/GoPro。
**inflated-3d** ✅ 全过。双11/618 KV 充气 3D 数字。
**glassmorphism 玻璃拟态** ⚠️ 修正 #3、#18、#19、#32。B「现代 SaaS」通过（Arc/Raycast，限营销页与浅层界面）、「音乐播放器」（Apple Music/macOS 控制中心）、「系统界面」（iOS/macOS/visionOS）通过；A 三条通过。
**liquid-glass 液态玻璃** ⚠️ 修正 #33。B 四条全过（iOS 26/macOS Tahoe、发布会预览页）；A「性能受限设备」「长文阅读」通过。
**frutiger-aero** ✅ 全过。气泡水珠是 2000s 环保与饮水营销原生土壤；A「赛博朋克项目」方向正确。
**aero-glass** ✅ 全过。WindowBlinds 社区；A「性能受限场景」有史实支撑（Aero 合成 GPU 门槛）。
**aqua** ✅ 全过。iTunes 1–6（果冻按钮即出自播放器控件）。
**aurora 极光渐变** ✅ 全过。Stripe/Linear（科技品牌页）、Sora 预览页（AI 产品）、Stripe/Plaid（金融科技——营销页性质，与 glassmorphism「金融面板」判罚不矛盾）、Framer/Runway。
**holographic** ✅ 全过。PC Music 谱系、美妆潮玩、贴纸文创。
**chrome-metal** ✅ 全过。80s 谱系+2024 回潮、Harley-Davidson、Chrome Hearts。

### D 组 · retrofuture（13 卡：5 ✅ + 8 ⚠️）

**cassette-futurism** ✅ 全过。cool-retro-term、《Alien: Isolation》CRT 控制台、Vintage Computer Festival、Home《Resonance》MV。表述建议（不计修正）：「复古科技主题」可具体化为"主题展会/空间/周边"。
**nasa-punk** ⚠️ 修正 #5、#36。B「科幻游戏 UI」（Observation）「航天科普」（NASA worm 复兴/任务徽章文化）「硬核科技品牌」（Anicorn×NASA 联名）通过。
**atomic-punk** ⚠️ 修正 #37。B 全过（Fallout、50's Diner/Googie、Atomic Hobo 播客、Pip-Boy 复刻同人）；A 单条通过（表述建议：改写为"真实商业航天产品（科普传播语境除外）"）。
**dieselpunk** ⚠️ 修正 #14、#38。B「战争/工业游戏」（德军总部：新秩序）「重型机械品牌」（Ural 二战复古营销）「密室主题」通过。
**steampunk** ✅ 全过。Frostpunk、Scythe Digital Edition、Truth Coffee Roasters（世界最佳咖啡馆级实证）、D&D Eberron。
**terminal-aesthetic** ✅ 全过。Warp/starship.rs/Hyper（开发者工具真实主流——判例基准确认）、terminal.shop（SSH 卖咖啡）、Def Con、dbt/Airflow（终端即数据工具真实界面）。
**raygun-gothic** ⚠️ 修正 #39。B 全过（1955 迪士尼明日世界 TWA Moonliner、pulp 封面复兴、Atomic Liquors 1952）。
**solarpunk** ✅ 全过。Rewiring America、气候教育概念；A「电竞游戏」划界准（《Terra Nil》类生态游戏未被误伤）。
**biopunk** ⚠️ 修正 #6。B「科幻恐怖游戏」（Scorn/Dead Space）「概念艺术站」（Giger 谱系/ArtStation）通过。
**mac-platinum** ⚠️ 修正 #7。B「复古工具」（web 版 System 7）「怀旧彩蛋页」（Windows93.net 同型实践）通过；A「现代消费正篇」"正篇"定位准确。
**classic-mac-1bit** ⚠️ 修正 #40。B 全过（MacPaint 复刻、Susan Kare 致敬、Panic Playdate——Susan Kare 参与图标，血统直接）。
**blueprint** ⚠️ 修正 #26、#41。B 全过（LEGO Architecture、API Blueprint/Apiary——API 文档生态以蓝图隐喻立品牌）。表述建议：「规划类页面」与「产品路线图」语义有重叠，可改写区分。
**high-tech** ✅ 全过。Teenage Engineering TX-6、Shaper Tools、MNT Reform/System76 Thelio。

### E1 组 · neon-nostalgia 前半（9 卡：4 ✅ + 5 ⚠️）

**y2k** ⚠️ 修正 #42。B 全过（Blumarine 2022/Dua Lipa、MAC/Urban Decay Y2K 系列、theme night）。
**pixel-art-ui** ⚠️ 修正 #8；另「音乐游戏」存疑（Rhythm Doctor/NecroDancer 有实证但非音乐游戏主流视觉，典型性边缘，留定夺）。B「indie 游戏」（Stardew Valley/Celeste/Undertale）「复古主题」通过。
**vaporwave** ✅ 全过。Bandcamp 厂牌场景（Beer on the Rug/Dream Catalogue/Vektroid）；A「电商转化页」判得准（风格源自消费主义讽刺）。
**synthwave** ✅ 全过。Kavinsky/The Midnight、Far Cry 3: Blood Dragon、80s 主题酒吧。
**cyberpunk-ui** ⚠️ 修正 #43。B 全过（Cyberpunk 2077、techwear、crypto landing 实证重镇）。
**glitch-art** ✅ 全过。Aphex Twin/Autechre VJ 素材、DDLC/Pony Island、DEF CON。
**web2-retro** ⚠️ 修正 #44。B 全过（Neocities/MySpace 复刻、Internet Yami-Ichi）。
**win95-retro** ✅ 全过。KinitoPET/Home Safety Hotline、windows93.net、98.js。
**dark-oled** ⚠️ 修正 #15、#45。B「开发者工具」（VS Code 暗色默认）「媒体播放」（YouTube/Netflix 黑位省电）「所有产品的第二模式」（系统级双主题）通过；A 两条通过。

### E2 组 · neon-nostalgia 后半（10 卡：6 ✅ + 4 ⚠️）

**acid-graphics** ✅ 全过。锐舞传单本体、Y2K 复兴潮牌。
**neon-sign** ⚠️ 修正 #46。B 全过（餐饮夜店本体、香港霓虹保育/M+ 收藏）。
**city-pop** ✅ 全过。city pop/future funk 歌单默认视觉、喫茶店、永井博插画周边。
**seapunk** ⚠️ 存疑（不强制修正）：B「电子音乐」（Rihanna 2012 SNL 采用其视觉）「泳池派对」「网络艺术项目」（Tumblr 起家）通过；「水饮品牌」举不出整套采用的真实品牌，建议核实后降级或移除。
**weirdcore** ✅ 全过。Weirdcore 工作室（Aphex Twin MV）、Backrooms/Petscop、Neocities 亚型。
**y2k-pro** ⚠️ 修正 #9。B 其余两条通过（Dribbble/Behance 概念稿大类、怀旧彩蛋）。
**bbs** ✅ 全过。PTT（至今活跃的 telnet BBS）、CLI ANSI banner 开发者文化。
**teletext** ✅ 全过。**「新闻索引彩蛋」经核为真实场景**——texttv.nu/SVT Text-TV 网页版至今在用、英国 Teefax 社区复刻；艺术家站（Dan Farrimond）成立。
**ascii-art** ✅ 全过。figlet/cowsay、开源仓库头注释、.sig 传统、BBS ANSI 登录画面。
**voxel** ⚠️ 修正 #10。B 前三条通过（Minecraft/Teardown、Minecraft Education、LEGO 同构）。

### F 组 · scifi-fui + ai-spatial（13 卡：8 ✅ + 5 ⚠️）

**hud-fui** ⚠️ 修正 #11、#12、#34。B「电竞 HUD」（Apex/光环）「概念网站」（Awwwards 概念站/2077 官网）通过。
**diegetic-ui** ✅ 全过。死亡空间脊椎血条、The Expanse、迪士尼银河边缘+奥加翻译器；A「真实产品界面（可读性成本高）」有社区共识支撑。
**scifi-panel** ✅ 全过。Alien: Isolation/FTL、Sevastolink 营销终端页、SOMA/Observation。
**rpg-fantasy-ui** ✅ 全过。暗黑破坏神 IV/博德之门 3、D&D Beyond、百变大侦探。
**esports-hud** ⚠️ 修正 #13、#20。B 前三条通过（LOL S 赛 OB、Streamlabs/StreamElements、FACEIT）。
**mecha-ui** ✅ 全过。装甲核心 6、万代 Gunpla、Anduril 官网（限营销/概念场景）、EVA×G-SHOCK。
**analog-horror** ⚠️ 修正 #25、#29。B 全过（Local 58/Mandela Catalogue、darksynth VHV、怪奇物语季营销）；A「儿童」「医疗场景」通过。
**dark-fantasy** ✅ 全过。艾尔登法环/血源诅咒、Ghost 乐队、Highland Park「Valhalla」。
**ai-native** ✅ 全过且场景写准。ChatGPT/Claude/Perplexity、NotebookLM/Notion AI、Intercom Fin/Zendesk AI；A「无 AI 能力的普通产品硬蹭」是真实反模式。
**spatial-ui** ⚠️ 修正 #16。B 其余三条通过（奔驰/奥迪概念车 HMI 演示）。
**generative-art** ⚠️ 修正 #35。B 全过（Art Blocks/fx(hash)、MIT Media Lab 算法标识、TouchDesigner/Notch）。
**low-poly** ✅ 全过。纪念碑谷/Superhot、2013–2017 科技 hero 潮、AWS isometric 图标集属 isometric 卡、楼盘区位图、地理数据 3D。
**wireframe-lineart** ✅ 全过。语义提示（不计修正）：「CAD 工具」成立的是工程工具的品牌营销视觉（Autodesk/Fusion 360 营销线框渲染），建议 wiki 侧加一句限定防读成"CAD 界面选线框风格"。

### G1 组 · postmodern-pop 前半（16 卡：13 ✅ + 2 ⚠️ + 1 存疑）

**memphis-design** ✅ 全过。Spotify Wrapped 2019；「反差感营销」是真实策略场景。
**psychedelic** ✅ 全过。Monterey/Woodstock 直系、ZVEX 效果器。
**art-deco** ✅ 全过。Waldorf Astoria/和平饭店（百年实证）、Tiffany 复古线、中国豪宅 Art Deco 风潮。
**art-nouveau** ✅ 全过。穆夏生前即画消费海报（JOB 香烟纸）、Kusmi Tea。
**pop-art** ✅ 全过。BE@RBRICK×Keith Haring；A「奢侈品（除非玩反差）」限定词准确（Warhol 生前即画 Absolut）。
**retro-70s** ✅ 全过。咖啡/播客为当下主场景、Levi's Vintage。
**risograph** ✅ 全过。Ditto Press；A 两条均指向工艺本质（专色色偏/滚筒颗粒毁小字），高质量 avoid。
**collage** ✅ 全过。NYT Mag 常聘拼贴、Radiohead《Hail to the Thief》。
**dada** ✅ 全过。Heartfield 政治剪贴直系；**本卡是概念偷换检查的反向正确示范**——达达方法论影响了广告史，但卡正确地未把"影响"写成"适配"。
**handcrafted** ⚠️ 修正 #27。B 四条全过。
**papercut** ✅ 全过。Lotte Reiniger 剪影动画直系、春节窗花 campaign。
**origami** ⚠️ 存疑（不强制修正）：B「金融科技 logo」通过（折纸棱面的轻/稳/结构化语义与 fintech logo 实务吻合；Evernote 折纸大象为知识工具实证）、「初创品牌」（summary 自证）「知识工具」通过；「航空物流」语义成立（纸飞机=轻量+飞行、design.com 备有该品类模板）但缺一手品牌实证，保留待补。
**street-graffiti** ✅ 全过。Nike×Futura；A「奢侈品正装线」限定词精准（LV×Sprouse 证明非正装联名真实存在）。
**comic-halftone** ✅ 全过。优衣库 UT×Marvel、Persona 5 漫画分格 UI。
**kawaii-pastel** ✅ 全过。LINE Friends、三丽鸥×烘焙联名。
**neo-fauvism** ⚠️ 修正 #28。B 四条全过。

### G2 组 · postmodern-pop 后半（15 卡：13 ✅ + 2 ⚠️）

**op-art** ✅ 全过。MoMA 1965《The Responsive Eye》、Rei Harakami《Opa*q》；A「光敏人群慎用」有无障碍依据。
**victorian** ✅ 全过。Fortnum & Mason、Folio Society、Hendrick's Gin。格式附注：「茶饮律所」两条场景捏一个词组，建议拆分。
**baroque** ✅ 全过。Versace Barocco 教科书案例、Cradle of Filth、闪耀暖暖系华丽 UI。
**wild-west** ✅ 全过。荒野大镖客、Texas Roadhouse、Wrangler。附注：「户外品牌」与「牛仔服饰」部分重叠，典型性偏弱但不判误收。
**grunge** ✅ 全过。Nirvana、Sub Pop、Thrasher；Marc Jacobs 1992 属高级时装挪用，不构成 A「大众消费」的反例。
**rave-flyer** ✅ 全过。地下派对海报即风格本体、Brain Dead 系快闪。
**chalkboard** ✅ 全过。咖啡馆菜单板、Khan Academy 早期黑板绿视觉。
**watercolor** ✅ 全过。L'Occitane 水彩植物插画传统。
**dark-academia** ✅ 全过。BookTok 发源场景、品牌秋季营销趋势报告实名可查。
**cinematic-noir** ✅ 全过。L.A. Noire/Disco Elysium、true crime 标题序列。
**corporate-memphis** ⚠️ 修正 #47。B 全过（Facebook Alegria「关于我们」、careers 页惯例、Intercom）——2017-2021 真实主流，至今仍是统计意义上的典型；A「追求差异化的品牌（已是默认脸）」判断成立。格式附注：条目内嵌解释括号与其他卡不一致。
**sketch-wireframe** ⚠️ 修正 #21。B 四条全过（Balsamiq 官方定位、Excalidraw/FigJam）；A 两条通过。
**letterpress** ✅ 全过。letterpress 婚柬成熟高端细分市场、精品包装/名片/菜单。
**isometric** ✅ 全过。2010s 科技插画默认视角、AWS 官方 isometric 架构图标集、SimCity/Habbo/Townscaper。
**ukiyo-e** ✅ 全过。静冈县文旅直接使用《富岳三十六景》、德彪西《海》首版乐谱封面、大神；A「赛博科技」判的是科技产品场景，与 Westworld 海报式文化混搭创作不矛盾，不需要改。

### H 组 · chinese + nature-wellness（15 卡：15 ✅ 全过，全库最佳）

**guochao** ✅ 李宁"悟道"2018 纽约时装周、花西子、故宫口红、大白兔×快乐柠檬。
**neo-chinese** ✅ tea'stone/煮葉、新中式茶空间成品类、新中式民宿主流。
**retro-hongkong** ✅ 敏华冰厅、兰芳园、永庆坊粤语周边。
**cyber-guofeng** ✅ 《生死轮回》、王者天狼系皮肤、徐梦圆 China-X、故宫"清明上河图3.0"、敦煌"数字藏经洞"。
**ink-wash** ✅ 《诗画中国》、竹叶青"论道"、《墨魂》、西窗烛；「国风游戏开场」限定精准（登录页/CG 而非战斗 UI），恰好避开可读性坑。
**palace-style** ✅ 故宫文创、国瓷永丰源"夫人瓷"国宴瓷、《紫禁城》纪录片、贺岁礼盒。
**dunhuang** ✅ 王者×敦煌研究院"遇见飞天"（同时坐实联名与皮肤两条）、十三余×敦煌博物馆汉服。
**wuxia** ✅ 《逆水寒》《天涯明月刀》；「茶酒品牌」联网搜证通过（贵州酱酒"拎壶冲"武侠概念酒、郭大侠白酒 IP、书剑古茶武侠包装）。
**retro-state** ✅ 马路边边、供销社主题店、北冰洋/义利包装沿用——"老字号焕新"非硬凑。
**blue-porcelain** ✅ 景德镇青花茶器品类；「中式婚礼」搜证通过（婚礼纪青花瓷主题套餐，属细分主题非红金主流，成立）。
**organic-biophilic** ✅ Too Good To Go、潮汐/Calm、Grove Collaborative。
**biomimetic** ✅ 合成生物官网流体细胞视觉、Refik Anadol、Apple Watch Breathe 花朵动画（模块级典型，不构成误收）。可选建议（不计强制）：avoid_for 可补「数据密集后台」，但传统金融/政务已覆盖最典型互斥。
**cottagecore** ✅ 乡村烘焙房手绘包装、Etsy 系手作店。
**lo-fi** ✅ 番茄钟主题页、"和电台一起自习"、B 站学习直播间；avoid_for 不收"工具"是正确的（lo-fi 本身就是工具主题皮肤的真实用法，收了会自相矛盾）。
**storybook** ✅ Khan Academy Kids/叽里呱啦、伴鱼绘本；与 kawaii 分界清晰（全部落在叙事绘本场景，无萌系贴纸场景混入）。

### I 组 · reference（17 卡：10 ✅ + 7 ⚠️）

**material-design** ✅ 全过。安卓应用/Google 生态/跨平台工具定位准确；A「拟物/复古项目」成立。
**fluent** ⚠️ 修正 #52。B 全过（Windows 应用/微软生态/企业桌面）；A「强品牌个性产品」通过。**不判漏说明**：微软自家官网即以自家气质做营销页，"品牌向 C 端营销页"不列不算漏。
**apple-hig** ⚠️ 修正 #53。B 全过（iOS/macOS App）。
**metro** ✅ 全过。现状定位经核准确：Win8 开始屏幕/MSN（信息聚合）、Square Home 启动器（工具启动器）、桌面美化复刻社区（复古微软主题）；A「游戏」成立（Xbox dashboard 是平台壳层例外，不构成反例）。
**ant-design** ⚠️ 修正 #48。B 全过（中后台/B 端 SaaS/数据密集工具）；A「品牌向 C 端营销页」通过。
**arco** ⚠️ 修正 #49。B 全过（字节系/飞书生态）；A「重品牌 C 端」通过。
**tdesign** ⚠️ 修正 #50。B 全过（腾讯云生态/企业微信）；A「强个性 C 端」通过。
**linear-style** ✅ 全过。Linear 本尊+Cal.com/Railway/Resend 官网潮流实证（"技术品牌官网"非概念偷换）；A「儿童/生活方式」成立。
**vercel-geist** ✅ 全过。部署平台/开发者品牌/极简工具定位准确。
**shadcn** ✅ 全过。React 应用/SaaS 内部工具/独立开发者；A「非 React 栈」成立（社区移植属衍生品，不推翻）。
**stripe** ✅ 全过。开发者产品官网/API 文档/金融科技——官网本身即营销页实证。
**carbon** ⚠️ 修正 #51。B 全过（IBM 生态/大型 B 端/数据平台）；A「轻快 C 端」通过。
**polaris** ✅ 全过。电商后台/商家工具即 Shopify Admin 本源；表述建议（不计修正）：「SaaS Admin」宜收窄为"电商/交易类 SaaS Admin"。
**atlassian-design** ✅ 全过。Jira/Confluence/Bitbucket 支撑三条 best_for。
**figma-style** ⚠️ 修正 #17。B 其余两条（设计工具/创意软件）通过。
**element-plus** ✅ 全过。中后台/B 端 SaaS/数据表格/企业内部工具+avoid 三条（品牌官网/营销落地页/儿童产品）——**本组 avoid_for 基准卡**。
**vant** ✅ 全过。移动 H5 商城/营销活动页/轻应用/资讯流+avoid 三条——同上基准。

---

## 五、存疑与待证清单（6 条，不强制修正）

| 卡 id | 卡名 | 条目 | 缺什么证据 | 处置建议 |
|---|---|---|---|---|
| origami | 折纸风 | best_for「航空物流」 | 语义与品类旁证成立，缺一手品牌案例 | 保留，补到实证后去除存疑标注 |
| pixel-art-ui | 像素风 | best_for「音乐游戏」 | 有实证（Rhythm Doctor/NecroDancer）但非音游主流视觉 | 留定夺：保留或降级 |
| seapunk | 海洋朋克 | best_for「水饮品牌」 | 举不出整套采用 seapunk 的真实水饮品牌 | 核实后降级或移除 |
| japanese-minimal | 日式极简 | best_for「冥想应用」 | 实证偏弱（Oak），主流 Headspace/Calm 风格不同 | 已判可保留（真实存在、典型性中等） |
| hud-fui | HUD / 科幻 FUI | best_for「智能家居」 | 若改写为「智能家居概念演示」即可通过 | 与修正 #11 二选一 |
| mac-platinum | Mac 白金时代 | best_for「开发者文档」 | 若窄化为「复古计算社区文档」即可通过 | 与修正 #7 二选一 |

## 六、范围外发现与数据质量附注（不计入修正清单，供统筹）

1. **swiss-style（瑞士风格）的 `summary` 字段**仍写有「今天的企业官网、文档站**和后台**，审美源头基本都在这里」——与 best_for 已移除「后台系统」的判例口径相邻，建议改写为纯方法论表述（如「其网格方法论深刻影响了现代界面布局」）以防读者误读为场景背书。
2. **数据格式瑕疵**（除 2 条已入修正清单外）：victorian（维多利亚风）「茶饮律所」双场景捏合词组建议拆分；corporate-memphis（企业孟菲斯）的 avoid_for 条目内嵌解释括号与其他卡格式不一致；atomic-punk（原子朋克）的 avoid 条目「严肃科普以外的航天产品」表述拗口，建议改写为「真实商业航天产品（科普传播语境除外）」。
3. **语义限定建议**（不判错）：wireframe-lineart（线框透视）「CAD 工具」加一句"指工程工具的品牌营销视觉"；blueprint（工程蓝图）「规划类页面」与「产品路线图」语义重叠可改写区分；wild-west（西部风）「户外品牌」与「牛仔服饰」部分重叠。
4. **机制建议**：建立 avoid_for 家族基准词表（无障碍/儿童/长文阅读/医疗金融/品牌营销页为高频基准项），新卡入库与存量巡检时对照，可系统性消除本次发现的口径漂移。

## 七、方法与置信度说明

- 每条标注由独立审查员按四关逐一判定；全部 13 条 best_for 误收与 7 条 avoid_for 过度判定经主会话与 data.js 原文逐条比对，无误读原文情况。
- 实证以设计领域公认案例为主（品牌/产品/官方文档可查证）；对直接影响"误收/漏收"结论的存疑点做了约 6 次定向联网核证（武侠茶酒、青花婚礼、包豪斯创意工具、Japandi 疗愈应用、图文电视彩蛋、暗黑学院秋季营销等），全部留有出处。
- 判为「过度」的 avoid 条目均给出真实正面反例（Alto's Adventure、Etsy、乐高、极客蓝图婚礼等），避免以审查者的口味替代实务判断。
- 本报告为建议清单，**未修改任何文件**；经用户批准后由主会话统一落库 data.js。
