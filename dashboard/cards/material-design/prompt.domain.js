/* 域真源：material-design / prompt — 由 build 维护，页面按需 script 加载；人工可编辑（对象字面量） */
window.DSW=window.DSW||{};window.DSW.card=window.DSW.card||{};window.DSW.card["material-design"]=window.DSW.card["material-design"]||{};
window.DSW.card["material-design"]["prompt"]={
 "prompt": "用 Material Design 3 风格设计：8dp 网格，纸面层级（应用条/卡片/FAB 影深分级），主色 #6750A4 配动态取色语义色板；Roboto/Noto 字体；波纹反馈与共享轴转场，200-300ms 强缓动。影子深浅就是信息轻重。",
 "prompt_v2": "整体风格\nGoogle Material Design 3：界面是一叠有弹性的纸面层级——层级靠海拔与色调表面表达，形体圆润友好，配色由语义角色组成、可随源色动态生成。辨识元素：全圆角药丸按钮、悬浮操作按钮（FAB）、大圆角容器与按压波纹反馈。\n\n色彩\n语义角色制，不是固定色板：primary/secondary/tertiary/error 四组 + surface 系角色构成整套方案。官方基线代表值（亮色）：primary #6750A4、surface #FEF7FF、surface-container #F3EDF7、outline-variant #CAC4D0；暗色下主色变浅、surface 变深。动态取色（Material You）按源色生成整套调色板。先定角色再填色值，不要只换 primary 而硬编码其余颜色。完整角色表见设计系统文档。\n\n字体\nRoboto 一族，字重只用 400 与 500；字阶分 Display/Headline/Title/Body/Label 五组——正文 16px、次级 14px、大标题从 32px 起跳，层级靠字号对比而非加粗。完整字阶表见设计系统文档。\n\n图形与图像\n图标用几何形符号（填充/描边两态，Material Symbols 风格）；插画走扁平几何色块路线；图像可整幅出血或圆角/圆形裁切，保持色块化。\n\n材质与光影\n层级两条腿走路：柔和弥散的海拔阴影 + 随海拔增强的色调叠加；同级分区用描边与分隔线。阴影永不做装饰，不要锐利重投影与玻璃拟态。\n\n布局与排版\n基线网格数值未查清，不作要求——但间距要成体系，用 4/8 倍数与模块化卡片分区；左对齐、密度常规；移动优先，大屏用导航栏/侧栏适配。\n\n控件与容器\n按钮四件套：filled（主色实底）、tonal（容器色底）、outlined（描边）、text（无底），全圆角药丸形；FAB 为大圆角悬浮主操作；卡片圆角 medium 档 12px；对话框与底部弹层用 extra-large 档 28px。圆角只从官方形状档（4/8/12/16/28/全圆）里选；控件高度与触控数值未查清，不作要求。\n\n动效与反馈\n时长四档：短 50-200ms（小件状态）、中 250-400ms（容器进出场）、长 450-600ms（大转场）、超长 700-1000ms（全屏转场）；缓动主力 emphasized 曲线；状态变化配状态层叠加。签名反馈是按压波纹（ripple）。不要线性匀速运动、不要无反馈的点击。\n\n限定与排除\n适合安卓应用、Google 生态产品与跨端工具；不要做拟物、复古或锐利直角体系。不限定业务结构与具体技术实现。",
 "prompt_negative": "不要违反层级影规则、不要乱用 z 轴。",
 "prompt_notes": [
  {
   "anchor": "语义角色制，不是固定色板",
   "note": "M3 官方令牌是一张「角色→调色板档位」的映射表（primary=primary40、surface=neutral98…），明暗方案各映射一次。「先定角色再填色值」不是修辞——只换 primary、写死其余颜色，等于没做主题。"
  },
  {
   "anchor": "官方基线代表值（亮色）：primary #6750A4",
   "note": "数值逐字取自官方令牌文件：primary 即 primary40 #6750A4、primary-container 即 primary90 #EADDFF。「代表值」的说法有意留了口：换源色整套重算，基线值不是唯一答案。"
  },
  {
   "anchor": "动态取色（Material You）按源色生成整套调色板",
   "note": "Material You 是 Android 12 起的官方机制：从壁纸源色算法化生成整套符合角色的调色板。这解释了上文为何不锁死色板——同一套角色名下，基线值与用户设备上的值可以完全不同，结构不变。"
  },
  {
   "anchor": "圆角只从官方形状档（4/8/12/16/28/全圆）里选",
   "note": "M3 形状是封闭档位：extra-small 4 到 extra-large 28 再到全圆，圆角承担层级语义——卡片 medium 12、对话框与底部弹层 28、按钮全圆。「只从档里选」防止 AI 发明 10px、24px 这类档外值。"
  },
  {
   "anchor": "基线网格数值未查清，不作要求",
   "note": "官方令牌文件不含布局网格与触控目标规格，「未查清」是如实标注调研边界，不等于风格允许任意布局——所以后句仍给 4/8 倍数作兜底。这避免了拿一个看似官方的假数字去排所有版面。"
  },
  {
   "anchor": "签名反馈是按压波纹（ripple）",
   "note": "波纹是 Material 的身份级反馈：从按压点扩散的状态层，同时回答「点到了」与「点在哪」。提示词只定性、不给参数——官方令牌未公开 ripple 数值，保留签名即可，不伪造精度。"
  }
 ]
};
