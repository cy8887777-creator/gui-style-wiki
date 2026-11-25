# 设计风格 Wiki · INDEX

> AI 消费入口。卡片共 179 张，真源为 dashboard/cards/*/card.json + *.domain.js（索引由 scripts/build_data.py 维护；本知识库由 scripts/gen_md.py 生成）。

## ① 查询协议（AI 必读，4 步）

1. 先扫下方「② 家族谱系表」建立意识：风格家族是存在的、值得判定的；
2. 把设计源实测值（色数 / 圆角 / 阴影 / 字体族 / 密度）逐项对候选卡片的 `fingerprint`；
3. 脚本化比对取 **top-3**，只读这 3 张 `atlas/cards/<slug>/card.md` 做终审，**禁止全库通读**；
4. 结论必须写明「卡片 fingerprint 第 X 项 = 源实测值 Y」，**禁止凭印象转述卡片**。

## ② 家族谱系表

| 家族 | 定位 |
|---|---|
| 软件大厂设计风格 | 大厂软件产品的界面设计语言——有官方规范与组件库，只能用于软件界面，用不到平面与包装。提供识别指纹、风味倾向与官方文档指针。 |
| 瑞士-极简系 | 网格与留白是骨骼：克制、秩序、少即是多。从包豪斯到瑞士学派再到扁平化，一脉相承的理性传统。 |
| 模块-网格系 | 把信息装进圆角模块的拼格逻辑：Bento、仪表盘、卡片化界面。信息密度与秩序感并重。 |
| 拟物-材质系 | 用高光、阴影和纹理模拟真实材质：从皮革缝线到软软的凸起，让界面摸起来像实物。 |
| 透明-光泽系 | 毛玻璃、水润高光、透明塑料感：让内容浮在发光的彩色世界之上。 |
| 粗野-反设计系 | 故意违反好看惯例：粗黑描边、实心硬影、原生感、生猛排版——用糙表达态度。 |
| 复古未来-硬件系 | 想象过去的人如何造未来机器：显像管、面板、拨杆、铆钉，把科幻片道具搬进界面。 |
| 数字怀旧-霓虹系 | 千禧年与 80 年代数字文化的乡愁：霓虹、铬金属、像素、故障、蒸汽波滤镜。 |
| 科幻功能界面系 | 影视与游戏里的未来操作台：全息线框、战术标注、叙事内嵌——科技感的极限演绎。 |
| 后现代-波普系 | 打破现代主义严肃性的装饰回归：孟菲斯的碎点、波普的撞色、装饰艺术的几何华丽。 |
| 本土风格系 | 中文文化圈的当代视觉语言：国潮、新中式、港风、赛博国风——英文世界不覆盖的一支。 |
| 自然疗愈系 | 有机曲线与治愈氛围：自然材质、慢节奏、环保叙事——对抗屏幕疲劳的温柔一派。 |
| AI 与空间系 | 2020s 新介质原生：对话式 AI 界面、空间计算、生成艺术——为对话、眼神与算法而生的界面。 |

## ③ 特征决策树（不知道风格名也能走到对的卡）

```text
主色是不是黑白灰、靠网格与留白？
 ├─ 是 → 字是不是无衬线、版面密不密？
 │        ├─ 网格严整 → 瑞士-极简系（swiss-style / swiss-modernism-2 / editorial…）
 │        └─ 疏朗极简 → minimalism / exaggerated-minimalism / e-ink-paper
 ├─ 不是 → 有描边 + 实心硬阴影？ → 粗野-反设计系（neubrutalism / web-brutalism…）
 │         高光+阴影模拟真实材质？ → 拟物-材质系（skeuomorphism / neumorphism / claymorphism…）
 │         半透明磨砂+彩色底？ → 透明-光泽系（glassmorphism / liquid-glass / frutiger-aero…）
 │         荧光字+扫描线/网格地平线？ → 复古未来-硬件系 或 数字怀旧-霓虹系
 │         （暗底绿字=终端/卡带未来；粉青日落=合成器/蒸汽波；铬字=Y2K）
 │         全息线框+数据标注？ → 科幻功能界面系（hud-fui / diegetic-ui…）
 │         波浪碎点荧光色乱撞？ → 后现代-波普系（memphis / psychedelic…）
 │         朱红鎏金/水墨/繁体霓虹招牌？ → 本土风格系（guochao / ink-wash / retro-hongkong…）
 └── 卡片本身色块拼格、圆角容器？ → 模块-网格系（bento-grid / saas-dashboard…）
再按年代与明暗指纹收窄：era 见总表；mode=dark 优先暗色卡。
```

## ④ 卡片总表（179 行 = 卡片数 = 站点风格数）

| slug | 名称 | 家族 | 一句话 | 指纹摘要 | 验证 |
|---|---|---|---|---|---|
| ant-design | 阿里 Ant Design（Ant Design） | 软件大厂设计风格 | Ant Design：中性灰加一抹蓝——国内中后 | 圆角 6-8px·阴影 分层浅投影·色数 中性灰阶拂晓蓝 | ref |
| flat-illustration-ui | 扁平插画界面（Flat Illustration UI） | 后现代-波普系 | 插画替 UI 说话——圆头小人和色块场景，把功能 | 圆头小人比例自然·人物无五官或极简五官·blob 有机曲线场景底 | 待核验 |
| element-plus | 饿了么 Element Plus（Element Plus） | 软件大厂设计风格 | 把 Vue 生态的中后台做成了流水线——你只管拼 | 圆角基准 4px·极浅阴影浅灰分隔线·主蓝派生浅蓝选中底 | ref |
| ecomm-promo | 电商大促 会场（E-commerce Campaign） | 本土风格系 | 把一座促销卖场压进一屏——红金渐变打底、爆炸贴标 | 红橙高饱和渐变底·红金渐变标志配色·品牌色恒定氛围色年变 | 待核验 |
| vant | 有赞 Vant（Vant） | 软件大厂设计风格 | 国内移动 H5 的事实标准——商城、营销、轻应用 | 圆角 4px 基准·阴影 轻·色数 单主蓝+灰阶 | ref |
| apple-hig | 苹果 HIG（Apple Human Interface Guidelines） | 软件大厂设计风格 | 苹果 HIG：界面退后，内容当主角——克制是最好 | 原则 内容为主界面退后·圆角 10-16px·阴影 极轻少用 | ref |
| flat-2x | 扁平 2.0（Flat 2.0 / Flat Design 2.0） | 瑞士-极简系 | 扁平 2.0（Flat 2.0）：还是扁平，但允 | 圆角 2-6px·长阴影 45° 同色锐边·投影 极淡影或 1px 边 | csv |
| minimalism | 极简主义（Minimalism） | 瑞士-极简系 | 极简主义（Minimalism）：能删的都删掉， | 留白 极大作结构·密度 极低·色数 中性底+至多2强调 | csv |
| shadcn | shadcn/ui（shadcn/ui） | 软件大厂设计风格 | shadcn/ui：设计系统变成你自己的代码—— | 圆角 卡 14px 控件 8px·阴影 无边框为主·色数 黑灰即强调 | ref |
| weui | 微信 WeUI 小程序规范（WeUI） | 软件大厂设计风格 | 界面尽量消失，让服务看起来就是微信的一部分——被 | 单列竖流骨架·纸面灰底铺白色分组·0.5px 内缩细线分层 | ref |
| glassmorphism | 玻璃拟态（Glassmorphism） | 透明-光泽系 | 玻璃拟态（Glassmorphism）：把界面做 | 圆角 12-24px·阴影 极淡柔影·背景 高饱和渐变光斑 | csv |
| xiaohongshu | 小红书 种草卡片流（Xiaohongshu Seeding Feed） | 本土风格系 | UI 是透明画框，别人的生活才是主角——错落即真 | 双列瀑布行永不齐平·列距 7-10px 高密度·封面即内容占卡四分之三 | 待核验 |
| alipay-superapp | 支付宝 超级 App 范式（Alipay Super-App Shell） | 软件大厂设计风格 | 一个蓝白信任壳，把八千个服务按'宫格+卡片+容器 | 范式 宫格可编辑 卡片可插拔·结构 首页五段式·圆角 10px 容器全圆角 | 待核验 |
| material-design | Google Material Design（Material Design） | 软件大厂设计风格 | Material Design：界面是一叠会发光 | 圆角 形状档4-28px+全圆·阴影 层级影 z1-z24·色彩 语义角色+动态取色 | ref |
| ai-native | AI 原生界面（AI-Native UI） | AI 与空间系 | AI 原生界面（AI-Native UI）：打字 | 圆角 16px 气泡·阴影 极淡或明度分层·渐变 仅微弱光晕 | csv |
| corporate-memphis | 企业孟菲斯（Corporate Memphis / Alegria） | 后现代-波普系 | 企业孟菲斯（Corporate Memphis） | 小头长肢无关节·舞蹈化大步挥手姿态·肤色多彩去写实 | 待核验 |
| douyin | 抖音 沉浸短视频（Douyin Immersive Feed） | 本土风格系 | 一块吃掉整个视野的黑洞屏幕，边沿只挂一列白图标。 | 沉浸竖屏一屏一视频·全屏直角无容器·界面退位三带骨架 | 待核验 |
| swiss-style | 瑞士风格（Swiss Style / International Typographic Style） | 瑞士-极简系 | 瑞士风格（Swiss Style）：用看不见的网 | 网格 12栏咬合·字体 单族新怪诞·字号 超大对极小 | csv |
| aurora | 极光渐变（Aurora UI） | 透明-光泽系 | 极光渐变（Aurora UI）：三团模糊的光在暗 | 底色 夜空蓝黑近黑·渐变 大模糊光雾互相渗透·色数 3-4 光团 | csv |
| dark-oled | 暗色 OLED（Dark Mode (OLED)） | 数字怀旧-霓虹系 | 暗色 OLED（Dark Mode OLED）： | 纯黑 OLED 底·明度阶分层不画描边·文字柔白 AAA 级对比 | csv |
| harmonyos-design | 华为 HarmonyOS Design（HarmonyOS Design） | 软件大厂设计风格 | 界面不再是实色图层，是可透光的数字介质——光在层 | 圆角 4/8/16/20/32vp 阶梯·层级越高圆角越大·沉浸光感透光材质 | ref |
| linear-style | Linear 风（Linear Style） | 软件大厂设计风格 | Linear 风：深邃黑加发丝描边——开发者工具 | 圆角 4-8px·阴影 光晕环境光非投影·色数 近黑+紫唯一强调 | ref |
| arco | 字节 Arco Design（Arco Design） | 软件大厂设计风格 | Arco Design：字节系的中后台口音——轻 | 圆角 0/2/4/8px·阴影 三档浅投影·色数 灰阶+字节蓝 | ref |
| flat-design | 扁平设计（Flat Design） | 瑞士-极简系 | 扁平设计（Flat Design）：把所有高光阴 | 圆角 0-4px·阴影 无·渐变 禁 | csv |
| weibo-hot | 微博 热搜广场（Weibo Hot-Search Plaza） | 本土风格系 | 一只红眼睛压住金黄底，一切视觉优先级让位给'此刻 | 灰底白卡圆角 4-8px·热度阶梯 爆红沸橙红热橙新黄·热度标签彩底白字缀词条右侧 | 待核验 |
| bento-grid | Bento 网格（Bento Grid） | 模块-网格系 | Bento 网格（Bento Grid）：把界面 | 大小格跨行跨列拼合·一格一事·间距 12-16px 等距 | csv |
| carbon | IBM Carbon（IBM Carbon） | 软件大厂设计风格 | IBM Carbon：2×2 网格是圣经——百年 | 网格 2×2 纪律·最小单位 8px·字体 IBM Plex 全家桶 | ref |
| fluent | Fluent 设计（Microsoft Fluent） | 软件大厂设计风格 | Fluent：光、深度、动、材质、缩放五要素—— | 圆角 0/4/8px 三档·材质 Mica/Acrylic 分工·reveal 指针高光描边 | ref |
| hyperos | 小米 HyperOS 设计（Xiaomi HyperOS Design） | 软件大厂设计风格 | 柔光玻璃是会呼吸的材质——点按有光，拖拽有光，光 | 全圆角家族胶囊化·动态圆角参与动效·阴影 漫射弱投影 | ref |
| liquid-glass | 液态玻璃（Liquid Glass） | 透明-光泽系 | 液态玻璃（Liquid Glass）：会流动的玻 | 圆角 流体形变·光影 折射聚焦非散射·色数 无色玻璃+底层 | 待核验 |
| notion-style | Notion 文档风（Notion-style） | 模块-网格系 | Notion 文档风（Notion-style） | 圆角 3-6px·内联块无影·浮层双层柔影 | 待核验 |
| stripe | Stripe 风（Stripe Style） | 软件大厂设计风格 | Stripe 风：顶部一条渐变极光带——支付公司 | 渐变 顶带签名·网格 白细线铺底·色数 深蓝+渐变带 | ref |
| coloros | OPPO ColorOS 设计（ColorOS Design） | 软件大厂设计风格 | 蓝是交互、绿是品牌——水做的轻系统，光有指引、控 | 白卡圆角 24-28px 级·单手优先层级·浮岛式导航 | ref |
| neubrutalism | 新粗野主义（Neubrutalism） | 粗野-反设计系 | 新粗野主义（Neubrutalism）：把街头海 | 圆角 0-2px·粗黑描边 2-3px·实心错位影 3/5/8px | csv |
| originos | vivo OriginOS 设计（OriginOS Design） | 软件大厂设计风格 | 系统替你做得少而准，界面形态的定义权交给用户。 | 华容网格 画布自由拼装·杂志式构图·原子组件 浅层直显核心功能·变形器 图标/视窗形态一键切换 | ref |
| polaris | Shopify Polaris（Shopify Polaris） | 软件大厂设计风格 | Polaris：墨绿加暖白——给不会设计的商家兜 | 布局 灰底浮白卡·圆角 8px·阴影 轻 | ref |
| tdesign | 腾讯 TDesign（TDesign） | 软件大厂设计风格 | TDesign：腾讯系的中后台音色——克制的 T | 色数 中性灰阶+T蓝·表面 浅灰底白卡片·圆角 3/6/9px 三档 | ref |
| uni-ui | 原生 uni app（Native Uni App） | 软件大厂设计风格 | 主蓝宫格、中型标准件、一套代码三端同脸——看到  | 主蓝 2979ff 三阶派生·场景四色各带三阶·文字灰阶四级 | 待核验 |
| vercel-geist | Vercel Geist（Vercel Geist） | 软件大厂设计风格 | Vercel Geist：黑白灰加一个三角形—— | 圆角 6px·阴影 仅浮层轻档·色数 黑白灰十档 | ref |
| xianyu | 闲鱼 二手市集（Xianyu） | 本土风格系 | 白卡摊位、黄色叫卖——每张商品卡都挂着'一个真实 | 色数 黄叫卖白摊位黑信息·黄底必配黑粗字·红仅用于价格与促销 | 待核验 |
| atlassian-design | Atlassian 设计（Atlassian Design System） | 软件大厂设计风格 | Atlassian：Jira 蓝加密集表格——复 | 圆角 2-4px·阴影 两层轻投影·色数 灰阶+单蓝 | ref |
| bilibili | 哔哩哔哩 弹幕社区（bilibili） | 本土风格系 | 界面负责整齐，弹幕负责同场氛围——动效预算花在弹 | 16:9 封面图海·r6 圆角白卡·卡片 248×140 | 待核验 |
| dewu | 得物 潮流交易社区（Dewu App） | 本土风格系 | 视觉即信任状——极光蓝、篆书基因自研字体、鉴别证 | 极光蓝唯一主色·开屏大促用近黑底·极光渐变只做暗场氛围 | 待核验 |
| magicos | 荣耀 MagicOS 设计（MagicOS Design） | 软件大厂设计风格 | 蓝色主调+无极可变的文字+意图驱动的魔法物件—— | 色彩 蓝主调·中高明度偏青·色彩 功能认知色仅点缀·色彩 深色开关黑白化 | ref |
| netease-music | 网易云音乐 情感社区（NetEase Cloud Music） | 本土风格系 | 对'播放器=列表+按钮'传统语法的整体反命题—— | 红白黑三色制·红色只给可按心动计数·渐变红胶囊主按钮 | 待核验 |
| swiss-modernism-2 | 瑞士现代主义 2.0（Swiss Modernism 2.0） | 瑞士-极简系 | 瑞士现代主义 2.0（Swiss Moderni | 网格 12栏8pt间距·标题 超大配等宽小注·字体 单族无衬线 | csv |
| tapd | TAPD 管理系统清新风（TAPD） | 模块-网格系 | 前厅清新后厂规矩——深侧栏工作台前摆四张浅蓝渐变 | 深色侧栏浅色工作台·门户渐变推荐卡横排×4·浅蓝→蓝紫渐变卡底 | 待核验 |
| weread | 微信读书（WeRead） | 本土风格系 | 得到的界面在说话，微信读书的界面在退后——阅读页 | 阅读页零 chrome 零投影·纸感靠底色不靠纹理·纸面三底色加夜间态 | 待核验 |
| yuque | 语雀 知识库文档（Yuque） | 本土风格系 | 绿只是按钮不是链接，文档先是书才是页——看到把文 | 知识树三栏工作台·目录编排像书章节·文档单栏限宽居中 | 待核验 |
| plus-ui | RuoYi plus ui（Plus UI） | 模块-网格系 | 面板圆角大得一眼认出、阴影轻得几乎不存在、sla | 圆角基准 14px·三层轻阴影冷灰调·slate 深侧栏悬浮卡 | 待核验 |
| candy-neubrutalism | 糖果新粗野主义（Candy Neubrutalism） | 粗野-反设计系 | 糖果新粗野主义（Candy Neubrutali | 圆角 5-15px 胶囊按钮·粗黑描边 2px 全屏一档·实心错位影 4px 0 模糊 | csv |
| douban | 豆瓣 书影音社区（Douban） | 本土风格系 | 绿管可点、橙管数据——看到橙色不想到点击，看到绿 | 评分星组件四件套·白底绿链橙分三角色·绿管可点橙管数据 | 待核验 |
| figma-style | Figma 风（Figma Style） | 软件大厂设计风格 | Figma 风：暗画布上亮色选中框——设计工具终 | 画布 暗灰打底·布局 三栏工作台·选中框 2px 四角锚点 | ref |
| flyme | 魅族 Flyme 设计（Flyme Design） | 软件大厂设计风格 | 清新是别家的现在时，是 Flyme 的进行时—— | 轻量大圆角·几乎无投影·通透轻盈 | 待核验 |
| guochao | 国潮（Guochao / China-Chic） | 本土风格系 | 国潮（Guochao）：祥云配 oversize | 色数 红金为主·符号 祥云回纹朱雀山水·转译 几何化扁平化夸张化 | 待核验 |
| isometric | 等距 2.5D（Isometric） | 后现代-波普系 | 等距 2.5D（Isometric）：把世界斜过 | 角度 30°锁死 无灭点·棱台平台 网格堆叠·三面受光 顶亮侧暗 | 待核验 |
| keep | Keep 运动健身（Keep） | 本土风格系 | 近黑深灰底上，荧光绿像黑夜中的信号灯——专业而不 | 圆角统一哑光平面·卡片轻投影或无投影·深紫灰品牌图标开屏 | 待核验 |
| skeuomorphism | 经典拟物（Skeuomorphism） | 拟物-材质系 | 经典拟物（Skeuomorphism）：日历有皮 | 圆角 8-16px·阴影 多层实体接触影·色数 材质本色+高光白 | csv |
| spatial-ui | 空间计算界面（Spatial UI / VisionOS） | AI 与空间系 | 空间计算界面（Spatial UI）：玻璃板悬浮 | 圆角 20px+·阴影 真实空间投影·面板 磨砂白 15-30% | csv |
| claymorphism | 黏土拟态（Claymorphism） | 拟物-材质系 | 黏土拟态（Claymorphism）：界面是捏出 | 圆角 胖圆角16-32px·阴影 双内影＋外柔投影·形体 鼓胀充气感 | csv |
| editorial | 编辑排版风（Editorial） | 瑞士-极简系 | 编辑排版风（Editorial）：像一本认真排过 | 衬线大标题多栏正文·首字下沉·引文拉栏衬线斜体 | 待核验 |
| generative-art | 生成艺术（Generative Art） | AI 与空间系 | 生成艺术（Generative Art）：艺术家 | 母题 流场分形噪声·色数 2-4算法插值·辉光 粒子光晕 | 待核验 |
| japanese-minimal | 日式极简（Japanese Minimalism / Wabi-Sabi） | 瑞士-极简系 | 日式极简（Japanese Minimalism | 圆角 0-4px·阴影 无·色数 2-3 暖灰 | 待核验 |
| low-poly | 低多边形（Low Poly） | AI 与空间系 | 低多边形（Low Poly）：用一百个三角形画一 | 母题 三角棱面·无曲线·渐变 禁（flat shading）·阴影 面差即影 | 待核验 |
| toy-3d | 玩具 3D（Toy 3D / Glossy Plastic） | 拟物-材质系 | 玩具 3D（Toy 3D）：亮面塑料质感的圆滚滚 | 质感 高光泽塑料·高光 白点锐亮集中·形体 圆滚滚软倒角 | 待核验 |
| vip-com | 唯品会 品牌特卖（VIP.com Flash-Sale） | 本土风格系 | 热闹而体面：老祖宗的折扣逻辑——品牌档期一场接一 | 白底黑灰正文·玫红品红唯一强调色·品红相偏紫区别大红 | 待核验 |
| big-typography | 大字排版（Big Typography / Oversized Type） | 瑞士-极简系 | 大字排版（Big Typography）：字大到 | 字号 12vw 级·行高 0.95-1.05·字重 ≥700 | 待核验 |
| duozhuayu | 多抓鱼 循环商店（Duozhuayu） | 本土风格系 | 闲鱼把'闲'做成人与人的热闹，多抓鱼把'旧'做成 | 灰调森林绿身份色·珊瑚橙仅成交动作·白米白大面积底 | 待核验 |
| e-ink-paper | E-Ink 纸感（E-Ink / Paper） | 瑞士-极简系 | E-Ink 纸感（E-Ink / Paper）： | 圆角 0-2px·禁渐变发光投影·色数 2+荧光划线 | csv |
| inflated-3d | 充气质感（Inflated / Puffy 3D） | 拟物-材质系 | 充气质感（Inflated / Puffy 3D | 形体 充气鼓胀体积·圆角 全圆无锐角·阴影 软近接触影 | 待核验 |
| kawaii-pastel | 可爱粉彩（Kawaii / Pastel） | 后现代-波普系 | 可爱粉彩（Kawaii / Pastel）：圆脸 | 圆角 全圆 无锐角·五官 圆脸点眼微笑弧·腮红 比底色深半档 | 待核验 |
| metro | 微软 Metro（Metro / MDL2） | 软件大厂设计风格 | Metro：色块即界面——比扁平化潮流早了三年， | 圆角 0·阴影 无·渐变 禁 | ref |
| monochrome | 黑白单色（Monochrome） | 瑞士-极简系 | 黑白单色（Monochrome）：把调色盘扔掉— | 色数 黑白灰、彩色禁·灰阶 ≤5 档·渐变 禁 | csv |
| neo-chinese | 新中式（Neo-Chinese Style） | 本土风格系 | 新中式（Neo-Chinese Style）：一 | 色数 2+1 朱砂点睛·渐变 仅同色墨晕·留白 ≥70% 密度极低 | 待核验 |
| neumorphism | 新拟物（Neumorphism / Soft UI） | 拟物-材质系 | 新拟物（Neumorphism）：界面是一块软橡 | 同色表面挤出凹凸·双向柔影 左亮右暗·凸起按钮凹陷输入框 | csv |
| organic-biophilic | 有机自然（Organic Biophilic） | 自然疗愈系 | 有机自然（Organic Biophilic）： | 形状 blob 有机曲线·骨架 全曲线·无直线裸露·色数 大地四色·中低饱和 | csv |
| pixel-art-ui | 像素风（Pixel Art UI） | 数字怀旧-霓虹系 | 像素风（Pixel Art UI）：把界面画在方 | 圆角 0（锯齿）·描边 1px 硬边·阴影 偏移 1-2px 实色块 | csv |
| quiet-luxury | 静奢风（Quiet Luxury） | 瑞士-极简系 | 静奢风（Quiet Luxury）：把 logo | 圆角 0-4px·阴影 无·色数 大地中性 3-4 | 待核验 |
| scandinavian | 北欧风（Scandinavian） | 瑞士-极简系 | 北欧风（Scandinavian）：极简里加了一 | 圆角 8-16px·阴影 极柔漫射·色数 白底+木色+单点缀 | 待核验 |
| sketch-wireframe | 手绘线框（Sketch / Wireframe） | 后现代-波普系 | 手绘线框（Sketch / Wireframe） | 线条 故意抖动·线条 重复描不重合·占位 波浪线与叉框 | 待核验 |
| wireframe-lineart | 线框透视（Wireframe / Line Art） | AI 与空间系 | 线框透视（Wireframe）：只留骨架的 3D | 线条 棱边全画含背面线·填面 无·线即形体·色数 深底 1-2 线色 | 待核验 |
| xiaoe | 小鹅通 全卡片容器工作台（Xiaoe-tech） | 模块-网格系 | 一切内容模块装圆角卡、连表格都不裸排，开门还有一 | 全卡片容器表格也装卡·开门渐变横幅只进门户·顶部一级横导航+按需左侧二级菜单 | 待核验 |
| 3d-hyperrealism | 3D 超写实（3D & Hyperrealism） | 拟物-材质系 | 3D 超写实（3D & Hyperrealism | 材质 PBR 玻璃金属磨砂·光影 光线追踪 HDR 环境光·倒影 地面反射随距离衰减 | csv |
| bauhaus | 包豪斯风（Bauhaus） | 瑞士-极简系 | 包豪斯（Bauhaus）：圆、方、三角配红黄蓝— | 形状 圆方三角·色数 三原色配黑白·渐变 禁 | 待核验 |
| cyberpunk-ui | 赛博朋克界面（Cyberpunk UI） | 数字怀旧-霓虹系 | 赛博朋克界面（Cyberpunk UI）：霓虹雨 | 圆角 0-2px·阴影 霓虹辉光·故障 红青分离错位 | csv |
| frutiger-aero | Frutiger Aero（Frutiger Aero） | 透明-光泽系 | Frutiger Aero：蓝天、水珠、亮晶晶的 | 圆角 全圆/胶囊·光泽 顶部高光弧·色数 蓝绿白 | 待核验 |
| hud-fui | HUD / 科幻 FUI（HUD / Sci-Fi FUI） | 科幻功能界面系 | HUD / 科幻 FUI：全息投影出来的操作界面 | 底色 深空黑必需·圆角 直线切角线框·阴影 无投影靠辉光 | csv |
| ink-wash | 水墨风（Ink Wash） | 本土风格系 | 水墨风（Ink Wash）：墨分五色——焦浓重淡 | 色数 墨五阶+朱印·渐变 墨晕浓淡过渡·墨迹 晕染飞白勾勒 | 待核验 |
| japanese-magazine | 日系杂志风（Japanese Magazine） | 瑞士-极简系 | 日系杂志风（Japanese Magazine） | 圆角 0·阴影 无·色数 黑白+1 红 | 待核验 |
| lo-fi | Lo-fi 慢生活（Lo-fi / Chill） | 自然疗愈系 | Lo-fi 慢生活（Lo-fi / Chill） | 圆角 柔和·阴影 光晕呼吸·色数 暮蓝夜+暖橘 | 待核验 |
| retro-70s | 复古 70s（Retro 70s / Groovy） | 后现代-波普系 | 复古 70s（Retro 70s / Groov | 圆角 拱形·阴影 柔·色数 4-5 大地色 | 待核验 |
| terminal-aesthetic | 终端风（Terminal Aesthetics） | 复古未来-硬件系 | 终端风（Terminal Aesthetics） | 色数 单色磷光·渐变 禁·字体 等宽全站唯一 | 待核验 |
| win95-retro | Win95 复古（Windows 95 Retro） | 数字怀旧-霓虹系 | Win95 复古（Windows 95 Retr | 面板 银灰一色铺满·立体 双边框浮雕凸起凹陷·圆角 全直角 | 待核验 |
| y2k | Y2K 千禧风（Y2K Aesthetic） | 数字怀旧-霓虹系 | Y2K 千禧风（Y2K Aesthetic）：1 | 圆角 全圆胶囊气泡·阴影 柔光晕+光斑·色数 高饱和糖果色 | csv |
| aero-glass | Windows Aero 玻璃（Windows Aero Glass） | 透明-光泽系 | Windows Aero：半透明玻璃窗框带发光描 | 圆角 8-10px 窗体·玻璃 背后模糊 半透白填充·描边 2px 冰蓝发光 | 待核验 |
| aqua | Mac 水滴（Mac OS X Aqua） | 透明-光泽系 | Mac Aqua：条纹天幕下的果冻按钮——200 | 条纹 蓝白细条纹·质感 果冻白弧高光·圆角 胶囊大圆角 | 待核验 |
| art-deco | 装饰艺术（Art Deco） | 后现代-波普系 | 装饰艺术（Art Deco）：金线扇形从地平线升 | 圆角 0·阴影 少而硬·色数 黑金+象牙白 | 待核验 |
| ascii-art | ASCII 艺术（ASCII Art） | 数字怀旧-霓虹系 | ASCII 艺术（ASCII Art）：用 @# | 圆角 0·阴影 无·渐变 禁 | 待核验 |
| blueprint | 工程蓝图（Blueprint） | 复古未来-硬件系 | 工程蓝图（Blueprint）：白线画在普鲁士蓝 | 色数 蓝白双色，线亮于底·标注 尺寸引线必需·图框 双线外框 | 待核验 |
| cassette-futurism | 卡带未来主义（Cassette Futurism） | 复古未来-硬件系 | 卡带未来主义（Cassette Futurism | 色数 单色 CRT 屏+米色壳·字体 等宽全大写·动效 逐行打印 | 待核验 |
| comic-halftone | 美式漫画（Comic / Halftone） | 后现代-波普系 | 美式漫画（Comic / Halftone）：粗 | 圆角 格框直角·格间白边沟槽·描边 粗黑墨线 | 待核验 |
| concrete-minimal | 混凝土极简（Concrete Minimalism） | 粗野-反设计系 | 混凝土极简（Concrete Minimalis | 圆角 0·凹缝约 8px 不规则板面·骨料颗粒混凝土肌理 | 待核验 |
| dark-fantasy | 暗黑奇幻（Dark Fantasy） | 科幻功能界面系 | 暗黑奇幻（Dark Fantasy）：哥特尖拱下 | 哥特尖拱石框容器·墓穴黑底重暗角·黑+石金+余烬金三色 | 待核验 |
| esports-hud | 电竞 HUD（Esports / Gaming HUD） | 科幻功能界面系 | 电竞 HUD（Esports HUD）：斜切面板 | 面板斜切约 -12°·黑蓝深底·对抗双色 白只给爆发 | 待核验 |
| exaggerated-minimalism | 夸张极简（Exaggerated Minimalism） | 瑞士-极简系 | 夸张极简（Exaggerated Minimal | 一屏一句话·巨字 10vw 级可出血·字重 900/400 两极 | csv |
| handcrafted | 手作质感（Handcrafted / Artisanal） | 后现代-波普系 | 手作质感（Handcrafted / Artis | 材质 牛皮纸麻布纤维·容器 纸片标签吊牌毛边·阴影 压痕纸片浅影 | 待核验 |
| holographic | 全息珠光（Holographic / Iridescent） | 透明-光泽系 | 全息珠光（Holographic）：镭射糖纸的数 | 圆角 不限·底色 亮底为主·色数 5+ 虹彩色 | 待核验 |
| japandi | 日式北欧 Japandi（Japandi） | 瑞士-极简系 | Japandi：日式的静，加上北欧的暖——两拨爱 | 圆角 12-20px·阴影 极柔 无硬边·色数 4 大地色 低饱和 | 待核验 |
| mac-platinum | Mac 白金时代（Mac Platinum） | 复古未来-硬件系 | Mac 白金时代（Mac Platinum）：浅 | 圆角 0-6px·浮雕 1px 高光+暗边·控件 凸起·按下凹陷 | 待核验 |
| maximalism | 极繁主义（Maximalism） | 粗野-反设计系 | 极繁主义（Maximalism）：多才是多——花 | 密度 满版·层次 三层起·底纹插画文字·母题 纹样循环有逻辑 | 待核验 |
| mid-century | 中古现代（Mid-Century Modern） | 瑞士-极简系 | 中古现代（Mid-Century Modern） | 形状 有机曲线硬几何并置·母题 卵石弧形太阳纹·色数 4 低饱和暖调 | 待核验 |
| newspaper | 报纸风（Newspaper / Print-inspired） | 瑞士-极简系 | 报纸风（Newspaper）：像打开一份严肃日报 | 圆角 0·阴影 无·色数 2-3 | 待核验 |
| origami | 折纸风（Origami） | 后现代-波普系 | 折纸风（Origami）：一纸不剪，千折成鹤—— | 母题 多边形棱面拼形·折线 山折谷折虚线·必需语言·明度 面块明度差即光影·2-4 面 | 待核验 |
| palace-style | 宫廷风（Palace / Imperial） | 本土风格系 | 宫廷风（Palace / Imperial）：宫 | 色数 红金二元·红沉不发粉·渐变 漆面微光·鎏金明暗起伏·对称 强制中轴·对称即威仪 | 待核验 |
| papercut | 剪纸风（Papercut / Layered Paper） | 后现代-波普系 | 剪纸风（Papercut）：一层层彩纸叠出山谷和 | 层次 3-5 层·镂空 负形透底连片·轮廓 圆润有机纸形 | 待核验 |
| retro-hongkong | 复古港风（Retro Hong Kong） | 本土风格系 | 复古港风（Retro Hong Kong）：密密 | 底色 夜街黑绿·圆角 方角·边框 细灯管描边 | 待核验 |
| risograph | Riso 印刷风（Risograph） | 后现代-波普系 | Riso 印刷风（Risograph）：双色套印 | 色数 2-3 专色·叠色 半透明出第三色·套印 错位签名 | 待核验 |
| rpg-fantasy-ui | 奇幻 RPG 界面（Fantasy RPG UI） | 科幻功能界面系 | 奇幻 RPG 界面（Fantasy RPG UI | 圆角 雕花角饰·阴影 暖调厚影·色数 暗底+金+语义色 | 待核验 |
| storybook | 童话绘本（Storybook） | 自然疗愈系 | 童话绘本（Storybook）：手绘小屋加一句  | 线稿 铅笔感抖动断续·上色 水彩湿画留水痕·阴影 铅笔排线 | 待核验 |
| street-graffiti | 街头涂鸦（Street Graffiti） | 后现代-波普系 | 街头涂鸦（Street Graffiti）：喷漆 | 字体 手写连笔带箭头·漆层 填色描边高光·滴流 漆从笔画淌下 | 待核验 |
| synthwave | 合成器浪潮（Synthwave / Outrun） | 数字怀旧-霓虹系 | 合成器浪潮（Synthwave）：霓虹地平线上开 | 色数 紫粉青橙高饱和·渐变 条纹落日必需·网格 透视地平线必需 | csv |
| vaporwave | 蒸汽波（Vaporwave） | 数字怀旧-霓虹系 | 蒸汽波（Vaporwave）：像午夜里记不清的旧 | 色数 霓虹三色暗底·渐变 粉紫青日落·辉光 文字线条 | csv |
| web2-retro | Web 2.0 复古（Web 2.0 Retro） | 数字怀旧-霓虹系 | Web 2.0 复古（Web 2.0 Retro | 圆角 8-24px·阴影 果冻高光·渐变 单色相上亮下暗 | 待核验 |
| wuxia | 武侠风（Wuxia） | 本土风格系 | 武侠风（Wuxia）：泼墨一笔就是一场打斗——竹 | 主笔 剑痕对角贯穿·密度 留白为主宁空勿满·色数 墨纸为体朱砂点睛 | 待核验 |
| acid-graphics | 酸性设计（Acid Graphics） | 数字怀旧-霓虹系 | 酸性设计（Acid Graphics）：液态铬字 | 色数 深底 2-3 荧光对撞·材质 液态铬 虹彩流光·字体 标题扭曲 液态铬化 | 待核验 |
| art-nouveau | 新艺术运动（Art Nouveau） | 后现代-波普系 | 新艺术运动（Art Nouveau）：整栋建筑长 | 圆角 有机曲线·阴影 柔和晕染·色数 3 低饱和自然色 | 待核验 |
| bbs | 电子公告板（BBS） | 数字怀旧-霓虹系 | 电子公告板（BBS）：拨号声之后是字符的世界—— | 网格 80×25 字符·图形 制表符框线字符画·字体 等宽点阵 | 待核验 |
| chalkboard | 黑板粉笔（Chalkboard） | 后现代-波普系 | 黑板粉笔（Chalkboard）：粉笔手写今日特 | 手写 粉笔手写体必需·色数 深板底+粉笔白+一支彩·图形 点点线对齐价格 | 待核验 |
| chrome-metal | 铬金属字（Chrome / Metallic Type） | 透明-光泽系 | 铬金属字（Chrome Type）：把文字抛成铬 | 渐变 五段金属硬界线·高光带 窄而硬·色数 冷灰蓝灰阶 | 待核验 |
| cinematic-noir | 黑色电影（Film Noir / Cinematic） | 后现代-波普系 | 黑色电影（Film Noir）：百叶窗把光切成刀 | 色数 黑白灰＋一点红符号·光影 百叶窗光条·阴影 单源硬光硬切 | 待核验 |
| city-pop | 城市流行（City Pop） | 数字怀旧-霓虹系 | 城市流行（City Pop）：80 年代东京的落 | 色数 暖主导橙粉紫·渐变 落日天幕三段·落日 必大必低奶油黄 | 待核验 |
| classic-mac-1bit | 初代 Mac 黑白（Classic Macintosh 1-bit） | 复古未来-硬件系 | 初代 Mac 黑白（Classic Macint | 色数 严格两色 1-bit·灰度 棋盘抖动模拟·字体 点阵位图字 | 待核验 |
| collage | 拼贴（Collage） | 后现代-波普系 | 拼贴（Collage）：从五个世界撕来的纸片讲一 | 层次 3 层起碎片压叠·碎片歪斜错位不对齐·边缘 撕痕白边必需 | 待核验 |
| cottagecore | 田园风（Cottagecore） | 自然疗愈系 | 田园风（Cottagecore）：小屋、野花和刚 | 母题 小屋野花烘焙·色数 粉彩 4-5·插画 手绘水彩场景 | 待核验 |
| cyber-guofeng | 赛博国风（Cyber Guofeng） | 本土风格系 | 赛博国风（Cyber Guofeng）：窗棂格变 | 符号 东方纹样线框化·色数 玄底+青+金·字体 宋体大字+等宽 | 待核验 |
| dark-academia | 暗黑学院（Dark Academia） | 后现代-波普系 | 暗黑学院（Dark Academia）：书架深处 | 色数 棕阶+金·字体 古典衬线小型大写·阴影 烛光明暗法 | 待核验 |
| dunhuang | 敦煌风（Dunhuang） | 本土风格系 | 敦煌风（Dunhuang）：土红石青在风沙里褪了 | 飘带 签名元素·底纹 砂土必需·色数 矿彩 4-5 | 待核验 |
| gen-z-chaos | Gen Z 混乱美学（Gen Z Chaos / Internet Core） | 粗野-反设计系 | Gen Z 混乱美学（Gen Z Chaos）： | 阴影 硬边贴纸·描边 粗黑全屏统一·色数 4-6 高饱和 | csv |
| glitch-art | 故障艺术（Glitch Art） | 数字怀旧-霓虹系 | 故障艺术（Glitch Art）：把系统崩溃的瞬 | 手法 通道分离/像素排序/撕裂·重影 偏移2-6px原层在上·色数 主色+青品红分离对 | 待核验 |
| letterpress | 活版印刷（Letterpress） | 后现代-波普系 | 活版印刷（Letterpress）：铅字深深压进 | 圆角 0 直角卡纸·阴影 反向压痕·色数 1-2 专色 | 待核验 |
| memphis-design | 孟菲斯（Memphis Design） | 后现代-波普系 | 孟菲斯（Memphis Design）：粉色的桌 | 形状 波浪线碎点三角·对齐 反网格散点拼贴·色数 高饱和原色粉彩相撞 | csv |
| nasa-punk | NASA 朋克（NASA Punk） | 复古未来-硬件系 | NASA 朋克（NASA Punk）：白色机身、 | 圆角 2-4px 直角为主·阴影 无 机身哑光·色数 白主导 红蓝仅涂装 | 待核验 |
| neon-sign | 霓虹灯牌（Neon Signage） | 数字怀旧-霓虹系 | 霓虹灯牌（Neon Signage）：玻璃管弯出 | 色数 2-3 灯色 每管一色·明暗 底暗管亮 局部光源·渐变 仅光晕 亮芯近晕远晕 | 待核验 |
| pop-art | 波普艺术（Pop Art） | 后现代-波普系 | 波普艺术（Pop Art）：漫画气泡和印刷网点— | 描边 粗黑必需·网点 Ben-Day 印刷痕·渐变 禁 全平涂 | 待核验 |
| retro-state | 国营复古（Retro State-Owned） | 本土风格系 | 国营复古（Retro State-Owned）： | 圆角 0·阴影 无（平涂）·色数 3-4 宣传色 | 待核验 |
| solarpunk | 太阳能朋克（Solarpunk） | 复古未来-硬件系 | 太阳能朋克（Solarpunk）：藤蔓爬满太阳能 | 圆角 有机曲线·阴影 柔影弥散·色数 明亮绿黄蓝 | 待核验 |
| steampunk | 蒸汽朋克（Steampunk） | 复古未来-硬件系 | 蒸汽朋克（Steampunk）：黄铜齿轮加蒸汽阀 | 圆角 圆形仪表饱满弧角·阴影 暖调深影·色数 铜金暖系低饱和 | 待核验 |
| ukiyo-e | 浮世绘（Ukiyo-e） | 后现代-波普系 | 浮世绘（Ukiyo-e）：一块木板一层色——巨浪 | 圆角 0 直角·阴影 无 色阶分层·色数 3-5 三色为骨 | 待核验 |
| voxel | 体素风（Voxel） | 数字怀旧-霓虹系 | 体素风（Voxel）：小方块堆出大世界——《我的 | 圆角 0（方块）·阴影 三面明暗（顶亮/侧中/底暗）·色数 有限材质色板 | 待核验 |
| watercolor | 水彩晕染（Watercolor） | 后现代-波普系 | 水彩晕染（Watercolor）：颜色在湿纸上自 | 边缘 晕开互相渗透·阴影 无（晕即影）·色数 2-4 透明色 | 待核验 |
| web-brutalism | 网页粗野主义（Web Brutalism） | 粗野-反设计系 | 网页粗野主义（Web Brutalism）：页面 | 圆角 0·阴影 无·渐变 禁 | csv |
| y2k-pro | 千禧 Y2K（Y2K Pro / Millennium Futurism） | 数字怀旧-霓虹系 | Y2K Pro（Y2K Pro / Millen | 圆角 2-6px 矩形为主·阴影 面板浅投影·边界清楚·色数 钢蓝灰阶低饱和 | 待核验 |
| analog-horror | 模拟恐怖（Analog Horror） | 科幻功能界面系 | 模拟恐怖（Analog Horror）：本地新闻 | 圆角 0·阴影 暗角噪点·色数 褪色黑白加红点缀 | 待核验 |
| anti-design | 反设计（Anti-Design） | 粗野-反设计系 | 反设计（Anti-Design）：故意做错——错 | 排版 错位旋转叠压·色数 违和撞色·字体 刻意错配正文可辨 | 待核验 |
| atomic-punk | 原子朋克（Atompunk / Atomic Age） | 复古未来-硬件系 | 原子朋克（Atompunk）：轨道环绕着星爆转— | 圆角 圆润流线弧·阴影 硬边压深青·色数 4 复古印刷色 | 待核验 |
| baroque | 巴洛克（Baroque） | 后现代-波普系 | 巴洛克（Baroque）：黄金涡卷加贝壳纹——隆 | 纹样 涡卷贝壳·构图 重框对称对角动势·色数 暗底鎏金双色 | 待核验 |
| biomimetic | 仿生有机 2.0（Biomimetic / Organic 2.0） | 自然疗愈系 | 仿生有机（Biomimetic）：界面像菌丝一样 | 圆角 生成 blob·菌丝脉络生长蔓延·动效 8-12秒呼吸形变 | csv |
| blue-porcelain | 青花瓷韵（Blue Porcelain） | 本土风格系 | 青花瓷韵（Blue Porcelain）：钴蓝缠 | 色数 一色钴蓝，浓淡分水·纹样 缠枝 S 线·弦纹圈层·渐变 钴蓝晕散洇开 | 待核验 |
| dieselpunk | 柴油朋克（Dieselpunk） | 复古未来-硬件系 | 柴油朋克（Dieselpunk）：铆钉钢板加黄铜 | 圆角趋零直角机械方·油污深影+金属光影渐变·烟褐黄铜铁锈红三色 | 待核验 |
| grunge | 垃圾摇滚（Grunge） | 后现代-波普系 | 垃圾摇滚（Grunge）：撕碎的纸边和油渍污点— | 边缘 撕裂破损必需·阴影 无·色数 褪色灰+单红 | 待核验 |
| high-tech | 高科技风（High-Tech Industrial） | 复古未来-硬件系 | 高科技风（High-Tech Industria | 圆角 2-4px 直角硬边·阴影 屏窗下凹内阴影·色数 金属灰+双LED | 待核验 |
| mecha-ui | 机甲界面（Mecha UI） | 科幻功能界面系 | 机甲界面（Mecha UI）：板材、斜纹、编号灯 | 圆角 0 板材硬边·阴影 硬投影·色数 军规灰阶+警示黄红 | 待核验 |
| neo-fauvism | 新野兽派（Neo-Fauvism / Wild Color） | 后现代-波普系 | 新野兽派（Neo-Fauvism）：颜色不讲道理 | 色数 3-4 猛色·用色 非自然色 互补不调和·渐变 禁 笔触是实心 | 待核验 |
| psychedelic | 迷幻设计（Psychedelic） | 后现代-波普系 | 迷幻设计（Psychedelic）：字在融化，颜 | 色数 荧光互补震动·字体 手绘融化粘连难读·图形 涡旋万花筒放射 | 待核验 |
| punk-zine | 朋克 Zine（Punk Zine / DIY） | 粗野-反设计系 | 朋克 Zine（Punk Zine）：剪下来贴上 | 色数 黑白复印一抹红·字体 剪贴混排绑架信·质感 复印颗粒重影 | 待核验 |
| rave-flyer | 锐舞传单（Rave Flyer） | 后现代-波普系 | 锐舞传单（Rave Flyer）：荧光大字砸下来 | 圆角 0·阴影 无·色数 黑底双荧光对撞 | 待核验 |
| scifi-panel | CRT 战术屏（Sci-fi CRT Panel） | 科幻功能界面系 | CRT 战术屏（Sci-fi CRT Panel | 圆角 0（屏弧除外）·阴影 磷光辉光·色数 琥珀或绿单色 | 待核验 |
| swiss-punk | 瑞士朋克排版（Swiss Punk / New Wave Typography） | 粗野-反设计系 | 瑞士朋克排版（Swiss Punk）：拿瑞士网格 | 网格 先立后踩·字距 拉断或压叠·字条 旋转叠压出血 | 待核验 |
| teletext | 图文电视（Teletext） | 数字怀旧-霓虹系 | 图文电视（Teletext）：在电视上输入页码看 | 网格 40×25 字符·色数 8 色无渐变·字体 点阵全大写 | 待核验 |
| victorian | 维多利亚风（Victorian） | 后现代-波普系 | 维多利亚风（Victorian）：双线细框包着对 | 圆角 0 直框·阴影 无·色数 3 低饱和褪色 | 待核验 |
| weirdcore | 怪核（Weirdcore） | 数字怀旧-霓虹系 | 怪核（Weirdcore）：空走廊上飘着一只眼睛 | 圆角 0·光影 高光过曝暗部发灰·色数 日常色+一处违和色 | 待核验 |
| biopunk | 生化朋克（Biopunk） | 复古未来-硬件系 | 生化朋克（Biopunk）：培养舱里长出机器—— | 圆角 圆形培养窗·阴影 湿冷反光·色数 黑+发光绿 | 待核验 |
| dada | 达达主义（Dada） | 后现代-波普系 | 达达（Dada）：随机把字母扔在纸上——战争把世 | 色数 黑白红·字体 逐字母混排·拼贴 剪报照片碎片 | 待核验 |
| op-art | 欧普艺术（Op Art） | 后现代-波普系 | 欧普艺术（Op Art）：黑白波浪线骗过视网膜— | 色数 严格黑白两色·错觉 线宽渐变造鼓包·规律 规律排布·单变量变形 | 待核验 |
| post-soviet | 后苏联拼贴（Post-Soviet Aesthetics） | 粗野-反设计系 | 后苏联拼贴（Post-Soviet）：宣传画的红 | 圆角 0·阴影 无·渐变 禁 | 待核验 |
| raygun-gothic | 射线枪哥特（Raygun Gothic） | 复古未来-硬件系 | 射线枪哥特（Raygun Gothic）：流线火 | 圆角 4/12px 胶囊·色数 深蓝底橘青对撞·母题 流线火箭星爆轨道 | 待核验 |
| seapunk | 海洋朋克（Seapunk） | 数字怀旧-霓虹系 | 海洋朋克（Seapunk）：青绿海水里游着像素海 | 圆角 大软波浪点缀·材质 水波焦散过曝·色数 青+粉 | 待核验 |
| wild-west | 西部风（Wild West / Wanted） | 后现代-波普系 | 西部风（Wild West）：木纹纸上的通缉令— | 圆角 0·阴影 纸板投影·材质 木纹板旧纸噪点 | 待核验 |
| diegetic-ui | 叙事内嵌界面（Diegetic UI） | 科幻功能界面系 | 叙事内嵌界面（Diegetic UI）：界面不在 | 信息有实物载体 铭牌全息纹身·文字工艺随载体 凿刻丝印全息·色取自材质与光源 非品牌色板 | 待核验 |
