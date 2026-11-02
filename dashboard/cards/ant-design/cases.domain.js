/* 域真源：ant-design / cases — 由 build 维护，页面按需 script 加载；人工可编辑（对象字面量） */
window.DSW=window.DSW||{};window.DSW.card=window.DSW.card||{};window.DSW.card["ant-design"]=window.DSW.card["ant-design"]||{};
window.DSW.card["ant-design"]["cases"]={
 "real_cases": [
  {
   "name": "语雀",
   "desc": "阿里蚂蚁旗下团队文档与知识库 SaaS，被 Ant Design 官网《实践案例·最佳实践》收录；界面延续蚂蚁系中后台视觉——拂晓蓝系主操作色、中性灰页面底、系统字体栈，正是「中性灰加一抹蓝」。",
   "url": "https://www.yuque.com/"
  },
  {
   "name": "Ant Design Pro",
   "desc": "蚂蚁官方企业级中后台前端/设计解决方案，官网实践案例收录；演示站即 Ant Design 组件样板：拂晓蓝 #1677FF 主按钮、#F0F2F5 浅灰页面底、6-8px 圆角、24 栅格中高密度布局，中后台标准样张。",
   "url": "https://preview.pro.ant.design/"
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
   "title": "Ant Design Pro入门（CSDN）",
   "url": "https://blog.csdn.net/MC_666/article/details/129161924",
   "type": "article"
  }
 ]
};
