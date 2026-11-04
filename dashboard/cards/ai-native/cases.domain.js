/* 域真源：ai-native / cases — 由 build 维护，页面按需 script 加载；人工可编辑（对象字面量） */
window.DSW=window.DSW||{};window.DSW.card=window.DSW.card||{};window.DSW.card["ai-native"]=window.DSW.card["ai-native"]||{};
window.DSW.card["ai-native"]["cases"]={
 "case_images": [
  {
   "img": "https://developer.qcloudimg.com/http-save/yehe-8165035/8371f9ebae3bef3b0b8bb90f9c480e79.png",
   "page": "https://cloud.tencent.com/developer/article/2646438",
   "caption": "AI 原生应用构想与设计思路图解（腾讯云开发者社区）"
  },
  {
   "img": "https://developer.qcloudimg.com/http-save/yehe-8165035/501b35c42ced094d83ac045c3b454f11.png",
   "page": "https://cloud.tencent.com/developer/article/2653809",
   "caption": "AI原生应用UI建模规范与原型实践配图（腾讯云开发者社区）"
  },
  {
   "img": "https://developer.qcloudimg.com/http-save/yehe-8165035/15065810e5367eea778415c19526d341.png",
   "page": "https://cloud.tencent.com/developer/article/2653809",
   "caption": "AI 原生界面本体模型建模示意图（腾讯云开发者社区）"
  }
 ],
 "lineage": "styles.csv #43（AI-Native UI）；ChatGPT 2022 后的对话范式为通识。",
 "confuse": [
  {
   "id": "notion-style",
   "txt": "Notion 块是人写的静态；AI 气泡是流式生成的活字"
  },
  {
   "id": "linear-style",
   "txt": "同为暗色高对比的现代 SaaS 皮：Linear 是键盘流+信息密度的静态仪表盘，颜色只做状态标注；AI-native 的主角是对话流——打字机输出、生成占位骨架、工具调用卡片是核心语法，静止排版只是底色"
  }
 ],
 "references": [
  {
   "title": "Google adds vibe design to Stitch UI design tool（InfoWorld）",
   "url": "https://www.infoworld.com/article/4147898/google-adds-vibe-design-to-stitch-ui-design-tool.html",
   "type": "article"
  },
  {
   "title": "Vercel AI SDK 文档：useChat 流式输出与 status 加载态",
   "url": "https://ai-sdk.dev/docs/ai-sdk-ui/chatbot",
   "type": "official"
  }
 ],
 "real_cases": [
  {
   "name": "ChatGPT",
   "desc": "本风格来源。2022 年 11 月发布的对话式 AI 把「对话流+流式逐字输出+打字点」定型为全行业界面范式；官方公告开篇即写明对话格式让模型能回答追问、承认错误——对话即界面的起点。",
   "url": "https://openai.com/index/chatgpt/"
  },
  {
   "name": "v0（Vercel）",
   "desc": "对话生成界面的工具本体：单列对话流画布上流式产出可运行 UI，上下文引用卡与打字点语法与 ChatGPT 一脉相承，验证该范式向生产力工具迁移。",
   "url": "https://v0.dev/"
  },
  {
   "name": "GitHub Copilot",
   "desc": "AI 编程助手的对话范式实例：侧边对话流、流式回答与内联轻交互，是对话即界面在开发工具里的落地形态（本卡 best_for 场景）。",
   "url": "https://github.com/features/copilot"
  },
  {
   "name": "DeepSeek 网页版",
   "desc": "中文 AI 对话助手范本：常驻底部输入框、单列消息气泡、流式逐字输出与打字点占位，深底/纯白双模式共享同一套对话语法。",
   "url": "https://chat.deepseek.com/"
  },
  {
   "name": "豆包",
   "desc": "字节跳动 AI 助手：气泡+流式回复+底部常驻输入框的 C 端实现，证明该范式在国民级移动/桌面场景的通用性。",
   "url": "https://www.doubao.com/"
  }
 ]
};
