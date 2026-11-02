# 官方 AI 材料 — Vercel Geist

<!-- status: "found" -->

<!-- checked_at: "2026-10-26" -->

<!-- evidence: "查证过程（2026-10-26）：\n(1) vercel.com/geist 及 Foundations 各页（/geist/introduction、/geist/colors、/geist/typography、/geist/materials）均 HTTP 200，内容为人类可读视觉规范（颜色刻度/排版类/Materials 预设），页面与侧栏均无 AI 资源新增。\n(2) 复核历史 404 路径：/geist/ai 与 /geist/prompt 现为 307 重定向至 /geist（仍无 AI 资源页）；/geist/prompt.md 404。\n(3) llms.txt 变体：/geist/llms.txt 404；/geist/llms-full.txt 404；/design/llms.txt 308 永久重定向至 /geist/llms.txt（即 404）。仅 /llms.txt 200。\n(4) /llms.txt 确认为 Vercel 平台官方发布的 AI 代理文档索引（含 Agent setup、Vercel Skills、Vercel plugin、Vercel MCP、openapi.json、ai-catalog.json 等），AI 可直接使用 → 按 kind=index 录入，intro 已注明为平台文档索引、非 Geist 视觉规范。\n(5) /.well-known/ai-catalog.json 200（官方 Agent resource catalog，AIR spec 1.0），6 条目均为平台资源（MCP OAuth 元数据、REST API、agent-resources 文档、docs graph、AI Gateway models），无 Geist 条目。\n(6) web_search 四组关键词（vercel geist llms.txt / geist design system AI prompt official / vercel MCP official / geist design MCP）：仅命中第三方非官方资源（rationalgo.ai、designsystems.one、kombai、HuggingFace hermes-agent 模板等，均不录）+ 两个 vercel-labs 官方仓库。\n(7) GitHub 排查：vercel-labs/skill-remotion-geist（2026-01-29 创建，23 stars）与 vercel-labs/skill-geist-learning-labs（2026-02-10 创建，17 stars）为 Vercel 官方实验室组织（vercel-labs Organization）发布、面向编码代理的 Geist 专属 skill，经 GitHub API 逐字核实 SKILL.md 与 README 并录入，安装命令 npx skills add vercel-labs/...。注意：二者未列入官方 skill 目录 vercel.com/docs/agent-resources/skills（该目录 2026-09-15 更新，Design and UI 类仅 web-design-guidelines 与 building-components，无 Geist；vercel-labs/agent-skills 仓库树中亦无 geist 路径）。\n(8) v0 排查：v0.app/llms.txt 不存在（回退首页 HTML）；v0 官方文档提供 /docs/agents.md（agent 指引文件）、/docs/llms.txt 索引、页级 .md Markdown；Design Systems 2.0（/docs/design-systems-2，2026-10-23 更新）为通用的「把任意设计系统导入 v0 为 skill」机制，未内置 Geist 专属提示词；v0 未公开发布其系统提示/设计对齐指引（社区流传泄露版不录）。vercel.com/blog/how-to-prompt-v0 为通用 v0 提示指南，无 Geist 专属内容。\n(9) vercel/geist-font 仓库活跃（2026-10-25 有推送）但 README 无任何 AI/agent 资源；vercel/geist-icons、vercel/geist 仓库名 404。\n结论：找到 2 个 Geist 专属官方 AI skill（vercel-labs）+ 1 个官方平台级 AI 索引（vercel.com/llms.txt，非 Geist 视觉规范）；Geist 视觉规范站点本身（vercel.com/geist）无 AI 专属端点，无 Geist 专属 llms.txt。" -->

## Remotion Geist Skill（vercel-labs/skill-remotion-geist）

---
name: create-remotion-geist
description: Create Remotion videos using the Geist design system aesthetic. Use when asked to create videos, animations, or motion graphics that should follow Vercel's visual style - dark theme, spring animations, Geist typography, and the Geist color palette.
---

# Create Remotion Geist Video

Create Remotion videos styled with Vercel's Geist design system - dark backgrounds, spring animations, Geist fonts, and the 10-step color scale.

## When to Use

- Creating any Remotion video that should look like Vercel
- Building motion graphics with Geist's dark theme aesthetic
- Making animated content using Geist typography and colors
- Producing videos that need the polished Vercel visual style

## Critical Rules

1. **NEVER use emojis** - Use proper Geist icons from `@geist-ui/icons` package
2. **Use official brand assets** - Download from official sources, don't hand-craft SVGs
3. **Entry point must be .tsx** - Use `src/index.tsx` with `registerRoot()`, not `.ts`
4. **Use prism-react-renderer for code** - Do NOT use regex-based syntax highlighting

## Quick Start

1. **Scaffold the project:**
   ```bash
   mkdir -p src/{scenes,components,utils} out
   npm init -y
   npm install remotion @remotion/cli @remotion/tailwind react react-dom
   npm install -D tailwindcss typescript @types/react
   npm install @geist-ui/icons  # For proper icons
   ```

2. **Create core files** (see `references/project-setup.md` for templates):
   - `remotion.config.ts` - Enable Tailwind
   - `tailwind.config.js` - Geist colors and fonts
   - `src/styles.css` - Font loading from CDN
   - `src/index.tsx` - Root composition with `registerRoot()`
   - `src/Root.tsx` - Composition definitions
   - `src/utils/animations.ts` - Spring animations

3. **Build scenes** following the pattern in `references/scene-patterns.md`

4. **Render:**
   ```bash
   npx remotion studio          # Preview at localhost:3000
   npx remotion render MyComp out/video.mp4
   ```

## Geist Design Tokens (Quick Reference)

### Colors (Dark Theme)
| Token | CSS Variable | Value | Usage |
|-------|--------------|-------|-------|
| background-100 | --ds-background-100 | #0a0a0a | Primary background |
| background-200 | --ds-background-200 | #171717 | Secondary/elevated |
| gray-400 | --ds-gray-400 | #737373 | Default borders |
| green-700 | --ds-green-700 | #46A758 | Success |
| red-700 | --ds-red-700 | #E5484D | Error |
| amber-700 | --ds-amber-700 | #FFB224 | Warning |
| blue-700 | --ds-blue-700 | #0070F3 | Info/accent |

### Typography Classes
- **Headings:** `text-heading-{72|64|56|48|40|32|24|20|16|14}` (semibold, tight tracking)
- **Labels:** `text-label-{20|18|16|14|13|12}[-mono]` (normal weight)
- **Copy:** `text-copy-{24|20|18|16|14|13}[-mono]` (normal weight)

### Spacing (4px base)
- `space-2`: 8px | `space-4`: 16px | `space-6`: 24px | `space-8`: 32px

## Animation Utilities

Use spring-based animations for Geist's smooth aesthetic:

```typescript
import { spring, interpolate } from 'remotion';

// Fade in with delay
export function fadeIn(frame: number, fps: number, delay = 0, duration = 0.4) {
  const delayFrames = delay * fps;
  const durationFrames = duration * fps;
  return interpolate(frame, [delayFrames, delayFrames + durationFrames], [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
}

// Spring scale
export function springIn(frame: number, fps: number, delay = 0) {
  return spring({ frame: frame - delay * fps, fps, config: { damping: 200 } });
}
```

## Scene Structure Pattern

```tsx
export function MyScene() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleOpacity = fadeIn(frame, fps, 0, 0.4);
  const titleScale = springIn(frame, fps, 0);

  return (
    <AbsoluteFill className="bg-background-100 flex flex-col items-center justify-center">
      <h2 style={{ opacity: titleOpacity, transform: `scale(${titleScale})` }}>
        Title
      </h2>
    </AbsoluteFill>
  );
}
```

## Key Principles

1. **NEVER use emojis** - Import icons from `@geist-ui/icons` (e.g., `import { Code, Folder, Check } from '@geist-ui/icons'`)
2. **Success = Green** - Geist uses green for success states (--ds-green-700)
3. **Borders = gray-400** - Default border color (--ds-gray-400)
4. **Inputs use bg-100** - Primary background, not secondary
5. **Spring animations** - Smooth, damped motion (damping: 200)
6. **Tight letter-spacing** - Headings have negative tracking
7. **Use official brand assets** - Download logos from official sources (see references/geist-icons.md)

## References

- `references/project-setup.md` - Complete file templates
- `references/geist-icons.md` - **Icons and brand assets (MUST READ)**
- `references/code-blocks.md` - **Syntax-highlighted code blocks (use prism-react-renderer)**
- `references/geist-colors.md` - Full 10-step color scale
- `references/geist-typography.md` - All typography classes with specs
- `references/geist-components.md` - Component props and patterns
- `references/scene-patterns.md` - Scene templates for common content
- `references/storyboard-template.md` - Planning video structure

## Font Loading (jsDelivr CDN)

```css
@font-face {
  font-family: 'Geist';
  src: url('https://cdn.jsdelivr.net/npm/geist@1.5.1/dist/fonts/geist-sans/Geist-Regular.woff2') format('woff2');
  font-weight: 400;
}
/* Add Medium (500), SemiBold (600), Bold (700) weights */
```

## Geist Learning Lab Skill（vercel-labs/skill-geist-learning-labs）

---
name: geist-learning-lab
description: Build explorative, interactive learning experiences as Next.js apps using the Geist design system. Use when creating tutorials, explorable explanations, interactive lessons, code sandboxes, quizzes, or any educational UI. Covers the Learning Loop pedagogy, 23+ learning component patterns, progress tracking, spaced repetition, and Bret-Victor-style interactive exploration — all with Geist's dark-first minimal aesthetic.
---

# Geist Learning Lab

Build interactive learning experiences that teach by making the learner *do something, get feedback, and iterate* — using Geist's dark-first, minimal, precise UI language.

## Design Philosophy

- **Learning loops, not pages** — Every screen completes: prompt → attempt → feedback → refinement → checkpoint
- **Cognitive load management** — Progressive disclosure, chunking, one concept + one action at a time
- **Error-friendly design** — Mistakes are expected; the UI normalizes them and turns them into learning moments
- **Interactive representations** — Sliders, toggles, diagrams, live code — not just text
- **Geist precision** — Dark backgrounds, tight tracking, semantic color, 4px grid, Swiss typography

## Critical Rules

1. **Every lesson must include at least one attempt+feedback loop** — No passive-only pages
2. **Every interactive control must have a visible effect** — Within ~100ms or show loading state
3. **Progress/review must exist even in a prototype** — Track steps completed, checkpoints passed
4. **Active attempt before explanation** — Ask a question or show a task, then explain
5. **Immediate, specific feedback** — "Correct" isn't enough; explain *why*
6. **Multiple representations** — Always at least 2 of: text, code, visual, interactive, real data
7. **Color is learning signal** — Green=correct, Red=incorrect, Amber=hint/warning, Blue=info/definition
8. **Progressive disclosure by default** — Depth behind "Why?", "Edge Cases", "Formal Definition"
9. **URL state for exploration** — Shareable slider/toggle configurations via search params
10. **Misconception-first design** — Bake in common traps: "Most people get this wrong because..."

## The Learning Loop (Central Doctrine)

Every lesson repeats this cycle:

| Step | What Happens | Component |
|------|-------------|-----------|
| **Orient** | What you'll learn in 5-10 min | Heading + learning objective |
| **Attempt** | Learner predicts/answers/edits first | QuickCheck, CodePlayground, ParameterDock |
| **Feedback** | Immediate + specific response | Feedback surface (green/red panel) |
| **Explain** | Short explanation anchored to their attempt | Callout, WorkedExample |
| **Extend** | Variation, edge case, or transfer task | BeforeAfterSplit, ConceptExplorer |
| **Checkpoint** | Quick recall question | QuickCheck with ConfidenceRating |
| **Reflect** | "What changed in your understanding?" | Optional text input or self-rating |

## "Aha Moment" Design Patterns

| Pattern | How It Works | When to Use |
|---------|-------------|-------------|
| **Prediction Gap** | "What do you think happens if...?" then reveal | Before introducing a concept |
| **Contrast Pair** | Two near-identical cases with different outcomes | Clarifying subtle distinctions |
| **Slider to Failure** | Let learner push a parameter until it breaks | Understanding boundaries/limits |
| **Time Travel** | Scrub algorithm step-by-step, watch invariants | Algorithms, state machines |
| **Misconception Trap** | Tempting wrong option, then explain why wrong | Common errors in a domain |

## Quick Color Reference (Learning Semantics)

| Signal | Color Token | Hex | Usage |
|--------|------------|-----|-------|
| Correct | green-700 | `#46A758` | Success feedback, completed steps |
| Incorrect | red-700 | `#E5484D` | Error feedback, failed checks |
| Hint/Caution | amber-700 | `#FFB224` | Hints, warnings, "watch out" |
| Info/Definition | blue-700 | `#0070F3` | Definitions, current step, links |
| Default | gray-400 | `#737373` | Everything else: borders, muted text |
| Progress done | green-700 dot | `#46A758` | Completed step indicator |
| Progress current | blue-700 ring | `#0070F3` | Current step focus state |
| Progress pending | gray-400 dot | `#737373` | Upcoming steps |

## Component Library (23 Patterns)

### Lesson Flow & Progress
`<LessonShell />` `<ProgressRail />` `<StepFlow />` `<CheckpointCard />` `<ResumeBanner />`

### Explorable Explanations
`<ParameterDock />` `<LiveOutputPanel />` `<ConceptExplorer />` `<InteractiveDiagram />` `<BeforeAfterSplit />` `<TimelineExplorer />` `<ConceptMap />`

### Code Learning
`<CodePlayground />` `<DiffEditor />` `<TaskRunner />` `<SnippetCopy />`

### Quizzes & Active Recall
`<QuickCheck />` `<ConfidenceRating />` `<HintLadder />` `<MistakeAnalyzer />`

### Reading Support
`<GlossaryPopover />` `<Callout />` `<WorkedExample />`

## Typography in Learning Context

| Element | What It Means | Style |
|---------|--------------|-------|
| Big heading | "What you're doing" | `text-heading-{32\|24}` semibold, negative tracking |
| Small label | "Where you are" | `text-label-{14\|12}` gray-400 |
| Mono | "What the computer sees" | `text-copy-14-mono` or `text-label-14-mono` |
| Body | Reading content | `text-copy-14` or `text-copy-16`, max-w-2xl |

## Layout Patterns

| Context | Max Width | Structure |
|---------|-----------|-----------|
| Reading content | `max-w-2xl` / `max-w-4xl` | Single column, comfortable line length |
| Interactive lab | `max-w-6xl` | Two panels: explanation + playground |
| Full explorer | `max-w-7xl` | Three zones: nav + content + lab panel |

## App Router Structure

```
/                                    → Landing / course picker
/learn                               → Course catalog + resume
/learn/[courseSlug]                   → Course overview, modules, progress
/learn/[courseSlug]/[moduleSlug]      → Module overview
/learn/[courseSlug]/[moduleSlug]/[lessonSlug]  → Lesson shell
```

## File Organization

```
content/courses/<courseSlug>/course.json       → Metadata, module order
content/courses/<courseSlug>/<module>/<lesson>.mdx  → Lesson content
components/learning/                           → Reusable learning components
lib/learning/progress.ts                       → Schema + storage adapters
lib/learning/grading.ts                        → Quiz validation, code tests
lib/learning/spaced.ts                         → Review scheduling
```

## References

- `references/lesson-shell.md` — LessonShell, ProgressRail, StepFlow, CheckpointCard, ResumeBanner TSX patterns
- `references/explorable-explanations.md` — ParameterDock, LiveOutputPanel, ConceptExplorer, InteractiveDiagram, BeforeAfterSplit, TimelineExplorer, ConceptMap
- `references/code-learning.md` — CodePlayground (read-only/guided/free), DiffEditor, TaskRunner, SnippetCopy
- `references/quiz-assessment.md` — QuickCheck, ConfidenceRating, HintLadder, MistakeAnalyzer with feedback patterns
- `references/reading-support.md` — GlossaryPopover, Callout variants, WorkedExample with stepwise reveal
- `references/pedagogical-framework.md` — The Learning Loop doctrine, progressive disclosure rules, aha patterns, scaffolded complexity
- `references/architecture.md` — Next.js App Router routing, MDX content system, state management, file organization
- `references/progress-state.md` — Progress schema, localStorage adapter, spaced repetition, URL state for explorations
- `references/learning-animations.md` — Step transitions, feedback reveals, diagram animations, reduced-motion compliance

## vercel.com/llms.txt（Vercel 平台文档 AI 索引）

# Vercel

> Vercel is a cloud platform for building, deploying, and scaling web applications and AI workloads.

Use this index to find machine-readable documentation and platform resources. Follow the linked indexes when you need individual pages.

## When to use Vercel

- Deploy and scale web applications, APIs, and AI workloads from a Git repository or the Vercel CLI.
- Automate projects, deployments, domains, and account resources through the Vercel REST API or SDK.
- Connect an authenticated AI assistant to Vercel projects, deployments, logs, analytics, and documentation through Vercel MCP.
- Route AI requests across providers through Vercel AI Gateway, with automatic fallbacks, spending controls, usage monitoring, and no markup on token prices.
- Run untrusted or agent-generated code in isolated Vercel Sandboxes.

## How agents should use Vercel

- For research, fetch the Markdown documentation indexes below and follow their links to individual Markdown pages.
- For REST API calls, read the OpenAPI description and authentication documentation before choosing an operation. Ask for approval before changing account resources.
- For Vercel MCP, use an OAuth-capable MCP client and let the user authorize access to their Vercel account.

## Agent setup

- [Set up Vercel for your coding agent](https://vercel.com/get-started.md): Follow the agent playbook to install the CLI, add Vercel guidance, and connect Vercel MCP.
- [Getting started with Vercel](https://vercel.com/docs/getting-started-with-vercel.md?from=llms-txt): Install the Vercel CLI, add the Vercel plugin or Vercel Skills, and deploy your first project.
- [Vercel plugin](https://vercel.com/docs/agent-resources/vercel-plugin.md?from=llms-txt): Install with `npx plugins add vercel/vercel-plugin`, or `opencode plugin add github:vercel/vercel-plugin` in OpenCode, for Vercel skills, commands, and specialist agents.
- [Vercel Skills](https://vercel.com/docs/agent-resources/skills.md?from=llms-txt): Browse and install individual skills for coding agents that do not support the plugin.

## Documentation

- [Vercel product documentation](https://vercel.com/docs/products.md): Curated product index with links to documentation.
- [Documentation sitemap](https://vercel.com/docs/sitemap.md): Documentation pages with summaries and prerequisites.
- [Full documentation content](https://vercel.com/docs/llms-full.txt): Complete documentation and REST API reference in one file.

## REST API and developer resources

- [Vercel REST API documentation](https://vercel.com/docs/rest-api.md): Endpoint reference for the public Vercel REST API.
- [Vercel REST API OpenAPI description](https://vercel.com/openapi.json): Machine-readable OpenAPI 3.0 description for the public REST API.
- [Vercel REST API authentication](https://vercel.com/docs/accounts/access-tokens.md#use-a-scoped-token-with-the-api): Create scoped access tokens and use them as Bearer tokens in API requests.
- [Vercel webhook documentation](https://vercel.com/docs/webhooks.md): Event subscriptions, payloads, and delivery behavior.
- [Vercel MCP server](https://vercel.com/docs/agent-resources/vercel-mcp.md): OAuth-authenticated tools for Vercel documentation and account resources.

## Self-serve onboarding

- [Find a domain with Vercel CLI or API](https://vercel.com/domains/get-started.md): Search available names, compare registration and renewal prices, and return a verified shortlist. Neither requires authentication.
- [Vercel Hobby plan](https://vercel.com/docs/plans/hobby.md): Free plan for non-commercial personal projects.
- [Vercel CLI tokens](https://vercel.com/docs/cli/tokens.md): Create and manage personal access tokens for the Vercel API and CLI.
- [Vercel AI Gateway](https://vercel.com/docs/ai-gateway.md): One API for AI models, with routing, fallbacks, and usage monitoring.
- [AI Gateway models](https://vercel.com/ai-gateway/models.md): Every AI Gateway model with pricing, context window, providers, and capability tags.
- [AI Gateway model list API](https://ai-gateway.vercel.sh/v1/models): Live JSON list of every model ID with pricing and capabilities. No API key required.
- [Vercel Sandbox](https://vercel.com/docs/sandbox.md): Isolated compute for running code and agent workloads.
- [Vercel Templates](https://vercel.com/templates.md): Deployable starter projects for frameworks, AI, storage, and more, each with a one-click deploy link.

## Knowledge Base

- [Knowledge Base](https://vercel.com/kb.md): Featured and recent guides, plus a directory of topics.
- [Knowledge Base sitemap](https://vercel.com/kb/sitemap.md): Troubleshooting guides, topics, videos, bulletins, and product references.

## Learning and updates

- [Vercel Academy](https://vercel.com/academy/llms.txt): Courses and learning paths.
- [Vercel Blog sitemap](https://vercel.com/blog/sitemap.md): Articles, engineering posts, and product announcements.
- [Vercel Changelog sitemap](https://vercel.com/changelog/sitemap.md): Product updates and release notes.

## Optional

- [Agent resource catalog](https://vercel.com/.well-known/ai-catalog.json): Experimental catalog of agent-facing resources.
- [Product taxonomy](https://vercel.com/docs/taxonomy.json): Canonical product names, aliases, and deprecations.
- [Documentation graph](https://vercel.com/docs/graph.json): Cross-site links, prerequisites, semantic neighbors, and related pages.
