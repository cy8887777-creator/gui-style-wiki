/* 域真源：material-design / official — 由 build 维护，页面按需 script 加载；人工可编辑（对象字面量） */
window.DSW=window.DSW||{};window.DSW.card=window.DSW.card||{};window.DSW.card["material-design"]=window.DSW.card["material-design"]||{};
window.DSW.card["material-design"]["official"]={
 "official_ai": {
  "status": "found",
  "checked_at": "2026-10-26",
  "evidence": "查证过程（主代理亲自复核，含两次调研代理尝试与历史会话）：① 官方博客《Using the Gemini app with Material Design 3》（m3.material.io/blog/how-to-gemini-app-compose-material-design-3）确认存在——HTML 空壳仅返回标题与 'This website requires JavaScript'，站点 JS bundle（512KB）中仅存博客 slug 索引（how-to-gemini-app-compose-material-design-3）无正文；m3.material.io SPA 在本环境三个会话（2026-10-25、10-26 两次）均不可达。按任务书 §7.3：该线索归『未发现』，不留尾巴——未证实其中含 ready-to-use 提示词原文，故不录入 entry。② 新发现：Google 官方 Android Developers 站『Prompt Gallery』（developer.android.google.cn/studio/prompt-gallery，CN 镜像 HTTP 200 实抓）——官方 Gemini 提示词集合入口，导语原文已逐字抓取；性质为 Android 开发生产力提示词集合，非 Material Design 视觉规范，intro 已如实注明。③ developers.google.com/llms.txt 主域 fetch failed（网络封锁），CN 镜像 developers.google.cn/llms.txt 返回 HTML 壳非纯文本索引；Android CN 站 llms.txt 同为 HTML 壳。④ web 检索未发现 Google/Material 团队发布的 Material 视觉风格官方提示词、skill 或 MCP；community 产物（如社区 Material 3 prompt）一律不录。",
  "entries": [
   {
    "kind": "index",
    "title": "Android Studio Prompt Gallery（Google 官方 Gemini 提示词集合）",
    "intro": "Google 官方为 Android Studio × Gemini 发布的提示词集合入口：可按 IDE 或项目级保存管理常用 prompt，提升 Android 开发生产力。注意：这是 Android 开发工具向的官方 AI 资源，不是 Material Design 视觉风格规范——做 M3 风格界面仍应配合 design.md 或风格提示词使用。",
    "content": "Prompt gallery\nBrowse our collection of prompts to learn how to use Gemini in Android Studio to boost your productivity. Save and manage your favorite prompts at either the IDE- or project-level using the Prompt Library feature.",
    "source_url": "https://developer.android.google.cn/studio/prompt-gallery",
    "fetched_at": "2026-10-26",
    "truncated": false
   }
  ]
 }
};
