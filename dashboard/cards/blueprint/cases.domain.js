/* 域真源：blueprint / cases — 由 build 维护，页面按需 script 加载；人工可编辑（对象字面量） */
window.DSW=window.DSW||{};window.DSW.card=window.DSW.card||{};window.DSW.card["blueprint"]=window.DSW.card["blueprint"]||{};
window.DSW.card["blueprint"]["cases"]={
 "case_images": [
  {
   "img": "../assets/cases/blueprint/blueprint-1.jpg",
   "page": "https://stockcake.com/i/website-design-blueprints_1816975_1226338",
   "caption": "蓝底白线的网站蓝图式设计图（StockCake，AI生成素材）"
  },
  {
   "img": "../assets/cases/blueprint/blueprint-2.jpg",
   "page": "https://stockcake.com/i/technical-blueprint-design_1771627_1242306",
   "caption": "工程蓝图风格的界面图纸（StockCake，AI生成素材）"
  },
  {
   "img": "../assets/cases/blueprint/blueprint-3.jpg",
   "page": "https://www.vecteezy.com/vector-art/5232580-flat-vector-design-of-website-blueprint",
   "caption": "扁平化网站蓝图矢量设计（Vecteezy）"
  }
 ],
 "lineage": "John Herschel 1842 晒图法与工程制图规范；待核验。",
 "confuse": [
  {
   "id": "wireframe-lineart",
   "txt": "线框是 3D 结构显示；蓝图是 2D 制图规范（有图框/比例/标注体系）"
  }
 ],
 "real_cases": [
  {
   "name": "Cyanotype Blueprint 晒图风格指南（Curio）",
   "desc": "本风格来源：氰版晒图工艺的风格指南——「深沉的普鲁士蓝、纸白的细线、标题栏、引出线与修订云线」逐字对应卡内蓝白双色/图框/标题栏三件套；「蓝晒图本身就是工程美学」即本卡的定位句。",
   "url": "https://designbycurio.com/zh/learn/blueprint-cyanotype-drafting"
  },
  {
   "name": "Anna Atkins《Photographs of British Algae》蓝晒（1843）",
   "desc": "历史真品：1843 年 Anna Atkins 用蓝晒法制成摄影史上第一本摄影插图书——普鲁士蓝底白剪影是蓝图美学的工艺源头（档案馆藏原始页本环境不可达，此处录经核验的风格指南专页）。",
   "url": "https://designbycurio.com/zh/learn/cyanotype-anna-atkins-1843"
  },
  {
   "name": "ISO Technical Drawing 制图规范（Curio 指南）",
   "desc": "线宽分级即信号、颜色只作笔号编码、带图框标题栏——卡内「轮廓粗·标注细·网格淡」与 ISO 128/7200 引用的规范本体，面向制图员手写无歧义的工程字体系。",
   "url": "https://designbycurio.com/zh/learn/iso-technical-drawing-standard"
  },
  {
   "name": "Blueprint Design System（Figma 社区 UI Kit）",
   "desc": "设计社区真实项目：蓝底白线+等宽标注的 Auto Layout 免费套件，蓝图美学落到现代 UI 组件的完整应用面。",
   "url": "https://www.figma.com/community/file/1558225502606177621/blueprint-design-system-modern-auto-layout-ui-kit-free"
  }
 ],
 "real_cases_evidence": "web_search/web_fetch 工具端点故障（HTTP 404），改用 PowerShell Invoke-WebRequest 实开（等效 web_fetch）。已开√：Curio blueprint-cyanotype-drafting（200，「深沉的普鲁士蓝、纸白的细线、标题栏、引出线」与卡内 fp 逐字对应，判为本风格来源）；Curio cyanotype-anna-atkins-1843（200，「1843年…第一本摄影插图书…深普鲁士蓝底与发光白色剪影」）；Curio iso-technical-drawing-standard（200，「分级的线型与线宽词汇…标题栏…笔号编码」）；Figma 社区 Blueprint Design System（200，自题 Blueprint Design System | Modern Auto Layout UI Kit | FREE）；js.design（200，题文一致）；setproduct（200，页面现题已改为 Blueprint grid design and the Vercel aesthetic, explained——标题已同步）；evs.ee ISO 128-20/7200/3098-5（均 200，题录一致；128-20 页面自注 1996 版已撤换，保留作线规范史源并新增现行 ISO 3098-5:1997）；dse/routed-gothic 经 api.github.com 权威确认（200，vintage drafting/avionics font；GitHub 网页端两次连接失败）。修正：alternativephotography.com 两次实开连接被断（HTTP 000，curl 同败），该条换为 Curio Anna Atkins 1843 专页（覆盖同一 1842/1843 晒图史源）。放弃：heropatterns.com（200 但为通用 SVG 图案库，非蓝图专属）；GitHub 搜 blueprint css/grid 结果全是 Blueprint CSS 960gs 框架同名物（非视觉蓝图风格）；loc.gov 403、Commons 超时、IMDb/维基/档案馆域名不可达。real_cases 收 4 条，不凑数。",
 "references": [
  {
   "title": "什么是蓝图UI设计？（即时设计）",
   "url": "https://js.design/special/article/blueprint-ui-design.html",
   "type": "article"
  },
  {
   "title": "Blueprint grid design and the Vercel aesthetic, explained（Setproduct）",
   "url": "https://www.setproduct.com/blog/complete-guide-to-blueprint-grid-design",
   "type": "article"
  },
  {
   "title": "什么是 Cyanotype Blueprint？晒图工艺风格指南（Curio）",
   "url": "https://designbycurio.com/zh/learn/blueprint-cyanotype-drafting",
   "type": "design-media"
  },
  {
   "title": "什么是 Anna Atkins Cyanotype？1843 蓝晒与摄影史第一本摄影插图书（Curio）",
   "url": "https://designbycurio.com/zh/learn/cyanotype-anna-atkins-1843",
   "type": "design-media"
  },
  {
   "title": "ISO 128-20 技术制图图线规范条目（EVS 标准库，1996 版）",
   "url": "https://www.evs.ee/en/iso-128-20-1996",
   "type": "official"
  },
  {
   "title": "ISO 7200 标题栏数据字段规范条目（EVS 标准库）",
   "url": "https://www.evs.ee/en/iso-7200-2004",
   "type": "official"
  },
  {
   "title": "ISO 3098-5 制图字体 CAD 字母数字规范条目（EVS 标准库）",
   "url": "https://www.evs.ee/en/iso-3098-5-1997",
   "type": "official"
  }
 ]
};
