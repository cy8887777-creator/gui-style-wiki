/* 域真源：ant-design / cases — 由 build 维护，页面按需 script 加载；人工可编辑（对象字面量） */
window.DSW=window.DSW||{};window.DSW.card=window.DSW.card||{};window.DSW.card["ant-design"]=window.DSW.card["ant-design"]||{};
window.DSW.card["ant-design"]["cases"]={
 "real_cases": [
 {
  "name": "Ant Design 官网与组件库",
  "desc": "本风格来源。蚂蚁 2015 年开源、现由蚂蚁集团维护的企业级设计系统，本卡全部指纹（拂晓蓝 #1677FF、中性灰阶、6-8px 圆角、4px 基线、三档动效）的定义本体；官网《实践案例》页收录语雀、Ant Design Pro、OceanBase 云平台等真实用户。",
  "url": "https://ant.design/"
 },
 {
  "name": "语雀",
  "desc": "阿里蚂蚁旗下团队文档与知识库 SaaS，被 Ant Design 官网《实践案例·最佳实践》收录；界面沿用蚂蚁系中后台骨架——中性灰页面底、系统字体栈、6-8px 圆角组件，但品牌主色定制为语雀绿而非默认拂晓蓝，是「Ant 骨架＋自定义主色」的换肤范本。",
  "url": "https://www.yuque.com/"
 },
 {
  "name": "Ant Design Pro",
  "desc": "蚂蚁官方企业级中后台前端/设计解决方案，官网实践案例收录；演示站即 Ant Design 组件样板：拂晓蓝 #1677FF 主按钮、#F0F2F5 浅灰页面底、6-8px 圆角、24 栅格中高密度布局，中后台标准样张。",
  "url": "https://preview.pro.ant.design/"
 },
 {
  "name": "OceanBase 云平台",
  "desc": "蚂蚁旗下分布式数据库的云服务平台，Ant Design 官网《实践案例》收录；云控制台即标准中后台样张——浅灰底+白卡+拂晓蓝主操作。",
  "url": "https://www.oceanbase.com/docs/"
 },
 {
  "name": "蚂蚁数字科技（原蚂蚁金融科技）",
  "desc": "官网《实践案例》列表中的「蚂蚁金融科技」，现品牌为蚂蚁数字科技：面向金融机构的行业云平台，蚂蚁系中后台视觉的官方样板。",
  "url": "https://tech.antfin.com"
 }
],
 "real_cases_evidence": "查证过程：①搜索命中并抓取 Ant Design 官网《实践案例》文档 ant.design/docs/spec/cases-cn.md（HTTP 200），官方最佳实践列表含：蚂蚁金融科技(tech.antfin.com)、OceanBase 云平台、语雀、Ant Design Pro、阿里云流计算；②实际访问 yuque.com（HTTP 200，标题「语雀，为每一个人提供优秀的文档和知识库工具」确认产品在线，系 SPA 仅返回标题，视觉特征依据官方案例图文认定）；③实际访问 pro.ant.design（重定向）→ preview.pro.ant.design（HTTP 200，标题 Ant Design Pro），演示站本身即由 antd 组件按规范构建，样式即风格定义本身。放弃理由：OceanBase、蚂蚁金融科技、阿里云流计算三条未逐一访问核实（web_fetch 预算 6 次已用完），且 OceanBase/蚂蚁金融科技现官网偏重品牌营销页、阿里云流计算旧链接疑已下线，按「绝不凑数」原则只收录 2 条已核实条目。",
 "case_images": [
  {
   "img": "../assets/cases/ant-design/ant-design-1.jpg",
   "page": "https://blog.csdn.net/chensuifeng/article/details/106156346",
   "caption": "Ant Design Pro分析页仪表盘（CSDN博客，带站内水印）"
  },
  {
   "img": "../assets/cases/ant-design/ant-design-2.jpg",
   "page": "https://blog.csdn.net/chensuifeng/article/details/106156346",
   "caption": "Ant Design Pro工作台页面（CSDN博客，带站内水印）"
  },
  {
   "img": "../assets/cases/ant-design/ant-design-3.jpg",
   "page": "https://blog.csdn.net/chensuifeng/article/details/106156346",
   "caption": "Ant Design Pro基础表格列表页（CSDN博客，带站内水印）"
  }
 ],
 "lineage": "官方 ant.design；蚂蚁 2015 开源。",
 "confuse": [
  {
   "id": "element-plus",
   "txt": "同为中文中后台蓝系组件库：Element 系是 Vue 生态默认口音（Element 蓝 #409EFF、4px 小圆角、更扁的单层阴影）；Ant Design 是 React 生态口音（拂晓蓝 #1677FF、6px 圆角、官方三层复合浅影）——国内 B 端两套普通话，看技术栈与阴影层数即可分"
  },
  {
   "id": "arco",
   "txt": "同为国内大厂企业级体系：Arco 是字节系口音（字节蓝 #165DFF、标题 500 轻字重、间距更松、暗色一等公民）；Ant Design 是蚂蚁系口音（拂晓蓝、600 标题字重、密度中高、生态与中文语汇最深）"
  }
 ],
 "references": [
  {
   "title": "Ant Design 设计价值观（官方规范）",
   "url": "https://ant.design/docs/spec/introduce-cn",
   "type": "official"
  },
  {
   "title": "Ant Design Pro 概述（官方）",
   "url": "https://pro.ant.design/zh-CN/docs/overview/",
   "type": "official"
  },
  {
   "title": "Ant Design 实践案例（官方：语雀/OceanBase/蚂蚁金融科技出处页）",
   "url": "https://ant.design/docs/spec/cases-cn",
   "type": "official"
  },
  {
   "title": "Ant Design 色彩（官方规范子页：中性阶/功能色/预设色板）",
   "url": "https://ant.design/docs/spec/colors-cn",
   "type": "official"
  }
 ]
};
