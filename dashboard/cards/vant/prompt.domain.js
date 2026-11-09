/* 域真源：vant / prompt — 由 build 维护，页面按需 script 加载；人工可编辑（对象字面量） */
window.DSW=window.DSW||{};window.DSW.card=window.DSW.card||{};window.DSW.card["vant"]=window.DSW.card["vant"]||{};
window.DSW.card["vant"]["prompt"]={
 "prompt_v2": "整体风格\n有赞 Vant 的移动 H5 组件体系：轻快、清爽、手势友好，像一台顺滑的自动售货机。白卡浮在浅灰页底，层级靠灰阶与留白，强调只给动作与状态；组件 token 是主体，业务信息架构沿用既有做法。\n\n色彩\n单一主色加灰阶：主色随品牌取一枚，只给主按钮、链接与选中；状态色锁语义——成功绿、警告橙、危险红各归其位，危险红只给删除与价格。灰阶扛层级：文字三阶（主文深灰、辅助中灰、占位浅灰）由深到浅拉开主次；页面底浅灰、容器纯白、分割线极浅，让白卡浮起来。彩色不参与层级，层级感全部交给灰阶与留白。\n\n字体\n系统栈（-apple-system / PingFang SC）。正文 14px、辅助 12px，标题 16px 字重 600——界面仅此一档加粗；价格数字用官方 price 字体，整数 20px。\n\n图形与图像\n图标用 Vant 自带线性图标，一套贯穿不混面性；图片随容器裁切与圆角；不插画、不拟物。\n\n材质与光影\n扁平白卡加 hairline：分割线用官方 hairline（scale(.5) 半像素细线）；卡片轻投影；遮罩 rgba(0,0,0,0.7)。触摸反馈是整块透明度降到 0.6（active-opacity）。\n\n布局与排版\n移动单列流，官方常量：导航栏 46px（标题居中 16px/600）、底部标签栏 50px；内边距 4/8/12/16/24px。列表卡片化，结算栏固定底部；左对齐，一屏只推一个主动作。\n\n控件与容器\n圆角梯 2/4/8px 加胶囊 999px：按钮 4px、round 弹层 16px；按钮档高 24/32/44/50px，默认款白底描边，次级用 plain 描边；开关、复选、进度条一律主蓝。\n\n动效与反馈\n两档时长：0.2s（duration-fast，按压过渡）、0.3s（duration-base，弹层进出场），ease-out 进、ease-in 出；弹层底部滑入加遮罩淡入；列表无转场。\n\n限定与排除\n移动 H5 体系：不要桌面布局（侧栏、宽表格）；不依赖 hover 交互；不要第二主色与彩色分层；不要重阴影拟物；容器圆角不超过 16px（胶囊除外）；渐变只用官方价格按钮预设；正文不小于 14px；不限定业务信息架构。",
 "prompt_negative": "不要桌面布局（侧栏/宽表格）；不要重阴影拟物；不要第二主色；不要 PC 端字号（正文≥14px）；不要 hover 依赖交互；不要圆角超过 8px。",
 "prompt_notes": [
  {
   "anchor": "主色随品牌取一枚，只给主按钮、链接与选中",
   "note": "「只给」划定强调边界，防止主蓝被当主题色铺开。#1989FA 对应官方 --van-blue/--van-primary-color；官方导航栏的返回箭头与文字按钮也默认取主色，实现导航层时一并带上。"
  },
  {
   "anchor": "触摸反馈是整块透明度降到 0.6（active-opacity）",
   "note": "官方按压态是 van-haptics-feedback 的 :active 透明度（--van-active-opacity 0.6），不变色不投影；写明机制，防止被实现成「按压变灰」的常见误传。"
  },
  {
   "anchor": "导航栏 46px（标题居中 16px/600）、底部标签栏 50px",
   "note": "结构常量为官方组件 token 实测：--van-nav-bar-height 46px、--van-tabbar-height 50px，标题 16px/600 来自 nav-bar 样式；给出常量，页面骨架不会漂。"
  },
  {
   "anchor": "0.2s（duration-fast，按压过渡）、0.3s",
   "note": "官方全局动效只有两档时长（--van-duration-fast / --van-duration-base），ease-out 进、ease-in 出；标明各档用途，转场不会被随意提速，也不会自创回弹曲线。"
  }
 ]
};
