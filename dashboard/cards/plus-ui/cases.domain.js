/* 域真源：plus-ui / cases — 由 build 维护，页面按需 script 加载；人工可编辑（对象字面量） */
window.DSW=window.DSW||{};window.DSW.card=window.DSW.card||{};window.DSW.card["plus-ui"]=window.DSW.card["plus-ui"]||{};
window.DSW.card["plus-ui"]["cases"]={
 "lineage": "RuoYi-Vue-Plus（dromara 社区）官方前端，随 6.X 演进（Gitee 仓库分支 6.X-Vue，2026-11-23 仍在活跃更新）；视觉层以 tokens 设计令牌体系整体接管 Element Plus 默认参数——14px 圆角基准、三层轻阴影、白侧栏 slate 灰阶、暗色独立令牌 202 行；官方另有 React+Ant Design 版（plus-ui-react）与社区 vben5/soybean 版。",
 "real_cases": [
  {
   "name": "RuoYi-Vue-Plus 官方在线演示（Vue 版）",
   "desc": "本风格来源：plus-ui 本体的官方演示站（账号 admin/admin123）：白侧栏+浅灰壳底+14px 圆角面板+三层轻阴影+冷灰灰阶文字，登录页为分栏品牌区排版——打开即本风格基准脸（2026-11-23 实抓在线，标题『RuoYi-Vue-Plus后台管理系统』）",
   "url": "http://106.119.167.29:90/"
  },
  {
   "name": "plus-doc 官方文档站",
   "desc": "plus-ui / RuoYi-Vue-Plus / RuoYi-Cloud-Plus 统一文档站（docsify）：含系统演示列表、版本差异与全家桶导航，是了解本风格所属生态的第一入口",
   "url": "https://plus-doc.dromara.org/"
  }
 ],
 "real_cases_evidence": "取证于官方源码直证+在线实抓（2026-11-23）：克隆官方仓库 JavaLionLi/plus-ui（分支 6.X-Vue，420 文件）读取 tokens/_theme.scss、tokens/_sass-vars.scss、vendors/element-plus/ 十三文件与 components/ 九文件，令牌值（14px 基准/三层阴影/白侧栏/slate 灰阶/#409EFF 主色/暗色 202 行）全部源码直证；官方演示站 http://106.119.167.29:90/ curl 实抓 HTTP 200，标题『RuoYi-Vue-Plus后台管理系统』，静态资源指纹（rolldown-runtime/use-size/use-form-item）确认为 Vue3+Element Plus+TS 构建；演示站地址来自官方文档站 demo_system 页（实抓成功）。star/fork 数据（2746/4492）取自 Gitee API 同日实抓。",
 "confuse": [
  {
   "id": "element-plus",
   "txt": "同主蓝同组件库：element-plus 是素基准——4px 圆角、官方两档阴影、侧栏深浅用户自配、页面零装饰；plus-ui 是重定参——14px 圆角、三层自定阴影、出厂 slate 深悬浮侧栏（可切白）、冷灰灰阶、方形操作钮。一个是组件库默认脸，一个是产品级封装脸"
  },
  {
   "id": "xiaoe",
   "txt": "同为 Element 系产品封装且都深侧栏：xiaoe 一切内容装卡+门户渐变横幅配插画推荐卡；plus-ui 面板直铺+门户深蓝渐变玻璃品牌区（无插画）+14px 圆角三层轻阴影+明暗双主题。门户形式与圆角/阴影体系是第一眼分界，侧栏深浅不再是分界"
  },
  {
   "id": "tapd",
   "txt": "同为后台双层面：tapd 门户靠浅蓝渐变插画推荐卡撑欢迎感、内页表格直铺无容器；plus-ui 全站无渐变无插画，面板圆角通体、表格自带圆角容器感。渐变浓度即分界"
  }
 ],
 "references": [
  {
   "title": "plus-doc 官方文档站（plus-ui/RuoYi-Vue-Plus/RuoYi-Cloud-Plus 统一文档）",
   "url": "https://plus-doc.dromara.org/",
   "type": "official"
  },
  {
   "title": "RuoYi-Vue-Plus 官方仓库（dromara，plus-ui 的配套后端生态）",
   "url": "https://gitee.com/dromara/RuoYi-Vue-Plus",
   "type": "official"
  }
 ]
};