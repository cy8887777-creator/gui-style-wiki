# 官方 AI 材料 — 饿了么 Element Plus

<!-- status: "found" -->

<!-- checked_at: "2026-10-26" -->

<!-- evidence: "① https://element-plus.org/llms.txt HTTP 200，返回完整 llms.txt 文档索引（85+ 组件页与 guide 页链接），归属官方实锤：官方主域名 element-plus.org 直接服务，且官方构建站点 staging.element-plus.org/llms.txt（element-plus/staging 仓库，官方站点部署仓库，2026-10-24 仍有 push）与官方中国镜像 cn.element-plus.org/llms.txt 返回逐字节相同内容。② https://element-plus.org/llms-full.txt HTTP 200，同域名同构建产物，为全站文档单文件聚合（每个组件的完整 API 表格+示例代码），体量巨大（抓取即溢出截断），AI 可整文件投喂，作为 kind=index 的 llms 系资源录入。③ github.com/element-plus 组织 17 个仓库逐一枚举（element-plus、element-plus-icons、unplugin-element-plus、element-plus-playground、staging、design-materials、doc-archive、colors、dogfood、theme-chalk-preview、el-context-menu、vite-plugin-element-plus、babel-plugin-component 及 4 个 starter/插件仓库），无任何 MCP server / skills / AI 专用仓库；主仓库 element-plus/element-plus（dev 分支，2026-10-24 push）根目录清单经 GitHub contents API 逐一核实：存在官方 AGENTS.md（3674 字节，'Guidance for coding agents working in this repository'，含仓库地图/常用命令/测试/文档 API/版本号标注规则/Git 卫生），全文抓取成功并录入 kind=guide。④ 排除项（全部实际访问核实）：SKILL.md 于主仓库根 404；.github/copilot-instructions.md 于 dev 分支 404（GitHub 'File not found' 页面确认）；element-plus-playground、unplugin-element-plus、element-plus-icons 三仓库 AGENTS.md 均 404（contents API 确认）；站内 /ai、/agents、/prompt、/en-US/llms.txt、/zh-CN 路径变体均 404；官方文档「Design Disciplines」页（/en-US/guide/design）无任何 AI 新增内容，仍为 Consistency/Feedback/Efficiency/Controllability 四原则。⑤ web_search 四组关键词命中的 element-plus-mcp（yinxianwei）、element-plus-skills（wepn13232、jiaiyan）、mdream.dev/llms-txt/element-plus、Element-Plus-X 均为社区/第三方产物，按判定线排除。GitHub code search API 需认证（401），无法做组织级全文检索，已用 contents API 逐仓库补核。结论：官方 AI 文字资源 = 官网 llms.txt + llms-full.txt（kind=index）+ 主仓库 AGENTS.md（kind=guide），无官方 prompt/skill/MCP。" -->

## element-plus/element-plus 官方 AGENTS.md（coding agent 仓库指南）

# AGENTS.md

Guidance for coding agents working in this repository.

## Project Overview

Element Plus is a Vue 3 UI component library written in TypeScript. This repo is a pnpm workspace monorepo.

## Repository Map

- `packages/components`: individual Element Plus components.
  - Component source usually lives in `src/`.
  - Tests live in `__tests__/`.
  - Style entry files live in `style/`.
- `packages/theme-chalk`: component SCSS and theme output.
- `packages/hooks`, `packages/utils`, `packages/constants`, `packages/directives`, `packages/locale`: shared runtime packages.
- `packages/element-plus`: package entry and bundle surface.
- `docs`: VitePress documentation site.
- `play`: local playground used for manual component testing.
- `internal`: build, metadata, lint, and workspace tooling.
- `dist`: generated output. Do not edit generated files by hand unless the task explicitly requires it.

## Common Commands

- Install dependencies: `pnpm install`
- Start playground: `pnpm dev`
- Start docs site: `pnpm docs:dev`
- Run all tests: `pnpm test`
- Run a focused test file: `pnpm test packages/components/<component>/__tests__/<file>.test.tsx`
- Run lint: `pnpm lint`
- Fix lint issues: `pnpm lint:fix`
- Run type checks: `pnpm typecheck`
- Build package output: `pnpm build`
- Build theme only: `pnpm build:theme`
- Build docs: `pnpm docs:build`
- Format repo: `pnpm format`

## Development Notes

- Prefer existing component patterns over new abstractions. Look at nearby components before changing structure.
- Keep changes scoped to the requested behavior. Avoid unrelated refactors and formatting churn.
- For component changes, check whether related props, emitted events, exposed types, styles, tests, and docs need updates.
- Use the workspace packages and existing aliases such as `@element-plus/*` instead of introducing new local paths casually.
- Avoid adding dependencies unless the task clearly needs them and the existing toolchain cannot cover it.
- Use `play/src/App.vue` for quick manual repros, but keep playground-only edits out of final changes unless requested.

## Tests

- Tests use Vitest and Vue Test Utils.
- Put component tests under `packages/components/<component>/__tests__/`.
- Prefer focused regression tests for bug fixes.
- Update snapshots only when the rendered output change is intentional.
- When touching shared utilities, hooks, or cross-component behavior, run the relevant focused tests plus a broader check when practical.

## Documentation And API

- Public API changes should include matching docs updates under `docs`.
- When documenting a new API, always add a version tag using the existing docs style, unless the user explicitly asks otherwise. Fetch the latest Element Plus version from the newest GitHub Release tag, strip any leading `v`, then calculate the version tag from that version: increment the patch version for non-breaking changes; increment the minor version and reset the patch version to zero for breaking changes. For example, from `2.10.0`, use `2.10.1` for a non-breaking change and `2.11.0` for a breaking change.
- Keep prop, event, slot, and expose typings in sync with implementation behavior.
- Locale-facing text should go through the existing locale package patterns.

## Git And Review Hygiene

- Do not commit, push, or open pull requests unless explicitly asked.
- Do not revert user changes or unrelated work in the tree.
- If a commit is requested, use the existing conventional commit flow; `pnpm cz` is available.
- Before committing, ensure formatting, lint, typecheck, and test all pass.
- Before finishing, report the commands you ran and any checks you could not run.

## Element Plus llms.txt 官方文档索引

# Element Plus - A Vue 3 based component library

- Element Plus is a Vue 3 based component library for developers, designers and product managers, with a set of high-quality components and rich features for building modern web applications.

## Documentation

- [Affix](https://element-plus.org/en-US/component/affix)
- [Alert](https://element-plus.org/en-US/component/alert)
- [Anchor](https://element-plus.org/en-US/component/anchor)
- [Autocomplete](https://element-plus.org/en-US/component/autocomplete)
- [Avatar](https://element-plus.org/en-US/component/avatar)
- [Backtop](https://element-plus.org/en-US/component/backtop)
- [Badge](https://element-plus.org/en-US/component/badge)
- [Border](https://element-plus.org/en-US/component/border)
- [Breadcrumb](https://element-plus.org/en-US/component/breadcrumb)
- [Button](https://element-plus.org/en-US/component/button)
- [Calendar](https://element-plus.org/en-US/component/calendar)
- [Card](https://element-plus.org/en-US/component/card)
- [Carousel](https://element-plus.org/en-US/component/carousel)
- [Cascader](https://element-plus.org/en-US/component/cascader)
- [Checkbox](https://element-plus.org/en-US/component/checkbox)
- [Collapse](https://element-plus.org/en-US/component/collapse)
- [ColorPickerPanel](https://element-plus.org/en-US/component/color-picker-panel)
- [ColorPicker](https://element-plus.org/en-US/component/color-picker)
- [Color](https://element-plus.org/en-US/component/color)
- [Config Provider](https://element-plus.org/en-US/component/config-provider)
- [Container](https://element-plus.org/en-US/component/container)
- [DatePickerPanel](https://element-plus.org/en-US/component/date-picker-panel)
- [DatePicker](https://element-plus.org/en-US/component/date-picker)
- [DateTimePicker](https://element-plus.org/en-US/component/datetime-picker)
- [Descriptions](https://element-plus.org/en-US/component/descriptions)
- [Dialog](https://element-plus.org/en-US/component/dialog)
- [Divider](https://element-plus.org/en-US/component/divider)
- [Drawer](https://element-plus.org/en-US/component/drawer)
- [Dropdown](https://element-plus.org/en-US/component/dropdown)
- [Empty](https://element-plus.org/en-US/component/empty)
- [Form](https://element-plus.org/en-US/component/form)
- [Icon](https://element-plus.org/en-US/component/icon)
- [Image](https://element-plus.org/en-US/component/image)
- [Infinite Scroll](https://element-plus.org/en-US/component/infinite-scroll)
- [Input Number](https://element-plus.org/en-US/component/input-number)
- [InputOtp](https://element-plus.org/en-US/component/input-otp)
- [InputTag](https://element-plus.org/en-US/component/input-tag)
- [Input](https://element-plus.org/en-US/component/input)
- [Layout](https://element-plus.org/en-US/component/layout)
- [Link](https://element-plus.org/en-US/component/link)
- [Loading](https://element-plus.org/en-US/component/loading)
- [Mention](https://element-plus.org/en-US/component/mention)
- [Menu](https://element-plus.org/en-US/component/menu)
- [Message Box](https://element-plus.org/en-US/component/message-box)
- [Message](https://element-plus.org/en-US/component/message)
- [Notification](https://element-plus.org/en-US/component/notification)
- [Overview](https://element-plus.org/en-US/component/overview)
- [Page Header](https://element-plus.org/en-US/component/page-header)
- [Pagination](https://element-plus.org/en-US/component/pagination)
- [Popconfirm](https://element-plus.org/en-US/component/popconfirm)
- [Popover](https://element-plus.org/en-US/component/popover)
- [Progress](https://element-plus.org/en-US/component/progress)
- [Radio](https://element-plus.org/en-US/component/radio)
- [Rate](https://element-plus.org/en-US/component/rate)
- [Result](https://element-plus.org/en-US/component/result)
- [Scrollbar](https://element-plus.org/en-US/component/scrollbar)
- [Segmented](https://element-plus.org/en-US/component/segmented)
- [Virtualized Select](https://element-plus.org/en-US/component/select-v2)
- [Select](https://element-plus.org/en-US/component/select)
- [Skeleton](https://element-plus.org/en-US/component/skeleton)
- [Slider](https://element-plus.org/en-US/component/slider)
- [Space](https://element-plus.org/en-US/component/space)
- [Splitter](https://element-plus.org/en-US/component/splitter)
- [Statistic](https://element-plus.org/en-US/component/statistic)
- [Steps](https://element-plus.org/en-US/component/steps)
- [Switch](https://element-plus.org/en-US/component/switch)
- [Virtualized Table](https://element-plus.org/en-US/component/table-v2)
- [Table](https://element-plus.org/en-US/component/table)
- [Tabs](https://element-plus.org/en-US/component/tabs)
- [Tag](https://element-plus.org/en-US/component/tag)
- [Text](https://element-plus.org/en-US/component/text)
- [TimePicker](https://element-plus.org/en-US/component/time-picker)
- [TimeSelect](https://element-plus.org/en-US/component/time-select)
- [Timeline](https://element-plus.org/en-US/component/timeline)
- [Tooltip](https://element-plus.org/en-US/component/tooltip)
- [Tour](https://element-plus.org/en-US/component/tour)
- [Transfer](https://element-plus.org/en-US/component/transfer)
- [TreeSelect](https://element-plus.org/en-US/component/tree-select)
- [Tree V2 virtualized tree](https://element-plus.org/en-US/component/tree-v2)
- [Tree](https://element-plus.org/en-US/component/tree)
- [Typography](https://element-plus.org/en-US/component/typography)
- [Upload](https://element-plus.org/en-US/component/upload)
- [Watermark](https://element-plus.org/en-US/component/watermark)
- [Changelog](https://element-plus.org/en-US/guide/changelog)
- [Commit Examples](https://element-plus.org/en-US/guide/commit-examples)
- [Custom Defaults](https://element-plus.org/en-US/guide/custom-defaults)
- [Dark Mode](https://element-plus.org/en-US/guide/dark-mode)
- [Design Disciplines](https://element-plus.org/en-US/guide/design)
- [Development FAQ](https://element-plus.org/en-US/guide/dev-faq)
- [Local Development](https://element-plus.org/en-US/guide/dev-guide)
- [Internationalization](https://element-plus.org/en-US/guide/i18n)
- [Installation](https://element-plus.org/en-US/guide/installation)
- [Migration](https://element-plus.org/en-US/guide/migration)
- [Custom namespace](https://element-plus.org/en-US/guide/namespace)
- [Navigation](https://element-plus.org/en-US/guide/nav)
- [Quick Start](https://element-plus.org/en-US/guide/quickstart)
- [Server-Side Rendering (SSR)](https://element-plus.org/en-US/guide/ssr)
- [Custom theme](https://element-plus.org/en-US/guide/theming)
- [Built-in Transition](https://element-plus.org/en-US/guide/transitions)
- [Translation](https://element-plus.org/en-US/guide/translation)

## Element Plus llms-full.txt 全站文档单文件聚合

---
Title: Affix
URL: https://element-plus.org/en-US/component/affix
---

# Affix

Fix the element to a specific visible area.

## Basic Usage

Affix is fixed at the top of the page by default.

## Target Container

You can set `target` attribute to keep the affix in the container at all times. It will be hidden if out of range.

## Fixed Position

The affix component provides two fixed positions: `top` and `bottom`.

## API

### Attributes

| Name                 | Description                                                                                    | Type                            | Default |
| -------------------- | ---------------------------------------------------------------------------------------------- | ------------------------------- | ------- |
| offset               | offset distance                                                                                | ^[number]                       | 0       |
| position             | position of affix                                                                              | ^[enum]`'top' \| 'bottom'`      | top     |
| target               | target container (CSS selector)                                                                | ^[string]                       | —       |
| z-index              | `z-index` of affix                                                                             | ^[number]                       | 100     |
| teleported ^(2.13.0) | whether affix element is teleported, if `true` it will be teleported to where `append-to` sets | ^[boolean]                      | false   |
| append-to ^(2.13.0)  | which element the affix element appends to                                                     | ^[CSSSelector] / ^[HTMLElement] | body    |

## Vue Examples

### basic.vue
```vue
<template>
  <el-affix :offset="120">
    <el-button type="primary">Offset top 120px</el-button>
  </el-affix>
</template>
```

---
Title: Alert
URL: https://element-plus.org/en-US/component/alert
---

# Alert

Displays important alert messages.

## Alert API

### Attributes

| Name        | Description                              | Type                                                                       | Default |
| ----------- | ---------------------------------------- | -------------------------------------------------------------------------- | ------- |
| title       | alert title.                             | ^[string]                                                                  | —       |
| type        | alert type.                              | ^[enum]`'primary' (2.9.11) \| 'success' \| 'warning' \| 'info' \| 'error'` | info    |
| description | descriptive text.                        | ^[string]                                                                  | —       |
| closable    | whether alert can be dismissed.          | ^[boolean]                                                                 | true    |
| center      | whether content is placed in the center. | ^[boolean]                                                                 | false   |
| close-text  | customized close button text.            | ^[string]                                                                  | —       |
| show-icon   | whether a type icon is displayed.        | ^[boolean]                                                                 | false   |
| effect      | theme style.                             | ^[enum]`'light' \| 'dark'`                                                 | light   |

[后续为 Anchor/Autocomplete/Avatar/.../Watermark 及全部 guide 页的同等完整 API+示例聚合，全文件达数百 KB，本条目仅录文件头核心结构段]
