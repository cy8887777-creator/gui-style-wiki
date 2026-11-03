/* 域真源：weui / cases — 由 build 维护，页面按需 script 加载；人工可编辑（对象字面量） */
window.DSW=window.DSW||{};window.DSW.card=window.DSW.card||{};window.DSW.card["weui"]=window.DSW.card["weui"]||{};
window.DSW.card["weui"]["cases"]={
 "real_cases": [
  {
   "name": "WeUI 官方开源库（weui/weui）",
   "desc": "本风格来源：微信官方设计团队把本体视觉参数化抽取的代码本体——17px 基准/0.5px 细线/8px 圆角等源码实值所在",
   "url": "https://github.com/weui/weui"
  },
  {
   "name": "WeUI 官方演示站（weui.io）",
   "desc": "活样本：官方小程序设计指南指定的预览地址，全组件槽位逐个可观察",
   "url": "https://weui.io/"
  },
  {
   "name": "WeUI 小程序版（Tencent/weui-wxss）",
   "desc": "合规底色的官方移植：同一套 cells 语法带进全体微信小程序",
   "url": "https://github.com/Tencent/weui-wxss"
  },
  {
   "name": "WeUI JS 组件库（Tencent/weui.js）",
   "desc": "弹层三件套的官方行为实现源码：对话框/半屏/toast 的交互规范",
   "url": "https://github.com/weui/weui.js"
  }
 ],
 "lineage": "先有微信本体后有规范：WeUI 是本体视觉的参数化抽取物（GitHub 开源 MIT，v2.6.x 活跃），2016 年起成为全体小程序合规底色，后继把暗色双轨与关怀模式写进代码变量。",
 "confuse": [
  {
   "id": "ant-design",
   "txt": "AntD 是阿里系 B 端桌面规范（蓝 #1677FF、表格表单中心、组件密度高），WeUI 是腾讯系 C 端移动生态规范（绿 #07C160、行与层、聊天级轻量）；只在'中灰辅助文字/灰底次按钮'表层撞车，词表与骨架完全不可互换"
  },
  {
   "id": "tdesign",
   "txt": "同为腾讯系移动库：WeUI 色不可换（绿=微信身份）、参数保守、带合规条款；TDesign Mobile 是品牌可换、圆角更大、动效更现代——'绿按钮+藏青链接+12px 半屏'判 WeUI，'换肤主题+重动效'判 TDesign"
  },
  {
   "id": "alipay-superapp",
   "txt": "同为超级 App 生态规范：WeUI 是聊天流母体的合规皮肤（绿），支付宝是服务总线母体的开放平台规范（蓝）——首页第一公民完全不同"
  }
 ],
 "references": [
  {
   "title": "微信官方《小程序设计指南》",
   "url": "https://developers.weixin.qq.com/miniprogram/design/",
   "type": "official"
  },
  {
   "title": "weui/weui 官方开源仓库（源码实值）",
   "url": "https://github.com/weui/weui",
   "type": "official"
  },
  {
   "title": "WeUI Releases（官方版本历史，v2.x 持续活跃）",
   "url": "https://github.com/weui/weui/releases",
   "type": "official"
  }
 ]
};
