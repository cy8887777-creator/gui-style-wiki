# data.js v2 字段契约（schema）

> 阶段 0 契约：采集子代理、渲染组件、gen_md.py 三方共同遵守。2026-10-24 定稿。

## 每风格记录（styles[] 元素）

既有字段（不变）：id, zh, en, family, era, mode, tags, summary, one, feel, cover,
visual, origin, confuse[], structure, fonts, colors[], colorNote, type, motion,
donts, material, best_for[], avoid_for[], fp{}, prompt, source, lineage

### v2 新增字段

| 字段 | 类型 | 说明 |
|---|---|---|
| `evolves_from` | string \| null | 真实血统的祖先 slug。**只填有把握的真实演化关系**；无则不写该字段（渲染层不画链、不造假） |
| `references` | `{title,url,type}[]` | 风格参考文献。type ∈ `official`(官方规范/官网) / `article`(文章/报道) / `wiki`(百科)。URL 必须实测可达 |
| `case_images` | `{img,page,caption}[]` | 真实案例图。img=可直接访问的图片地址（HTTP 200 + image/*），page=来源页面，caption=一句话说明。来源优先国内，知识/资源站点均可；标注出处 |
| `prompt_negative` | string | 独立逆向提示词（负面清单，供支持 negative prompt 的生图工具） |
| `demo_pages` | `{label,path,device}[]` | 提示词生成的案例界面。path 相对 dashboard/（如 `demos/neubrutalism/web.html`），device ∈ `web`/`mobile`。仅 10 试点风格首批拥有 |
| `resources` | `{name,url,type}[]` | 可下载/可复用的外部资源（组件库/脚手架/模板/Figma Kit/工具/素材）。缩略图走在线截图服务热链，不做本地存储 |

## 收录独立性三问（2026-10-24 新增，"SaaS 后台"撤卡事件确立）

新风格立卡前必答，三问全过才收：

1. 名字是**视觉语言**，还是产品/品类名？（品类名如"SaaS 后台"不立卡）
2. 指纹能否**迁移到任意产品**，还是只在某个品类里成立？
3. 它的"默认脸"是**跨产品一致**，还是某家组件库的默认皮肤？（后者应连到对应参考系统卡）

品类需求走平台/场景筛选解决（如 `platforms` 里的 `web-admin`），不立风格卡。
参考系统卡（官方组件体系）走独立家族轴，与风格卡平行，互不冒充。

### 事件记录

- 2026-10-24：「saas-dashboard」经独立性测试撤卡（品类名+无独立签名+默认脸=组件库公约数；source=known 补写条目），其资源并入平台筛选 `web-admin`；5 张他卡 confuse 交叉引用同步清理。

## 采集合并规则（线A 子代理产出）

- 子代理返回 JSON：`{"batch":N,"results":[{"id","case_images":[...],"references":[...]}]}`
- 合并时逐条 URL 复检（HEAD 200）；不合格丢弃并记录
- `case_images`/`references` 可为空数组——**禁止编造 URL**

## 渲染约定（线B）

- 案例图片：横向滚动条带，每图带 caption 与来源页链接
- 参考文献：编号列表 `[1] 标题 — 站点名`，下划线超链新窗口打开
- 1-bit 血统段取消：lineage 文字并入 1.4 参考文献区顶部
- 家族演化章：血统链仅在 evolves_from 链路存在时渲染；页内附声明
  "家族与演化来源为大模型推算线上公开资料，并不一定完全准确"
