# 官方 AI 材料 — Fluent 设计

<!-- status: "found" -->

<!-- checked_at: "2026-10-26" -->

<!-- evidence: "查证过程（2026-10-26，全部 URL 均实际访问核实）：\n【fluent2.microsoft.design】(1) /llms.txt 返回 HTTP 200 但内容为站点 404 页（\"We couldn't load that page\"），即该站不提供 llms.txt。(2) /robots.txt 200，允许全部并给出 sitemap-index.xml；据此取得 sitemap-0.xml（200），完整枚举全站 120+ 页面：发现官方 Content Engineering 板块共 14 页（system-prompt-engineering、define-prompts-for-complex-tasks、define-system-level-behavior、define-tone-and-context-behavior、build-a-prompt-set-and-assertions-for-an-eval、evaluating-output-quality 等 prompt/eval 方法论页），以及 /responsible-AI/、/ai-harm/、/copilot-errors/、/components/web/react/ai/*（ChatInput/ChatOutput/PromptStarters 等 AI 组件 usage 页）。(3) 首页与 /content-engineering/ 索引页正文抓取仅返回导航壳（站点客户端渲染、历史已知抓取不完整，本轮如实复现）；/content-engineering/system-prompt-engineering/ 与 /content-engineering/define-prompts-for-complex-tasks/ 抓到正文前半部分（已录为 entry，truncated=true），截断点为抓取工具原文截断处。\n【learn.microsoft.com】(4) /en-us/windows/apps/design/ 索引页核实：design 各页（layout/signature-experiences/color 等）本轮无 AI/prompt 内容新增，AI 内容集中在 tutorials 下新增的官方四页教程 \"AI-assisted WinUI tutorial\"（plan 2026-08-31、data 2026-09-08、interface 2026-08-31、verify 2026-09-10 更新，含逐字可复制 prompt，四页全部抓取成功并录为 entry）；教程系列无索引页（/winui-ai-assisted/ 404，为系列相对链接结构）。(5) /en-us/agents/design-guidelines/human-centered-design（2026-05-21 更新）200，全文抓取，官方以 Fluent UI 为 agent 设计基础的指南，已录 entry。\n【GitHub microsoft/fluentui】(6) /raw .github/copilot-instructions.md 于 master 与 main 均 404（该仓库无根级 copilot-instructions.md）。(7) 经 GitHub Contents API 核实 .github/ 下存在 instructions/ 与 skills/ 目录：instructions/copilot.instructions.md（16217B）、instructions/dependabot-security-fixes.instructions.md（4630B，安全修复流程，未录）、skills/fluentui-cli/SKILL.md（4236B）、skills/verify-v8-v9-migration-docs/SKILL.md（16710B），前三者全文抓取成功录为 entry。\n【GitHub microsoft/fluentui-blazor】(8) 经 GitHub Contents API 核实 .github/copilot-instructions.md（1255B）与 .github/skills/csharp-naming-conventions/SKILL.md（4353B）存在；raw.githubusercontent.com 当日网络不稳定（多次 fetch failed/超时），两文件改经 Contents API base64 解码获得全文（解码稿已录 entry）。(9) src/Tools/McpServer/README.md（dev-v5 分支）200 全文抓取：官方 Fluent UI Blazor MCP Server，配套 NuGet 包 Microsoft.FluentUI.AspNetCore.McpServer（packages.nuget.org 有 5.0.0-rc.1-26049.2 页面），为微软官方发布的 Fluent 专用 MCP 服务器，已录 entry。搜索结果中的旧路径 examples/Demo/.../GetStarted/Mcp/Installation.md 在 main 分支已 404，故以 dev-v5 的 README 为准。\n【MCP 与其他】(10) 多轮 web_search（\"Fluent UI MCP official\"、\"microsoft fluent llms.txt\"、\"github microsoft fluentui copilot instructions\"、\"Microsoft Fluent official AI prompt\" 等）交叉核实：微软官方发布的 Fluent 设计系统 MCP 仅上述 fluentui-blazor McpServer 一个；未发现微软官方 Fluent Figma MCP、Fluent 官方 llms.txt 或其他官方端点。(11) 搜索命中的 explainx.ai DESIGN.md、oh-my-design-cli、state-of-ai-in-design-systems.netlify.app、larapilot sources.md、Intercom FluentHQ 等均为第三方社区产物，按判定线一律不录。" -->

## Skill: fluentui-cli（@fluentui/cli 开发指南）

---
name: fluentui-cli
description: 'Guides working with @fluentui/cli — the internal Fluent UI command-line tool. Use when asked to add a new CLI command, modify an existing command, understand CLI architecture, debug CLI issues, or work with the CLI build/test workflow. Covers: architecture overview, yargs conventions, lazy-loading pattern, testing, and available Nx generators.'
---

# `@fluentui/cli`

The `@fluentui/cli` package (`tools/cli/`) is the internal Fluent UI command-line tool built with **yargs**. It uses a modular, lazy-loading architecture where each command lives in its own directory and is only loaded at runtime when invoked.

## Architecture

### File Structure

```
tools/cli/
├── bin/fluentui-cli.js              # Node entry point (requires compiled output)
├── src/
│   ├── cli.ts                       # Main yargs setup, registers all commands
│   ├── index.ts                     # Public API re-exports
│   ├── utils/
│   │   ├── index.ts                 # Barrel exports
│   │   └── types.ts                 # Shared CommandHandler type
│   └── commands/
│       ├── metadata/                # API metadata command
│       │   ├── index.ts             # CommandModule definition
│       │   ├── handler.ts           # Lazy-loaded handler
│       │   └── impl/                # Parsing and formatting
│       └── report/                  # Reporting command group
│           ├── index.ts             # Registers report subcommands
│           ├── commands/            # info and usage definitions
│           └── impl/                # Lazy-loaded report implementations
```

### Lazy Loading Pattern

Command definitions (name, description, options builder) are eagerly imported — they are lightweight. The actual handler logic is **lazy-loaded via dynamic `import()`** only when the command is invoked:

```typescript
// index.ts — always loaded (lightweight)
handler: async argv => {
  // handler.ts only loaded when this specific command runs
  const { handler } = await import('./handler');
  return handler(argv);
},
```

This keeps command implementations out of the startup path until the selected command runs.

### CommandHandler Type

All handlers use the shared `CommandHandler<T>` type from `src/utils/types.ts`:

```typescript
import type { ArgumentsCamelCase } from 'yargs';

export type CommandHandler<T = {}> = (argv: ArgumentsCamelCase<T>) => Promise<void>;
```

### Command Registration in cli.ts

Each command is imported and registered in `tools/cli/src/cli.ts`:

```typescript
import yargs from 'yargs';
import reportCommand from './commands/report';
import metadataCommand from './commands/metadata';

export async function main(argv: string[]): Promise<void> {
  await yargs(argv)
    .scriptName('fluentui-cli')
    .usage('$0 <command> [options]')
    .command(reportCommand)
    .command(metadataCommand)
    .demandCommand(1, 'You need to specify a command to run.')
    .help()
    .strict()
    .parse();
}
```

## Build & Test

```sh
# Build the CLI
yarn nx run cli:build

# Run tests
yarn nx run cli:test

# Test --help output
node tools/cli/bin/fluentui-cli.js --help
node tools/cli/bin/fluentui-cli.js <command-name> --help
```

## Conventions

- **Always use the Nx generator** to scaffold new commands — do not create command files manually. See the [adding commands](references/adding-commands.md) reference.
- Place shared utilities in `tools/cli/src/utils/` and export through the barrel file.
- Every command must support `--help` (handled by yargs `.help()` in the builder).
- Handler files must export a named `handler` constant typed with `CommandHandler<T>`.
- Tests live adjacent to handlers as `handler.spec.ts`.

## Common Patterns

### Subcommands (nested commands)

If a command needs subcommands, use yargs nested command pattern in the builder:

```typescript
builder: yargs =>
  yargs
    .command('summary', 'Generate a summary', subBuilder => subBuilder, summaryHandler)
    .command('details', 'Generate detailed output', subBuilder => subBuilder, detailsHandler)
    .demandCommand(1)
    .help(),
```

## Skill: verify-v8-v9-migration-docs（v8→v9 迁移文档生成与隐藏评测验证）

---
name: verify-v8-v9-migration-docs
description: >-
  Generate, audit, and verify Fluent UI v8-to-v9 component migration guides.
  Use when asked to inventory v8 components, inspect their v8 and v9 source,
  produce missing per-component documentation, prove the guides are accurate
  or exhaustive with sealed migrations, classify documentation gaps versus
  agent mistakes, or publish a verification matrix.
---

# Generate and verify v8-to-v9 migration documentation

Build and prove the documentation in three stages:

1. Inventory every public v8 component and determine its v9 destination.
2. Inspect authoritative v8 and v9 source, then create or correct the
   per-component migration guide.
3. Give a migration agent only one v8 microcase and its relevant guide, then
   evaluate the generated v9 code against a hidden source-derived checklist.

Keep manifests, generated migrations, evaluation ledgers, and runner artifacts
outside the Fluent UI checkout. Only documentation and skill corrections belong
in the documentation pull request.

## Completion standard

Do not describe the documentation as exhaustive until:

- every public v8 component has a reviewed migration disposition;
- every supported mapping has a guide, or a deliberate umbrella-guide entry;
- generated guides are indexed and structurally consistent;
- every component guide has exactly one focused scenario;
- every focused run launches, builds, lints, and passes the isolation audit;
- every documentation-attributable finding has been corrected and rerun;
- the final ledger has zero `DOC_GAP`;
- structural documentation tests and `git diff --check` pass;
- existing multi-component scenarios still provide integration coverage.

An `AGENT_MISS` does not by itself make a guide incomplete. Report it
transparently, but change the guide only when its instruction is missing,
incorrect, or materially ambiguous.

## 1. Establish scope

Identify:

- the documentation checkout and pull-request branch;
- the directory containing the v8-to-v9 component guides;
- authoritative v8 and v9 implementation and type sources;
- the standard v9 application template used for generated code;
- existing multi-component migration scenarios;
- the targeted guide test command;
- the fork remote and pull request.

Enumerate guide paths dynamically. Compare the mapping or index document with
the guide files on disk, and fail on missing, duplicate, or unindexed guides.
The first complete verification used 53 focused guides and 14 integration
scenarios, but do not hardcode those counts after the guide set changes.

Record the initial worktree status. Never use broad restore or checkout
commands while an audit contains intentional uncommitted corrections.

## 2. Inventory v8 components and map destinations

Build a coverage ledger from public exports, not from the existing guide list.
The ledger must contain one row per public v8 component with:

- v8 component and package/import path;
- v8 source, type, style, test, and story locations;
- v9 replacement component or composition;
- destination package and import path;
- mapping kind;
- guide path;
- evidence and review status.

Use these mapping kinds:

| Kind            | Meaning                                                                        |
| --------------- | ------------------------------------------------------------------------------ |
| `direct`        | The component and core behavior have a v9 replacement.                         |
| `renamed`       | The destination component has a different name.                                |
| `decomposed`    | One v8 component becomes several v9 primitives.                                |
| `composed`      | Product-owned composition is required to preserve behavior.                    |
| `compat`        | The supported destination is a v9 compatibility package.                       |
| `shim`          | A migration shim is intentionally recommended as an intermediate step.         |
| `no-equivalent` | V9 has no supported equivalent; document alternatives and limitations.         |
| `umbrella`      | The component is fully covered by another guide; record that guide explicitly. |

Do not silently omit deprecated, specialized, or package-specific components.
Give each one a disposition, even when the result is `no-equivalent` or
`umbrella`. Keep internal implementation helpers out of the public inventory.

Cross-check the ledger against:

- v8 package barrel exports and component directories;
- existing component mapping/index documents;
- v9 root exports, subpackages, compat packages, and migration shims;
- all migration guide files.

Fail coverage validation on duplicate components, missing dispositions, broken
guide paths, or guides that have no inventory row.

## 3. Research each v8/v9 component pair

For the v8 side, inspect:

- public prop and enum types;
- default values in base/state hooks and tests;
- callback argument shapes and controlled-state behavior;
- rendered markup, roles, focus zones, keyboard handlers, and announcements;
- style functions, size tables, breakpoints, and visual-state defaults;
- stories and tests that demonstrate supported behavior;
- imperative refs and helper utilities.

For the v9 side, inspect:

- the actual exported package and component API;
- slot structure and declarative composition;
- default props, state hooks, event-data types, and controlled patterns;
- keyboard, Tabster, focus restoration, positioning, and dismissal contracts;
- ARIA behavior and native element semantics;
- design-token, `makeStyles`, size, layout, and responsive behavior;
- compat or shim behavior and known limitations;
- stories and tests for the proposed replacement.

Trace behavior to implementation source when types or stories are ambiguous.
Do not infer defaults from naming, and do not treat an existing migration guide
as authoritative evidence for itself.

For every v8 prop or behavior, record one outcome:

- direct prop or slot mapping;
- renamed value or callback-data mapping;
- changed default that must be set explicitly;
- manual composition with enough implementation guidance;
- unsupported behavior with a clear limitation;
- intentionally dropped behavior with rationale.

## 4. Produce or update the documentation

Create a guide for every uncovered supported mapping. Update an existing guide
when research proves it incomplete or inconsistent. If multiple v8 components
belong in one umbrella guide, make every covered component discoverable from
the mapping index and from the guide itself.

Follow the neighboring FromV8 MDX structure exactly. A complete guide normally
contains:

1. Storybook `Meta`, component migration title, and the standard title divider.
2. A concise destination decision, including the exact v9 package.
3. Import and composition changes.
4. A self-contained v8 example and behavior-equivalent v9 example.
5. A prop, enum, callback, and slot mapping table.
6. Changed defaults and behavioral differences.
7. Controlled/uncontrolled state and event-data guidance.
8. Accessibility, keyboard, focus, and dismissal guidance.
9. Styling, sizing, tokens, layout, and responsive differences.
10. Removed features, manual replacements, compat/shim limits, and
    no-equivalent cases.

The guide must be actionable without dependency source access. Include enough
per-component instruction for an isolated agent to implement the migration,
but do not paste entire source files or duplicate generic v9 documentation.

Examples must:

- use valid public imports;
- compile as TSX after normal surrounding declarations are supplied;
- preserve v8 observable behavior, not merely render a similar component;
- use `(event, data)` callback values when required by v9;
- preserve accessible naming, descriptions, roles, and focus behavior;
- distinguish source-faithful behavior from a documented product decision.

Update the component mapping/index and structural regression tests whenever a
new guide or umbrella mapping is added. Structural tests should detect missing
titles or dividers, duplicate registrations, broken paths, malformed fences,
and invalid TSX snippets.

## 5. Source-audit every guide

For each guide, verify claims against source rather than other prose:

- v8 prop defaults and callback signatures;
- v9 replacement components, packages, props, and callback data;
- controlled and uncontrolled state behavior;
- keyboard, focus, dismissal, and selection behavior;
- accessible names, descriptions, roles, and announcements;
- sizing, truncation, overflow, layout, and visual defaults;
- removed behavior that requires application-owned composition;
- shim and compatibility-package limitations;
- valid imports and compilable TSX examples.

Correct factual errors before running a focused scenario when source already
proves them. Keep style homogeneous with neighboring migration guides:

- use consistent headings, dividers, terminology, tables, and code fences;
- distinguish exact mappings, approximations, and manual composition;
- do not present semantic presets as pixel-exact aliases;
- state important omitted-prop defaults explicitly.

## 6. Create one reviewed scenario per guide

Author scenarios deliberately; do not extract code fences automatically when a
guide interleaves v8 and v9 examples.

Use this logical manifest schema:

```json
{
  "id": "component-example",
  "guide_path": "Example.mdx",
  "title": "Focused v8 behavior under test",
  "source": "Complete self-contained v8 TSX",
  "requirements": ["Hidden source-grounded behavior or accessibility requirement"]
}
```

Each source must:

- be a complete v8 function component with a default export;
- use only React and legitimate v8-era Fluent packages;
- include local data and state instead of product dependencies;
- exercise the riskiest documented defaults or behavioral mappings;
- contain no v9 implementation or hidden answer.

Each hidden requirement must be observable from the source or established by an
authoritative v8 default. Cover behavior, API mapping, accessibility, and
visual semantics where relevant.

Validate before running:

- entry count equals guide count;
- IDs and guide paths are unique;
- every guide path exists;
- manifest and guide inventories have no missing or extra paths;
- every source has a default export and no destination imports;
- every checklist is non-empty.

## 7. Prepare destination dependencies

Start from a normal v9 application template and its installed dependencies.
Add every destination package referenced by the guides, including compat,
charting, color-picker, migration-shim, and contrib packages.

Generated builds may resolve installed packages, but the migration agent must
not inspect dependency source or type declarations. Validate the untouched
template with its existing build and lint commands before launching agents.

## 8. Seal each migration workspace

Create a fresh workspace per scenario containing only:

- the v9 template, excluding generated output;
- a reference to installed dependencies;
- `INPUT.md` with the source-only v8 microcase;
- `GUIDE.mdx` with exactly the target guide;
- a placeholder `src/<scenario-id>/index.tsx`;
- a short isolation notice.

Do not expose:

- hidden requirements, expected output, or ground truth;
- benchmark specifications;
- other guides or mapping documents;
- repository history or previous iterations;
- network access or MCP servers;
- external filesystem paths;
- dependency source or type declarations;
- subagents, ambient skills, or configuration discovery.

Allow read, search, and edit tools inside the workspace plus the existing build
and lint commands. Permit compilers to resolve dependencies without granting
the agent direct reads of `node_modules`.

Require the agent to read `INPUT.md` and `GUIDE.mdx`, preserve observable v8
behavior, edit only the target file, migrate to the documented v9 destination,
and finish only after build and lint pass.

Capture a trajectory log. Reject runs that use a non-allowlisted tool, cross
the workspace boundary, read dependencies directly, or receive hidden
evaluation material.

## 9. Run focused and integration matrices

Run focused scenarios in bounded parallel batches. Keep every iteration in a
new output directory so corrective runs remain auditable.

Record for each scenario:

- launcher, build, and lint exit codes;
- tools used and permission rejections;
- isolation eligibility;
- generated source path.

Retain multi-component scenarios as an integration layer. Focused scenarios
prove one guide at a time; integration scenarios prove that mappings compose
in realistic workflows.

## 10. Hidden-evaluate source fidelity

The migration agent must never see this step's requirements.

For every checklist item, inspect generated source for:

- destination imports and component mappings;
- state and callback-data handling;
- keyboard and focus logic;
- dismissal, selection, overflow, and virtualization behavior;
- accessibility semantics and labeling;
- sizing, layout, and visual defaults represented by the source.

Classify each finding exactly:

| Classification  | Meaning                                                  | Action                               |
| --------------- | -------------------------------------------------------- | ------------------------------------ |
| `DOC_GAP`       | The guide is missing, wrong, or materially ambiguous.    | Correct the guide and rerun.         |
| `AGENT_MISS`    | The guide clearly covered behavior that the code missed. | Record it; optionally rerun cleanly. |
| `VALID_VARIANT` | The code differs but is source-equivalent.               | Count as a pass.                     |
| `ORACLE_DEFECT` | The checklist conflicts with authoritative source.       | Correct the scenario, not the guide. |

Judge from source unless runtime inspection is explicitly part of the oracle.
Do not turn every generated-code defect into more documentation; overfitting a
guide to one agent output makes it noisy and less authoritative.

## 11. Correct and rerun narrowly

For every `DOC_GAP`:

1. Reconfirm behavior in authoritative source.
2. Make the smallest complete guide correction.
3. Run structural guide tests.
4. Launch a clean workspace for only the affected scenario.
5. Rebuild, relint, and repeat hidden evaluation.
6. Continue until the rerun has no `DOC_GAP`.

If a rerun produces an `AGENT_MISS`, verify that the guide is explicit before
keeping the classification. Preserve all iterations in the ledger.

## 12. Perform a senior review

After the matrix reaches zero documentation gaps, review the complete diff
against source and neighboring guide style. Look specifically for:

- examples whose visible result works but accessibility semantics do not;
- invalid HTML composition hidden by permissive component types;
- focus restoration omitted from externally controlled overlays;
- responsive defaults presented as legacy fixed defaults;
- examples that preserve data but lose grouping or widget semantics;
- virtualizer wrapper and ref contracts;
- exact values hidden behind semantic-size approximations.

Fix high-confidence findings and rerun the affected focused scenarios.

## 13. Publish evidence

Before committing:

- rerun the targeted structural suite;
- run `git diff --check`;
- confirm only intended guide and skill files changed;
- confirm the latest ledger has zero `DOC_GAP`;
- obtain a final senior review with no unresolved high-confidence findings.

Push only to the pull request's fork and branch. Never force-push unless
explicitly authorized.

The pull-request comment must include:

- isolation contract;
- focused launcher, build, lint, and isolation counts;
- exact or valid-variant count;
- remaining `AGENT_MISS` descriptions;
- zero remaining `DOC_GAP` and `ORACLE_DEFECT`, when true;
- corrected findings and rerun outcomes;
- structural test result;
- focused plus integration totals;
- commit SHA;
- one row per guide.

Do not claim every generated migration matched ground truth when agent misses
remain. The defensible conclusion is that the documentation has zero remaining
documentation-attributable defects under the verified scenarios.

## Expected artifacts

Keep an auditable external structure such as:

```text
migration-verification/
  component-coverage-ledger.csv
  focused-component-scenarios.json
  runs/
    iteration-1/scenarios/<id>/
    iteration-2/scenarios/<id>/
  evaluations/
    iteration-1/*.json
    iteration-2/*.json
  summary.md
  pr-comment.md
```

Preserve earlier iterations so reviewers can see which defects were found,
what changed, and whether the corrective rerun removed them.

## Skill: csharp-naming-conventions（C#/.NET/Blazor 编码规范）

---
name: csharp-naming-conventions
description: |
  C# and .NET naming conventions, coding best practices, layout rules,
  unit testing, and Blazor component guidelines. Use when
  writing, reviewing, or refactoring C# / .NET / Blazor code or writing 
  unit tests with xUnit and bUnit.
license: MIT
metadata:
  author: dvoituron
  version: "0.0.4"
---

# C# Naming Conventions and Best Practices

Comprehensive coding guidelines for .NET and C# developments, covering naming,
layout, code patterns, unit testing, and Blazor conventions.
Prioritized by impact to guide automated code generation and review.

## When to Apply

Reference these guidelines when:
- Writing new C# / .NET code
- Reviewing or refactoring existing C# code
- Naming classes, methods, variables, properties, or parameters
- Formatting and laying out source files
- Working with async/await patterns
- Writing if/else, string, exception, or conversion logic
- Writing or reviewing unit tests (xUnit, bUnit)
- Building Blazor components and pages
- Organizing project file structures

## Rule Categories by Priority

| Priority | Category | Impact | Prefix |
|----------|----------|--------|--------|
| 1 | Naming & Casing | CRITICAL | `naming-` |
| 2 | Code Layout & Formatting | HIGH | `layout-` |
| 3 | Code Patterns | HIGH | `code-` |
| 4 | Unit Testing | HIGH | `testing-` |
| 5 | Blazor Conventions | MEDIUM-HIGH | `blazor-` |

## Quick Reference

### 1. Naming & Casing (CRITICAL)

- [naming-casing](rules/naming-casing.md) - Pascal case and Camel case conventions for all C# identifiers
- [naming-files](rules/naming-files.md) - File organization: one class per file, namespace matches folder
- [naming-items](rules/naming-items.md) - Explicit, unabbreviated, English-only names without prefixes
- [naming-async](rules/naming-async.md) - Postfix async methods with Async, eliding guidelines

### 2. Code Layout & Formatting (HIGH)

- [layout-formatting](rules/layout-formatting.md) - Indentation, braces, line length, and formatting rules
- [layout-members-order](rules/layout-members-order.md) - Member ordering within classes and no #region usage

### 3. Code Patterns (HIGH)

- [code-variables](rules/code-variables.md) - Variable declarations, var usage, access modifiers
- [code-comments](rules/code-comments.md) - Commenting conventions and XML documentation
- [code-using-namespace](rules/code-using-namespace.md) - Using directives and file-scoped namespaces
- [code-if-pattern](rules/code-if-pattern.md) - If braces, no-else-return, and guard pattern
- [code-strings](rules/code-strings.md) - String interpolation and StringBuilder usage
- [code-exceptions](rules/code-exceptions.md) - Exception handling and avoiding generic catches
- [code-operators](rules/code-operators.md) - Allowed and denied C# operators
- [code-conversion](rules/code-conversion.md) - Data type conversion rules, never use ToString()
- [code-datetime](rules/code-datetime.md) - DateTimeProvider for testable date/time code
- [code-static](rules/code-static.md) - Avoid static classes except for extension methods

### 4. Unit Testing (HIGH)

- [testing-practices](rules/testing-practices.md) - Seven best practices for unit tests
- [testing-coverage](rules/testing-coverage.md) - Code coverage with Coverlet and ReportGenerator
- [testing-blazor](rules/testing-blazor.md) - Blazor unit tests with bUnit and Verify

### 5. Blazor Conventions (MEDIUM-HIGH)

- [blazor-components](rules/blazor-components.md) - Component naming, routing, and file structure
- [blazor-structure](rules/blazor-structure.md) - Project folder organization with SOLID principles
- [blazor-code](rules/blazor-code.md) - Methods, properties order, inject, and nullable defaults
- [blazor-css](rules/blazor-css.md) - CSS isolation, root class and attribute selectors
- [blazor-javascript](rules/blazor-javascript.md) - JavaScript interop and colocated JS files
- [blazor-css](rules/blazor-css.md) - CSS isolation and ::deep pseudo-element usage
- [blazor-performance](rules/blazor-performance.md) - Rendering, cascading parameters, and optimization

## How to Use

Use the linked rule files above for detailed explanations and code examples.
Each rule file contains:
- Brief explanation of why it matters
- Correct code examples
- Incorrect patterns to avoid (when applicable)
- References to external guidelines

## Fluent UI Blazor MCP Server（微软官方 MCP 服务器）

# Fluent UI Blazor MCP Server

A Model Context Protocol (MCP) server that provides documentation for the [Fluent UI Blazor](https://github.com/microsoft/fluentui-blazor) component library.

## Overview

This MCP server enables AI assistants to access comprehensive documentation about Fluent UI Blazor components, including:

- **Component listing** - Browse all 142+ available components with descriptions
- **Component details** - Get complete documentation including parameters, events, and methods
- **Search** - Find components by name or description
- **Enum information** - Explore enum types and their values

## Installation

### Option 1: Install as dotnet tool based on NuGet.org (Recommended)

Install the MCP server as a global .NET tool:

```bash
dotnet tool install -g Microsoft.FluentUI.AspNetCore.McpServer
```

After installation, configure your MCP client to use the tool:

**For Visual Studio Code** (`.vscode/mcp.json`):

```json
{
    "servers": {
        "fluent-ui-blazor": {
            "command": "fluentui-mcp"
        }
    }
}
```

**For Visual Studio 2026** (`.mcp.json` at solution root):

```json
{
    "servers": {
        "fluent-ui-blazor": {
            "command": "fluentui-mcp"
        }
    }
}
```

### Option 2: Use dnx script tool based on NuGet.org

Use [dnx](https://learn.microsoft.com/en-us/dotnet/core/whats-new/dotnet-10/sdk#the-new-dnx-tool-execution-script) to add the MCP server directly to your MCP client:

```bash
dnx Microsoft.FluentUI.AspNetCore.McpServer
```

Once added, configure your MCP client to use the tool:

**For Visual Studio Code** (`.vscode/mcp.json`):

```json
{
    "servers": {
        "fluent-ui-blazor": {
            "command": "dnx",
            "args": [
                "Microsoft.FluentUI.AspNetCore.McpServer"
            ]
        }
    }
}
```

**For Visual Studio 2026** (`.mcp.json`):

```json
{
    "servers": {
        "fluent-ui-blazor": {
            "command": "dnx",
            "args": [
                "Microsoft.FluentUI.AspNetCore.McpServer"
            ]
        }
    }
}
```

This command will download from NuGet.org the latest version. You can specify the version number using the following command:

```bash
dnx Microsoft.FluentUI.AspNetCore.McpServer@5.0.1
```


### Option 3: Build from Source

**Prerequisites:**
- .NET 9.0 SDK (or later)
- Build the FluentUI Blazor solution first

```bash
cd src/Tools/McpServer
dotnet build
```

Configure in your MCP client:

**For Visual Studio Code** (`.vscode/mcp.json`):

```json
{
    "servers": {
        "fluent-ui-blazor": {
            "type": "stdio",
            "command": "dotnet",
            "args": [
                "run",
                "--project",
                "src/Tools/McpServer/Microsoft.FluentUI.AspNetCore.McpServer.csproj",
                "--framework",
                "net9.0"
            ],
            "env": {
                "DOTNET_ENVIRONMENT": "Development"
            }
        }
    }
}
```

**For Visual Studio 2026** (`.mcp.json` at solution root):

```json
{
    "servers": {
        "fluent-ui-blazor": {
            "command": "dotnet",
            "args": [
                "run",
                "--project",
                "src/Tools/McpServer/Microsoft.FluentUI.AspNetCore.McpServer.csproj",
                "--framework",
                "net9.0"
            ],
            "env": {
                "DOTNET_ENVIRONMENT": "Development"
            }
        }
    }
}
```

> **Note:** The `--framework` argument is required when building or running a multi-target configuration (for example, Release) or whenever `dotnet run` reports multiple target frameworks. In that case, specify either `net9.0` or `net10.0` depending on which .NET SDKs you have installed.

## Architecture

The MCP server uses **pre-generated JSON documentation** to provide fast, dependency-free access to component information:

```
┌─────────────────────────────────────────────────┐
│ FluentUI.Demo.DocApiGen (Build Time)            │
│ ├── Uses LoxSmoke.DocXml                        │
│ └── Generates FluentUIComponentsDocumentation.json
└─────────────────────────────────────────────────┘
                    │
                    ▼ (PreBuild / EmbeddedResource)
┌─────────────────────────────────────────────────┐
│ McpServer (Runtime)                             │
│ └── Reads JSON from embedded resource           │
└─────────────────────────────────────────────────┘
```

This architecture provides:
- **Faster startup** - No XML parsing at runtime
- **Consistent documentation** - Generated once at build time

## Available Features

### Tools (Model-controlled)

Tools are invoked automatically by the LLM for dynamic queries.

| Tool | Description | Parameters |
|------|-------------|------------|
| `ListComponents` | Lists all available components | `category` (optional) |
| `ListCategories` | Lists all available component categories | - |
| `GetComponentDetails` | Gets detailed documentation for a component | `componentName` |
| `SearchComponents` | Searches components by name or description | `searchTerm` |
| `GetEnumValues` | Gets enum type values | `enumName`, `filter` (optional) |
| `GetComponentEnums` | Lists enums used by a component | `componentName` |
| `ListEnums` | Lists all available enum types | - |
| `ListDocumentation` | Lists all documentation topics | - |
| `GetDocumentationTopic` | Gets detailed documentation for a documentation topic | `topicName` |
| `SearchDocumentation` | Searches documentation by keyword | `searchTerm` |
| `GetMigrationGuide` | Gets migration guide for upgrading to v5 | - |
| `GetVersionInfo` | Gets the MCP server version and the expected component library version | - |
| `CheckProjectVersion` | Checks if a project's component library version matches the MCP server | `projectVersion` |

### Resources (User-controlled)

Resources provide static documentation that users can attach to conversations.

| URI | Description |
|-----|-------------|
| `fluentui://components` | Complete list of all components organized by category |
| `fluentui://categories` | List of all component categories with counts |
| `fluentui://enums` | Complete list of all enum types with values |
| `fluentui://component/{name}` | Detailed documentation for a specific component |
| `fluentui://category/{name}` | List of components in a specific category |
| `fluentui://enum/{name}` | Detailed information about a specific enum type |
| `fluentui://documentation` | Complete list of all documentation topics |
| `fluentui://documentation/{topic}` | Documentation for a specific documentation topic (e.g., installation, localization, styles) |
| `fluentui://documentation/migration` | Complete migration guide for upgrading to v5 |

## Version Compatibility

### MCP protocol version

The server is built with the official [MCP C# SDK](https://github.com/modelcontextprotocol/csharp-sdk) **2.x**, which targets the MCP **2026-07-28** specification. The protocol version is negotiated per connection: clients using an earlier specification (2025-11-25 and before) automatically fall back to the legacy `initialize` handshake, so no specific client version is required.

### Component library version

The MCP server and the `Microsoft.FluentUI.AspNetCore.Components` NuGet package are published together with the **same version number** (e.g. `5.0.0-rc.1-26049.2`). Because the documentation served by the MCP is generated from a specific version of the library, it is important that the user's project references the matching version.

Two tools are provided to automate this check:

| Tool | Purpose |
|------|---------|
| `GetVersionInfo` | Returns the MCP server version and the exact `<PackageReference>` the project should use. |
| `CheckProjectVersion` | Accepts the version string found in the user's `.csproj` and reports **COMPATIBLE** or **INCOMPATIBLE** with upgrade instructions. |

### Recommended workflow for AI agents

1. Call `GetVersionInfo` to obtain the expected component library version.
2. Read the user's `.csproj` to find the `Microsoft.FluentUI.AspNetCore.Components` PackageReference version.
3. Call `CheckProjectVersion(projectVersion)` with that version.
4. If the result is **INCOMPATIBLE**, inform the user about the risks and suggest upgrading.

### Example

```
# Step 1 – Get the MCP server version
GetVersionInfo()
# → MCP version: 5.0.0-rc.1-26049.2
# → Expected: <PackageReference Include="Microsoft.FluentUI.AspNetCore.Components" Version="5.0.0-rc.1-26049.2" />

# Step 2 – Read the user's .csproj, find version "4.9.0"

# Step 3 – Validate
CheckProjectVersion(projectVersion: "4.9.0")
# → Result: INCOMPATIBLE – upgrade recommended
```

When versions do not match, the `CheckProjectVersion` tool returns:
- A list of **risks** (parameters, events, or methods may differ; code examples may not compile).
- The exact `<PackageReference>` XML and `dotnet add package` command to upgrade.

## Usage Examples

```
# List all button components
ListComponents(category: "Button")

# Get details about FluentDataGrid
GetComponentDetails(componentName: "FluentDataGrid")

# Search for input components
SearchComponents(searchTerm: "input")

# Get enum values for Appearance
GetEnumValues(enumName: "Appearance")
```

# List all documentation topics
ListDocumentation()

# Get the installation guide
GetDocumentationTopic(topicName: "Installation")

# Search for migration-related documentation
SearchDocumentation(searchTerm: "migrate")

# Get the complete migration guide to v5
GetMigrationGuide()
```

## Debugging


### Visual Studio Code

1. Configure the MCP server in `.vscode/mcp.json`:

```json
{
    "servers": {
        "fluent-ui-blazor": {
            "type": "stdio",
            "command": "dotnet",
            "args": [
                "run",
                "--project",
                "src/Tools/McpServer/Microsoft.FluentUI.AspNetCore.McpServer.csproj",
                "--framework",
                "net9.0"
            ],
            "env": {
                "DOTNET_ENVIRONMENT": "Development"
            }
        }
    }
}
```

2. Set breakpoints in your code
3. Use **Debug > Attach to Process** and select the `dotnet` process running the MCP server

### MCP Inspector

1. Launch the MCP Inspector with the server:

```bash
npx @modelcontextprotocol/inspector dotnet run --project src/Tools/McpServer/Microsoft.FluentUI.AspNetCore.McpServer.csproj --framework net9.0
```

2. Open VS Code and use the **"Attach MCP"** task from the Run and Debug panel to attach the debugger to the running process

The MCP Inspector provides a web-based interface to:
- Test MCP tools interactively
- View requests/responses in real-time
- Inspect exposed resources
- Debug protocol interactions

## Development

### Regenerating Documentation

The MCP documentation JSON is automatically regenerated during build. To force regeneration:

```bash
dotnet build -p:ForceGenerateMcpDocs=true
```

### Adding New Tools

1. Add a new class in the `Tools/` folder with `[McpServerToolType]` attribute
2. Add methods with `[McpServerTool]` and `[Description]` attributes
3. Use `[Description]` on parameters for better AI understanding

### Adding New Resources

1. Add a new class in the `Resources/` folder with `[McpServerResourceType]` attribute
2. Add methods with `[McpServerResource]` attribute specifying UriTemplate, Name, and MimeType
3. Register in `ServiceCollectionExtensions.cs` with `.WithResources<YourResourceClass>()`

### Adding New Prompts

1. Add a new class in the `Prompts/` folder with `[McpServerPromptType]` attribute
2. Add methods with `[McpServerPrompt]` and `[Description]` attributes
3. Return `ChatMessage` with the prompt content
4. Register in `ServiceCollectionExtensions.cs` with `.WithPrompts<YourPromptClass>()`

## Security

The Fluent UI Blazor MCP Server is designed with security as a priority:

### Security Features

- ✅ **Read-only operations** - No file system modifications
- ✅ **No network access** - Runs entirely offline
- ✅ **Pre-generated documentation** - No runtime code execution
- ✅ **Sandboxed execution** - Runs as a child process of your IDE
- ✅ **No sensitive data** - Only serves public API documentation
- ✅ **Open source** - All code is publicly auditable

### What the MCP Server CANNOT Do

- ❌ Execute arbitrary code
- ❌ Access your source code or files
- ❌ Make network requests
- ❌ Modify system state
- ❌ Access environment variables or credentials
- ❌ Launch other processes

### VS Code Sandbox Configuration

VS Code supports native **sandboxing** for locally-running `stdio` MCP servers (available on **macOS and Linux only**). Sandboxed servers can only access the file system paths and network domains that you explicitly permit — all other access is blocked.

The Fluent UI Blazor MCP Server is an ideal candidate for sandboxing because it:
- Requires **no network access** — documentation is embedded in the binary
- Requires **no file system writes**
- Reads only its own embedded resources, not your project files

Enable sandboxing by adding `"sandboxEnabled": true` to your server entry in `.vscode/mcp.json`:

```json
{
    "servers": {
        "fluent-ui-blazor": {
            "command": "fluentui-mcp",
            "sandboxEnabled": true
        }
    }
}
```

> [!NOTE]
> When sandboxing is enabled, tool confirmation behavior may differ because the server runs in a controlled environment. Refer to the VS Code MCP sandbox documentation below for the current behavior and configuration details.

For a full reference of sandbox properties (`filesystem.allowWrite`, `filesystem.denyRead`, `network.allowedDomains`, and more), see the [VS Code MCP Sandbox Configuration](https://code.visualstudio.com/docs/copilot/reference/mcp-configuration#_sandbox-configuration) documentation.

### For SecOps Teams

For comprehensive security information including:
- Architecture and isolation details
- Threat model analysis
- Compliance considerations
- Audit procedures
- Security best practices

See the [Security & Compliance Documentation](/Mcp/Security) in the demo site.

### Reporting Security Issues

To report security vulnerabilities:
- **Microsoft Security Response Center**: secure@microsoft.com
- **GitHub Security Advisories**: https://github.com/microsoft/fluentui-blazor/security

> [!IMPORTANT]
> Do not report security issues via public GitHub issues.

## Troubleshooting

### Documentation Not Loading

If component descriptions are missing:
1. Force regeneration with `dotnet build -p:ForceGenerateMcpDocs=true`
2. Ensure the FluentUI Components project builds successfully

### Server Not Responding

Check that:
1. The solution builds successfully
2. .NET 9.0 SDK (or later) is installed
3. The path in your MCP configuration is correct
4. When running from source with `dotnet run`, the `--framework` argument is specified (e.g., `net9.0`) if the project is multi-targeting (for example, when using `-c Release`)

## License

This project is licensed under the MIT License - see the [LICENSE](../../../LICENSE.TXT) file for details.

## Fluent UI Monorepo Copilot Instructions（.github/instructions/copilot.instructions.md）

---
applyTo: '**'
---

# Fluent UI Copilot Instructions

You are working in the Microsoft Fluent UI monorepo, a comprehensive design system and UI component library for web applications. This repository contains multiple versions and implementations of Fluent UI components serving millions of users across Microsoft's products.

## Repository Overview

This is a large Nx monorepo with the following key characteristics:

- **Package Manager**: Yarn 4.x (exact version pinned via `packageManager` in `package.json`; `.yarnrc.yml` configures the repository binary path)
- **Build System**: Nx workspace with custom plugins (`tools/workspace-plugin/`)
- **Node.js Versions**: ^22.0.0
- **Languages**: TypeScript (strict mode), React, Web Components
- **Testing**: Jest, Cypress (E2E), Storybook + StoryWright (Visual Regression), SSR testing (test-ssr)
- **Documentation**: Storybook sites, api.md files via API Extractor
- **Release**: Beachball for version management and change files

## Project Structure

1. **Fluent UI v9** (`@fluentui/react-components`) - **PRIORITIZE FOR NEW WORK**

   - Location: `packages/react-components/`
   - Nx Project Tags: `vNext`
   - Features: Current stable version, actively developed. Tree-shakeable, atomic CSS classes

2. **Fluent UI v8** (`@fluentui/react`) - **MAINTENANCE ONLY**

   - Location: `packages/react/`
   - Nx Project Tags: `v8`
   - Status: Maintenance mode
   - Features: Runtime styling, mature and stable

3. **Fluent UI Charting**

   - Location: `packages/charts/`
   - Nx Project Tags: `v8`, `vNext`,`charting`
   - Features: Charting components compatible with both v8 and v9

4. **Web Components** (`@fluentui/web-components`) - Framework-agnostic
   - Location: `packages/web-components/`
   - Nx Project Tags: `web-components`
   - Used by: Microsoft Edge
   - Features: Platform-agnostic web standards

More information about the projects and their status can be found through NX tags.

## Development Guidelines

### Essential Nx Workspace Commands

This workspace uses **Nx** with custom workspace plugins. Key commands:

```bash
# Initial setup
yarn                                    # Install dependencies and link packages
yarn clean                              # Clean all build artifacts

# Development workflows
yarn start                              # Interactive prompt to choose project to run
yarn nx run <project>:build             # Build specific project with dependencies
yarn nx run-many -t build               # Build multiple projects
yarn nx run <project>:test              # Run tests for specific project
yarn nx run <project>:test -u           # Update Jest snapshots
yarn nx run <project>:start             # Start Storybook for component

# Component generation (v9 only)
yarn create-component                   # Interactive component generator

# Release management
yarn change                             # Create beachball change file (required for PRs)

# Show project targets
yarn nx show projects                   # List all projects
```

### Component Development Workflow

**For v9 components** (preferred):

1. Navigate to `packages/react-components/`
2. Use generator: `yarn create-component` or direct Nx command
3. Follow hook-based architecture pattern exactly
4. Add comprehensive tests and Storybook stories
5. Run `yarn nx run <project>:generate-api` to update API docs
6. Create change file with `yarn change` before PR

**For v8 components** (maintenance only):

- Work in `packages/react/` with extreme caution
- No new features, only critical bug fixes

### Testing Architecture

**Multi-layered testing strategy** ensures quality at scale:

```bash
# Unit Tests - Jest + React Testing Library + SWC transforms
yarn nx run react-button:test
yarn nx run react-button:test -u              # Update snapshots

# Visual Regression -  Storybook + StoryWright
yarn nx run vr-tests-react-components:test-vr # Creates Diff images only. no actual assertions are run - this is used only from CI

# E2E Integration Tests - Cypress
yarn nx run react-components:e2e

# SSR Compatibility Tests
yarn nx run ssr-tests-v9:test-ssr

# Cross-version React compatibility
yarn nx run rit-tests-v9:test-rit

# Cross-version React testing for react-text project
yarn nx run react-text:test-rit

```

### Code Quality and Standards

- **Linting**: ESLint with custom `@fluentui/eslint-plugin` rules
- **Formatting**: Prettier (automatic via lint-staged)
- **Type checking**: TypeScript strict mode required
- **Testing**: Jest for unit tests, minimum 80% coverage expected
- **Bundle analysis**: Automated bundle size tracking via build pipeline

## Important Patterns and Conventions

### File Organization Patterns

**CRITICAL**: Every v9 component follows this exact architectural pattern:

```
# v9 Component Structure (EXACT pattern required)
packages/react-components/react-component-name/
├── library/src/                                # Implementation source
│   ├── index.ts                                # Re-exports everything
│   ├── ComponentName.tsx                       # Main component export
│   ├── components/ComponentName/               # Core implementation
│   │   ├── ComponentName.test.tsx              # Unit tests (adjacent)
│   │   ├── ComponentName.tsx                   # ForwardRefComponent
│   │   ├── ComponentName.types.ts              # Props, State, Slots
│   │   ├── index.ts                            # Local exports
│   │   ├── renderComponentName.tsx             # JSX rendering
│   │   ├── useComponentName.ts                 # State management
│   │   └── useComponentNameStyles.styles.ts    # Griffel styling
│   ├── testing/                                # Test utilities
│   └── utils                                   # Reusable utils (if needed)
└── stories/src/                                # Storybook documentation
    ├── ComponentName.stories.tsx               # Component stories
    └── ComponentNameDefault.stories.tsx        # Default story
```

### Component Structure Pattern

```
react-component-name/
├── library/src/
│   ├── index.ts                                # Main package exports
│   ├── ComponentName.ts                        # Main export (calls hooks + render)
│   ├── components/ComponentName/               # Hook-based architecture
│   │   ├── ComponentName.tsx                   # Main component export
│   │   ├── ComponentName.types.ts              # Props, State, Slots types
│   │   ├── useComponentName.ts                 # State management hook
│   │   ├── useComponentNameStyles.styles.ts    # Griffel styling
│   │   └── renderComponentName.tsx             # JSX rendering logic
│   └── index.ts                                # Package exports
└── stories/                                    # Storybook stories
```

### Hook-Based Architecture

Components use three core hooks:

1. **`useComponent_unstable()`** - Processes props, slots and main component logic into normalized state
2. **`useComponentStyles_unstable()`** - Creates Griffel CSS-in-JS styling
3. **`renderComponent_unstable()`** - Pure JSX rendering from state

### Slot System

**Critical Pattern**: All v9 components use slots for extensibility and consistent rendering:

```tsx
// Define slots in types
type ButtonSlots = {
  root: Slot<'button'>;
  icon?: Slot<'span'>;
};

// Create slots in hook using slot.always() or slot.optional()
const state: ButtonState = {
  root: slot.always(props.root, { elementType: 'button' }),
  icon: slot.optional(props.icon, { elementType: 'span' }),
};

// Render slots with assertSlots for type safety
export const renderButton_unstable = (state: ButtonState) => {
  assertSlots<ButtonSlots>(state);
  return (
    <state.root>
      {state.icon && <state.icon />}
      {state.root.children}
    </state.root>
  );
};
```

### Build-Time CSS-in-JS with Atomic Classes

**Critical**: v9 uses Griffel for compile-time CSS generation - styles are extracted into atomic CSS classes at build time, not runtime:

```tsx
// useButtonStyles.styles.ts
import { makeStyles } from '@griffel/react';
import { tokens } from '@fluentui/react-theme';

export const useButtonStyles = makeStyles({
  root: {
    // Use design tokens, not hardcoded values
    color: tokens.colorNeutralForeground1,
    backgroundColor: tokens.colorNeutralBackground1,
    padding: `${tokens.spacingVerticalS} ${tokens.spacingHorizontalM}`,

    // Pseudo-selectors and media queries supported
    ':hover': {
      backgroundColor: tokens.colorNeutralBackground1Hover,
    },

    ':focus-visible': {
      outline: `${tokens.strokeWidthThick} solid ${tokens.colorStrokeFocus2}`,
    },
  },

  // Size variations
  small: { padding: tokens.spacingVerticalXS },
  large: { padding: tokens.spacingVerticalL },
});

// Apply in component hook
export const useButton_unstable = (props, ref) => {
  const classes = useButtonStyles();
  const state = {
    /* ... */
  };

  state.root.className = mergeClasses(
    classes.root,
    props.size === 'small' && classes.small,
    props.size === 'large' && classes.large,
    state.root.className, // Always preserve user className
  );

  return state;
};
```

### Design Tokens System

**Always use design tokens** from `@fluentui/tokens` instead of hardcoded values:

```tsx
// ✅ CORRECT - uses semantic design tokens
color: tokens.colorBrandForeground1;
padding: tokens.spacingVerticalM;
borderRadius: tokens.borderRadiusMedium;

// ❌ AVOID - hardcoded values break theming
color: '#0078d4';
padding: '8px';
borderRadius: '4px';
```

### Theme Architecture

Themes define CSS custom properties consumed by components:

```tsx
// FluentProvider injects CSS variables into DOM
<FluentProvider theme={webLightTheme}>
  <App />
</FluentProvider>;

// Components reference tokens which resolve to CSS variables
makeStyles({
  root: {
    color: tokens.colorNeutralForeground1, // becomes 'var(--colorNeutralForeground1)'
  },
});
```

### TypeScript Patterns (v9)

**Strict typing with consistent interfaces:**

```tsx
// Component.types.ts - REQUIRED pattern
export type ComponentProps = ComponentPropsWithRef<'div'> & {
  appearance?: 'primary' | 'secondary';
  size?: 'small' | 'medium' | 'large';
};

export type ComponentState = Required<Pick<ComponentProps, 'appearance' | 'size'>> & {
  components: ComponentSlots;
  root: SlotProps<'div'>;
};

export type ComponentSlots = {
  root: Slot<'div'>;
  icon?: Slot<'span'>;
};

// Main component must use ForwardRefComponent
export const Component: ForwardRefComponent<ComponentProps> = React.forwardRef((props, ref) => {
  // Hook pattern implementation
});
```

### Testing Requirements

**Comprehensive testing is mandatory** for all component changes:

### Accessibility Standards

**WCAG 2.1 compliance required** for all interactive components:

- Provide proper ARIA labels and roles
- Support keyboard navigation patterns
- Test with screen readers (NVDA, JAWS, VoiceOver)
- High contrast mode compatibility required

## Documentation and Resources

- **Main docs**: <https://react.fluentui.dev/>
- **v8 docs**: <https://aka.ms/fluentui-react>
- **Web Components docs**: <https://aka.ms/fluentui-web-components>
- **Design specs**: Located in `specs/` directory
- **Storybook**: Run locally with appropriate build commands

### Code Style

- Use TypeScript strict mode
- Follow existing patterns in similar components
- Comprehensive prop interfaces with JSDoc comments
- Consistent naming conventions (PascalCase for components, camelCase for props)
- Use React hooks and modern patterns for v9 components
- Focus on the slot system, Griffel styling, and hook-based architecture for v9

### Testing Requirements

- Unit tests for all public APIs
- Accessibility tests for interactive components
- Visual regression tests via Storybook
- Cross-browser compatibility considerations

## Migration and Compatibility

- v8 and v9 components can coexist in the same application
- Gradual migration is supported and encouraged
- Pay attention to design token usage for consistent theming
- Consider bundle size impact when mixing versions

When working in this repository, always prioritize accessibility, design system consistency, and maintainability. The codebase serves millions of users across Microsoft's products, so quality and reliability are paramount.

## GitHub Issue and Pull Request Labeling

### Issue Labels

The repository uses automated labeling based on issue templates and PR file changes. Understanding the labeling system helps with proper issue categorization and triage.

#### Core Label Categories

**Type Labels** (required for all issues):

- `Type: Bug :bug:` - Bug reports across all platforms
- `Type: Feature` - Feature requests and enhancements
- `Area: Documentation` - Documentation issues and improvements

**Product/Platform Labels** (auto-assigned by issue templates):

- `Fluent UI react-components (v9)` - v9 React components
- `Fluent UI react (v8)` - v8/legacy React components
- `web-components` - Web Components implementation
- `Fluent UI WC (v3)` - Web Components v3 specific
- `Package: charting` - React Charting components

**Triage Labels**:

- `Needs: Triage :mag:` - Automatically applied to new issues, requires team review
- `Area: Build System` - Build tooling and infrastructure

#### Issue Template Mapping

**For React Components v9 bugs**:

```yaml
labels: ['Type: Bug :bug:', 'Needs: Triage :mag:', 'Fluent UI react-components (v9)']
```

**For React v8 bugs**:

```yaml
labels: ['Type: Bug :bug:', 'Needs: Triage :mag:', 'Fluent UI react (v8)']
```

**For Web Components bugs**:

```yaml
labels: ['Type: Bug :bug:', 'Needs: Triage :mag:', 'web-components', 'Fluent UI WC (v3)']
```

**For Feature Requests**:

```yaml
labels: ['Type: Feature', 'Needs: Triage :mag:']
```

**For Documentation Issues**:

```yaml
labels: ['Area: Documentation', 'Needs: Triage :mag:']
```

### Pull Request Labels

PRs receive automatic labels based on changed files via GitHub Actions using `.github/labeler.yml`:

**Workflow Labels**:

- `Type: RFC` - Changes to RFC documentation (`docs/react-v9/contributing/rfcs/**`)
- `CI` - Changes to CI/CD pipelines (`.github/**`, `.devops/**`, `azure-pipelines*.yml`)

**Nx Workspace Labels**:

- `NX: core` - Core Nx configuration changes (`tools/workspace-plugin/**`, `nx.json`, `**/project.json`)
- `NX: workspace generators` - Nx generator changes (`tools/workspace-plugin/src/generators/*`)
- `NX: workspace executors` - Nx executor changes (`tools/workspace-plugin/src/executors/*`)
- `NX: workspace eslint-rules` - ESLint rule changes (`tools/eslint-rules/*`)

### Automated Triage System

The repository uses a triage bot that automatically assigns labels and assignees based on issue content:

**Trigger Keywords** (from `.github/triage-bot.config.json`):

- `(@fluentui/react-northstar)` → `["Fluent UI react-northstar (v0)", "Needs: Triage :mag:"]`
- `(@fluentui/react)` → `["Fluent UI react (v8)", "Needs: Triage :mag:"]`
- `(@fluentui/react-components)` → `["Fluent UI react-components (v9)", "Needs: Triage :mag:"]`
- `(@fluentui/web-components)` → `["web-components"]`

### Best Practices for Contributors

**When Creating Issues**:

1. Use appropriate issue template - labels are automatically applied
2. Select correct component/package from dropdown - helps with routing
3. Include package version and relevant details
4. Don't manually add labels - let automation handle initial triage

**When Creating Pull Requests**:

1. Labels are automatically applied based on changed files
2. Focus on clear PR titles and descriptions
3. Reference related issues with proper syntax (`Fixes #123`)
4. Create change files for breaking changes (`yarn change`)

**For Maintainers**:

1. Review `Needs: Triage :mag:` label for new items
2. Add component-specific labels after triage if needed
3. Use consistent labeling for similar issues to help automation learning
4. Update triage bot configuration when adding new packages/areas

## Fluent UI Blazor 仓库 Copilot Instructions

# Copilot Instructions

## Project Guidelines

- In this repository, component script changes must be made in the corresponding .ts file, not generated .js files.
- Before debugging UI issues with Playwright, verify the Playwright connection first; if it is unavailable, close the browser or tab and retry before proceeding.
- In the fluentui-blazor charts workspace, the `.txt` files in `wwwroot/sources/` are auto-generated. Do not manually create them.
- When adding enum-backed component state in this repo, use the existing ToAttributeValue extension for emitted attribute strings, place enums under `src/Core/Enums`, and follow existing enum implementation style (XML docs + Description attributes).

## Skills

- When writing, reviewing, or refactoring C# / .NET / Blazor code, or when authoring unit tests with xUnit and bUnit, load and follow the [csharp-naming-conventions](skills/csharp-naming-conventions/SKILL.md) skill. Read the `SKILL.md` file with the `read_file` tool before producing code so the conventions, layout rules, and testing guidelines are applied.

## Browser Automation Guidelines

- When browser automation initially fails in this workspace, retry Playwright actions instead of assuming the browser backend is unavailable.

## AI-assisted WinUI Tutorial ①：Plan and prompt（定义应用并写首个 prompt）

# Define the app and write the first prompt

A useful first prompt identifies the technology, app behavior, constraints, and the evidence that will show the work is complete. This reduces the chance that the assistant chooses a familiar but incorrect Windows framework.

## Start with acceptance criteria

Before asking for code, define what you expect to observe:

1.  The project builds for x64 without errors or warnings.
2.  The app uses WinUI 3 and `Microsoft.UI.Xaml`, not UWP and `Windows.UI.Xaml`.
3.  A user can add, complete, and delete a task.
4.  Tasks remain after the app restarts.
5.  Every input and command has an accessible name.
6.  Commands remain available when the window is narrow.
7.  The assistant explains any API that requires package identity or window initialization.

These criteria turn a broad request into checks that you and the assistant can perform.

## Give the assistant durable constraints

Open the folder where you keep development projects, start your AI coding assistant, and use this prompt:

```
Create a C# WinUI 3 desktop app named TaskTally.

Technology constraints:
- Use WinUI 3 and the current stable Windows App SDK.
- Use Microsoft.UI.Xaml namespaces. Don't use UWP, Windows.UI.Xaml,
  WPF, Windows Forms, .NET MAUI, or third-party UI controls.
- Create a packaged app and build for x64.
- Start from the dotnet new winui-mvvm template.
- Use CommunityToolkit.Mvvm for observable properties and commands.

App requirements:
- Show a single-page task list.
- Let the user add, complete, and delete tasks.
- Save tasks as JSON in the app's local storage.
- Use ListView for the collection and InfoBar for save status.
- Include an empty state, keyboard access, accessible names, and a
  layout that works at narrow window widths.

Working agreement:
- First show your implementation plan and the files you will change.
- Make one small, buildable change at a time.
- Build after each change and fix errors before continuing.
- Explain which Learn documentation supports any Windows API choice.
- Don't suppress warnings or replace packaged deployment with an
  unpackaged workaround.
```

The last section matters. It asks the assistant to expose its assumptions and produce checkpoints that are easier to inspect.

## Inspect the proposed plan

Before approving edits, check that the plan includes:

-   A model for one task.
-   A view model with an observable collection and commands.
-   A storage service.
-   XAML for the page.
-   A small amount of code-behind for view-specific events, if needed.
-   Build and launch steps for a packaged WinUI app.

Ask the assistant to revise its plan if it proposes a database, dependency injection, multiple pages, or custom controls. Those choices can be valid in a larger app, but they add concepts that this beginner app doesn't need.

## Create the project

The assistant should run commands equivalent to:

```
dotnet new winui-mvvm -n TaskTally
cd TaskTally
dotnet build -p:Platform=x64
```

If you use Visual Studio, you can instead create a packaged C# WinUI project and add the MVVM Toolkit. Keep the project name `TaskTally` so that the namespaces in this tutorial match.

Note

A packaged WinUI app must be deployed with its package identity. Use Visual Studio, `dotnet run` with the supported WinUI templates, or the `winapp` CLI. Don't launch the generated `.exe` directly.

## Inspect the generated project

Ask:

```
Explain the purpose of App.xaml, MainWindow.xaml, MainPage.xaml,
Package.appxmanifest, and TaskTally.csproj. For each file, identify
the WinUI 3 or Windows App SDK setting that proves this isn't a UWP,
WPF, or MAUI project.
```

Verify the explanation yourself:

-   The project file contains `<UseWinUI>true</UseWinUI>`.
-   The project references `Microsoft.WindowsAppSDK`.
-   XAML code uses `Microsoft.UI.Xaml` types in C#.
-   `Package.appxmanifest` supplies package identity.
-   The target framework includes Windows, such as `net10.0-windows10.0.26100.0`.

Build the unchanged template before adding features. If the baseline doesn't build, fix the environment or project creation problem before asking the assistant to generate more code.

[Add the model, view model, and persistence](data)

## AI-assisted WinUI Tutorial ②：Add data and persistence（数据层 prompt）

# Add data and persistence

In this step, ask the assistant for the nonvisual parts of the app. Keeping this change separate from the XAML makes compiler errors and design problems easier to isolate.

## Ask for a model and storage service

Use this prompt:

```
Add the data layer for TaskTally.

- Create a TaskItem model with an ID, title, and completion state.
- Use MVVM Toolkit observable properties.
- Create a TaskStorage service that serializes the task list to JSON.
- Store tasks in ApplicationData.Current.LocalFolder because this is
  a packaged WinUI 3 app.
- Return an empty list when the file doesn't exist.
- Serialize save operations so rapid changes don't write the file concurrently.
- Surface real read and write errors to the caller.
- Build the project after the change.
```

Compare the generated model with this implementation:

```
using CommunityToolkit.Mvvm.ComponentModel;

namespace TaskTally.Models;

public partial class TaskItem : ObservableObject
{
    public Guid Id { get; init; } = Guid.NewGuid();

    [ObservableProperty]
    public partial string Title { get; set; } = string.Empty;

    [ObservableProperty]
    public partial bool IsComplete { get; set; }
}
```

The `[ObservableProperty]` attribute generates public properties and change notifications. The class must be `partial` so the MVVM Toolkit source generator can add that code.

The storage service should look like this:

```
using System.Text.Json;
using System.Threading;
using TaskTally.Models;
using Windows.Storage;

namespace TaskTally.Services;

internal static class TaskStorage
{
    private const string FileName = "tasks.json";
    private static readonly SemaphoreSlim SaveLock = new(1, 1);

    public static async Task<IReadOnlyList<TaskItem>> LoadAsync()
    {
        StorageFile? file =
            await ApplicationData.Current.LocalFolder.TryGetItemAsync(FileName) as StorageFile;

        if (file is null)
        {
            return [];
        }

        string json = await FileIO.ReadTextAsync(file);
        return JsonSerializer.Deserialize<List<TaskItem>>(json) ?? [];
    }

    public static async Task SaveAsync(IEnumerable<TaskItem> tasks)
    {
        await SaveLock.WaitAsync();
        try
        {
            string json = JsonSerializer.Serialize(tasks, new JsonSerializerOptions
            {
                WriteIndented = true
            });

            StorageFile file = await ApplicationData.Current.LocalFolder.CreateFileAsync(
                FileName,
                CreationCollisionOption.ReplaceExisting);

            await FileIO.WriteTextAsync(file, json);
        }
        finally
        {
            SaveLock.Release();
        }
    }
}
```

`ApplicationData.Current.LocalFolder` is appropriate here because the app has package identity. `SaveLock` prevents add, delete, and completion operations from writing the same file concurrently. If you later change the distribution model, verify the package identity assumption again instead of copying this storage choice automatically.

Learn more: [Store and retrieve settings and other app data](../../develop/data/store-and-retrieve-app-data) and [ApplicationData.LocalFolder](/en-us/uwp/api/windows.storage.applicationdata.localfolder).

## Ask for the view model

Next, use this prompt:

```
Add MainPageViewModel.

- Expose an ObservableCollection<TaskItem>.
- Add observable properties for the new-task text and status message.
- Add asynchronous commands to add and delete tasks.
- Disable AddTaskCommand when the title is blank.
- Load tasks once when the page starts.
- Save after add, delete, or completion changes.
- Expose a summary and empty-state property for x:Bind.
- Catch storage exceptions only where the UI can report them.
- Build and fix all warnings.
```

The main patterns to inspect in the response are:

```
public ObservableCollection<TaskItem> Tasks { get; } = [];

[ObservableProperty]
public partial string NewTaskTitle { get; set; } = string.Empty;

public string Summary =>
    Tasks.Count == 0
        ? "No tasks yet"
        : $"{Tasks.Count(task => !task.IsComplete)} of {Tasks.Count} remaining";

[RelayCommand(CanExecute = nameof(CanAddTask))]
private async Task AddTaskAsync()
{
    string title = NewTaskTitle.Trim();
    Tasks.Add(new TaskItem { Title = title });
    NewTaskTitle = string.Empty;
    RefreshTaskState();
    await SaveAsync($"Added \"{title}\".");
}

[RelayCommand]
private async Task DeleteTaskAsync(TaskItem task)
{
    Tasks.Remove(task);
    RefreshTaskState();
    await SaveAsync($"Deleted \"{task.Title}\".");
}

private bool CanAddTask() => !string.IsNullOrWhiteSpace(NewTaskTitle);

partial void OnNewTaskTitleChanged(string value)
{
    AddTaskCommand.NotifyCanExecuteChanged();
}
```

Check that the assistant doesn't block asynchronous work with `.Wait()` or `.Result`. Storage operations should be awaited.

The view model can catch storage exceptions when it converts them into a message for the page:

```
private async Task SaveAsync(string successMessage)
{
    try
    {
        await TaskStorage.SaveAsync(Tasks);
        ShowStatus(successMessage);
    }
    catch (Exception ex)
    {
        ShowStatus($"Changes couldn't be saved: {ex.Message}", hasError: true);
    }
}
```

This isn't a silent fallback: the user receives an error, and the view model doesn't claim that the save succeeded.

The commands and `SaveAsync` call two small helpers. `RefreshTaskState` raises change notification for the computed `Summary` property so the UI updates after the task list changes, and `ShowStatus` sets the observable status properties that the page binds to:

```
[ObservableProperty]
public partial string StatusMessage { get; set; } = string.Empty;

[ObservableProperty]
public partial bool IsStatusOpen { get; set; }

[ObservableProperty]
public partial bool HasError { get; set; }

private void RefreshTaskState()
{
    OnPropertyChanged(nameof(Summary));
    OnPropertyChanged(nameof(HasNoTasks));
}

private void ShowStatus(string message, bool hasError = false)
{
    StatusMessage = message;
    HasError = hasError;
    IsStatusOpen = true;
}
```

Because `Summary` is a computed property rather than an `[ObservableProperty]`, you raise its change notification manually whenever `Tasks` changes.

## Build and inspect

Build for x64. Treat warnings as work items, especially binding and nullable-reference warnings:

```
dotnet build -p:Platform=x64
```

Ask the assistant to explain every package it added. For this app, no new package should be needed beyond the Windows App SDK and MVVM Toolkit references in the template.

[Build the accessible and adaptive interface](interface)

## AI-assisted WinUI Tutorial ③：Build the interface（XAML 界面 prompt）

# Build the accessible and adaptive interface

Now ask the assistant to create the page. Name the WinUI controls you want so it doesn't substitute a control from another UI framework.

## Ask for the XAML

Use this prompt:

```
Create MainPage.xaml for TaskTally.

- Use a TextBox with a visible Header and an Add task Button.
- Use ListView for the task collection. Don't wrap it in ScrollViewer.
- In each row, use a CheckBox, task title, and delete Button.
- Use InfoBar for save and error status.
- Use x:Bind and specify Mode for every binding that changes.
- For TextBox.Text, use Mode=TwoWay and
  UpdateSourceTrigger=PropertyChanged.
- Add accessible names and tooltips for icon-only commands.
- Add an empty state.
- At widths below 640 effective pixels, move the Add task button
  below the TextBox and stretch it.
- Use theme resources instead of hard-coded colors.
- Build and fix all XAML compiler and analyzer warnings.
```

Inspect these details in the generated XAML.

### Data entry

```
<TextBox
    x:Name="NewTaskTextBox"
    Header="New task"
    PlaceholderText="For example, review the generated XAML"
    Text="{x:Bind ViewModel.NewTaskTitle, Mode=TwoWay,
                  UpdateSourceTrigger=PropertyChanged}" />
<Button
    x:Name="AddTaskButton"
    Grid.Column="1"
    VerticalAlignment="Bottom"
    AutomationProperties.Name="Add task"
    Command="{x:Bind ViewModel.AddTaskCommand}"
    Content="Add task" />
```

The visible `Header` means the input doesn't rely on placeholder text as its only label. `UpdateSourceTrigger=PropertyChanged` updates the view model as the user types, so the command can enable immediately.

### Task collection

Define a typed data template:

```
<DataTemplate x:Key="TaskTemplate" x:DataType="models:TaskItem">
    <Grid Padding="8" ColumnSpacing="12">
        <Grid.ColumnDefinitions>
            <ColumnDefinition Width="Auto" />
            <ColumnDefinition Width="*" />
            <ColumnDefinition Width="Auto" />
        </Grid.ColumnDefinitions>

        <CheckBox
            VerticalAlignment="Center"
            AutomationProperties.Name="{x:Bind Title}"
            Click="TaskCheckBox_Click"
            IsChecked="{x:Bind IsComplete, Mode=TwoWay}" />
        <TextBlock
            Grid.Column="1"
            VerticalAlignment="Center"
            Text="{x:Bind Title}" />
        <Button
            Grid.Column="2"
            VerticalAlignment="Center"
            AutomationProperties.Name="{x:Bind local:MainPage.DeleteTaskName(Title),
                                                Mode=OneWay}"
            Click="DeleteButton_Click"
            DataContext="{x:Bind}"
            ToolTipService.ToolTip="Delete task">
            <FontIcon Glyph="&#xE74D;" />
        </Button>
    </Grid>
</DataTemplate>
```

Use a static function to include the task title in the delete button's automation name, so a screen reader can distinguish between rows:

```
public static string DeleteTaskName(string title) => $"Delete {title}";
```

Then bind the collection:

```
<ListView
    AutomationProperties.Name="Tasks"
    ItemTemplate="{StaticResource TaskTemplate}"
    ItemsSource="{x:Bind ViewModel.Tasks, Mode=OneWay}"
    SelectionMode="None" />
```

`ListView` provides scrolling and UI virtualization. Wrapping it in a `ScrollViewer` interferes with both.

Learn more: [ListView and GridView](../../develop/ui/controls/listview-and-gridview) and [Data binding with XAML](../../develop/data-binding/data-binding-in-depth).

### Status and empty state

Use `InfoBar` for a nonblocking status message:

```
<InfoBar
    IsClosable="True"
    IsOpen="{x:Bind ViewModel.IsStatusOpen, Mode=TwoWay}"
    Message="{x:Bind ViewModel.StatusMessage, Mode=OneWay}"
    Severity="{x:Bind local:MainPage.StatusSeverity(ViewModel.HasError),
                      Mode=OneWay}" />
```

Use a static function to convert the empty-state Boolean to `Visibility` without adding a converter class:

```
public static Visibility BoolToVisibility(bool value) =>
    value ? Visibility.Visible : Visibility.Collapsed;

public static InfoBarSeverity StatusSeverity(bool hasError) =>
    hasError ? InfoBarSeverity.Error : InfoBarSeverity.Success;
```

```
<TextBlock
    HorizontalAlignment="Center"
    VerticalAlignment="Center"
    Text="Add a task to get started."
    Visibility="{x:Bind local:MainPage.BoolToVisibility(ViewModel.HasNoTasks),
                        Mode=OneWay}" />
```

Run the app before adding data and confirm that the empty state is clear and the **Add task** button is disabled:

![Task Tally in its empty state with a new task text box, a disabled Add task button, and guidance to add a first task.](media/task-tally-empty.png)

### Adaptive layout

Use visual states to move the button below the input:

```
<VisualStateManager.VisualStateGroups>
    <VisualStateGroup>
        <VisualState x:Name="Narrow">
            <VisualState.StateTriggers>
                <AdaptiveTrigger MinWindowWidth="0" />
            </VisualState.StateTriggers>
            <VisualState.Setters>
                <Setter Target="AddTaskButton.(Grid.Row)" Value="1" />
                <Setter Target="AddTaskButton.(Grid.Column)" Value="0" />
                <Setter Target="AddTaskButton.HorizontalAlignment" Value="Stretch" />
            </VisualState.Setters>
        </VisualState>
        <VisualState x:Name="Standard">
            <VisualState.StateTriggers>
                <AdaptiveTrigger MinWindowWidth="640" />
            </VisualState.StateTriggers>
        </VisualState>
    </VisualStateGroup>
</VisualStateManager.VisualStateGroups>
```

Resize the running app across the breakpoint. A responsive claim in a prompt isn't evidence that the layout works.

## Connect view-specific events

The page loads persisted data once and delegates task changes to the view model:

```
public sealed partial class MainPage : Page
{
    public MainPageViewModel ViewModel { get; } = new();

    public MainPage()
    {
        InitializeComponent();
        Loaded += MainPage_Loaded;
    }

    private async void MainPage_Loaded(object sender, RoutedEventArgs e)
    {
        Loaded -= MainPage_Loaded;
        await ViewModel.InitializeAsync();
        NewTaskTextBox.Focus(FocusState.Programmatic);
    }

    private async void TaskCheckBox_Click(object sender, RoutedEventArgs e)
    {
        await ViewModel.TaskCompletionChangedAsync();
    }

    private async void DeleteButton_Click(object sender, RoutedEventArgs e)
    {
        if (sender is Button { DataContext: TaskItem task })
        {
            await ViewModel.DeleteTaskCommand.ExecuteAsync(task);
        }
    }
}
```

Event handlers with an `async void` return type are appropriate here because XAML events require `void`. Other asynchronous methods in the app return `Task`.

## Build and run

Build the app, launch it through its package, and test every acceptance criterion that is now implemented:

1.  Add a task with the mouse.
2.  Add a task using only the keyboard.
3.  Complete and delete a task.
4.  Close and restart the app to verify persistence.
5.  Resize the window below and above 640 effective pixels.
6.  Switch between light, dark, and a contrast theme.

[Catch an AI mistake and verify the finished app](verify)

## AI-assisted WinUI Tutorial ④：Verify and refine（识破 AI 错误与最终验证）

# Catch an AI mistake and verify the app

Generated code is ready for review, not automatically ready to ship. In this final step, you practice detecting a plausible framework mistake and verify Task Tally beyond compilation.

## Deliberately test the assistant

Start a new conversation with your assistant so it doesn't rely on the constraints from earlier prompts. Ask:

```
Add a confirmation dialog before deleting a task from my Windows XAML app.
Show only the using directives and the dialog construction code.
```

An unconstrained assistant might return:

```
using Windows.UI.Xaml.Controls;

var dialog = new ContentDialog
{
    Title = "Delete task?",
    PrimaryButtonText = "Delete",
    CloseButtonText = "Cancel"
};
```

This is a UWP namespace. `ContentDialog` also exists in WinUI 3, which makes the error easy to miss in a code review.

For this project, the namespace must be:

```
using Microsoft.UI.Xaml.Controls;

var dialog = new ContentDialog
{
    Title = "Delete task?",
    PrimaryButtonText = "Delete",
    CloseButtonText = "Cancel",
    XamlRoot = this.XamlRoot
};
```

The WinUI 3 [ContentDialog](/en-us/windows/windows-app-sdk/api/winrt/microsoft.ui.xaml.controls.contentdialog) reference URL includes `microsoft.ui.xaml.controls`. The UWP [ContentDialog](/en-us/uwp/api/windows.ui.xaml.controls.contentdialog) reference uses `windows.ui.xaml.controls`.

This is why "the type exists in Windows documentation" isn't enough. Check the framework, namespace, version, and app model.

## Use a framework check for generated code

When the assistant adds a Windows API, inspect it with these questions:

| Check | What to look for |
| --- | --- |
| Framework | Is the documentation for WinUI 3 and the Windows App SDK? |
| Namespace | Does UI code use `Microsoft.UI.Xaml`, not `Windows.UI.Xaml` or `System.Windows`? |
| Version | Is the API available in the Windows App SDK version referenced by the project? |
| App model | Does the API require package identity, an app capability, or window initialization? |
| Threading | Must the call run on the UI thread? Is asynchronous work awaited? |
| UX  | Is there a built-in WinUI control or pattern for the scenario? |
| Accessibility | Does the generated UI have names, labels, keyboard access, and visible focus? |
| Evidence | Did you build, run, and exercise the changed path? |

Ask the assistant to provide the Learn URL that supports its choice, and then open the URL yourself.

## Verify Task Tally

Run a final verification pass:

1.  Delete the app's local data or start with a fresh install. Confirm that the empty state appears and that entering only spaces keeps **Add task** disabled.
2.  Add several tasks, mark one complete, and delete another. Confirm that the remaining count updates and the correct item is removed.
3.  Restart the app. Confirm that task titles and completion states are restored.
4.  Add `if (System.Diagnostics.Debugger.IsAttached) throw new IOException("Test save failure.");` as the first line of `TaskStorage.SaveAsync`, rebuild, and run the app in the debugger. Trigger a save and confirm that the `InfoBar` reports the failure instead of a successful save. Then remove the temporary condition and rebuild.
5.  Navigate through every interactive element with Tab and Shift+Tab.
6.  Use a screen reader or Accessibility Insights for Windows to inspect names, roles, and focus order.
7.  Resize the app, test light, dark, and contrast themes, and build for x64 with no compiler, XAML, binding, or analyzer warnings.

Learn more: [Accessibility overview](../../design/accessibility/accessibility-overview) and [Accessibility testing](../../design/accessibility/accessibility-testing).

## Refine the prompt, not just the code

If a check fails, save both the correction and the reason in your next prompt:

```
The generated code used Windows.UI.Xaml.Controls, which is the UWP
namespace. This project is WinUI 3. Replace it with the corresponding
Microsoft.UI.Xaml API, verify the API in the Windows App SDK reference,
build the x64 project, and explain why the original namespace was wrong.
```

This gives the assistant useful evidence and reinforces the project boundary. For a longer-lived project, put stable constraints such as the framework, packaging model, target architecture, and build command in the repository instructions that your coding assistant reads.

## Next steps

You have built a small WinUI 3 app and practiced a workflow you can reuse:

> **Ask → Generate → Build → Inspect → Verify → Refine**

Continue with:

-   [Build a WinUI 3 notes app](../winui-notes/intro) for a deterministic, code-focused introduction to XAML, navigation, and file storage.
-   [Data binding, dependency injection, and unit testing in WinUI](../winui-mvvm-toolkit/intro) for a larger MVVM architecture.
-   [WinUI 3 Gallery](../../dev-tools/samples#winui-3-gallery) to verify controls and interaction patterns in a running sample.
-   [Windows App SDK API reference](/en-us/windows/windows-app-sdk/api/winrt/) to confirm generated API choices.

## Human-centered design for agents（以 Fluent UI 为基础的 agent 设计指南）

# Human-centered design for agents

Designing a great agent experience goes beyond crafting the right prompt. It means building a complete interaction system where every surface, response, and failure state work together to support the user. This article introduces the design tools and principles that help you do that—from the [Fluent UI components](https://developer.microsoft.com/en-us/fluentui#/) that provide visual consistency to the lifecycle design patterns that keep users confident from first interaction to error recovery.

## Fluent UI

Fluent UI provides the visual and behavioral foundation for agents. Its components are reusable and accessible. When you design with Fluent UI, you're working within a system that's already aligned with Microsoft's visual language. That means less customization overhead and more consistency for users across the Microsoft 365 ecosystem.

-   **Design for consistency and coherence.** Use Fluent UI controls to maintain visual and behavioral alignment across Microsoft's agents and the broader Microsoft Copilot ecosystem. When users move between agents, familiar components reduce cognitive load and build trust.
    
-   **Design for accessibility and responsiveness.** Adopt Fluent UI React v9 components. Version 9 delivers improved accessibility support, responsive behavior, and better performance compared to earlier versions. For a designer audience, this means your layouts adapt correctly across screen sizes and input modalities without requiring custom overrides.
    
-   **Design for component selection and customization.** The [Fluent UI Web Components library](https://developer.microsoft.com/fluentui#/get-started/webcomponents) is your source of truth for available patterns. It includes toggle buttons, compound buttons, dialogs, menus, tabs, and related primitives. Start from these patterns before introducing custom components.
    
-   **Design for performance and optimization.** Minimize bundle size through intentional component usage. Avoid unnecessary overrides. Rely on Fluent's theming and token system for visual customization instead of hardcoded styles—this keeps your agent consistent with future platform updates.
    

### Important principles for agents

When designing agents, it's important for them to be trustworthy, honest about their nature, and designed with awareness of their broader impact. Three core principles can help guide your design decisions. Agents should be:

-   **Built for intent.** Agents support the user, they don't replace judgment. It's important to clearly communicate capabilities and limitations, keep outputs editable and provide visible controls for refinement, and design interactions that reinforce user ownership. In practice, this principle means using language like "Summarize with Copilot" rather than "Copilot, summarize", keeping the user as the one initiating action.
    
-   **Differentiated from humans.** Agents generate responses, they don't think or feel. Use neutral, technology-oriented language. Avoid emotional or human framing. Keep tone transparent and task-focused. Avoid words like "understand," "think," or "feel"; use words like "process" or "analyze" instead.
    
-   **Bias resistant.** Agent outputs might impact more than the primary user. Design with awareness of how content might be shared or reused. Anticipate risks and include mechanisms for review and correction. Ask your team: Who else might see or act on this output? What are the unintended consequences if the agent fails or is misused?
    

For additional guidance about responsible agent design, refer to the article [When AI joins the team: Three principles for responsible agent design](https://microsoft.design/articles/principles-for-responsible-agent-design/).

## Designing across the lifecycle

Design agent experiences as complete interaction systems, not isolated prompts. Each agent should support the full user journey—from first exposure and expectation setting, through active collaboration, to correction and recovery when outputs are imperfect. Designing across these stages ensures clarity, trust, and sustained usability.

### First-run experience

The first interaction sets the tone for the entire agent relationship. When users access the agent for the first run:

-   **Clearly communicate what it's designed to help with.** Provide example prompts, common use cases, and visible entry points that guide users toward meaningful tasks.
-   **Set expectations about output quality.** Clarify that responses might vary and that outputs can require review or refinement. Avoid overstating capability.
-   **Reduce ambiguity and encourage exploration.** Early transparency builds trust, reduces misuse, and helps users form accurate mental models of how the system functions.

### During interaction

While users actively work with the agent:

-   **Align with established application patterns.** Controls, layout, and terminology should feel consistent with the surrounding product environment.
-   **Support iterative refinement.** Users should be able to adjust prompts, narrow scope, request clarifications, or edit generated content directly. The interaction should feel collaborative rather than transactional.
-   **Surface content when it's relevant.** If the agent relies on specific files, selections, or data sources, identify that information clearly. Maintaining responsiveness, accessibility, and predictable behavior is essential to sustaining user confidence.

### When the system is wrong

Agent outputs are occasionally incomplete, inaccurate, or misaligned with intent:

-   **Provide clear and efficient correction pathways.** Users should be able to regenerate responses, revise prompts, or manually edit outputs without friction. Avoid forcing users to restart workflows.
-   **Surface contextual signals.** Where appropriate, provide referenced data or assumptions to help users understand why a response was generated. Transparency and recoverability reinforce user control and prevent frustration.

## Related content

-   [When AI joins the team: Three principles for responsible agent design](https://microsoft.design/articles/principles-for-responsible-agent-design/). Explore the core principles of responsible agent design, including building for intent, differentiating from humans, and designing for bias resistance.
-   [Adaptive Cards for agent design](adaptive-cards-for-agent-design). Learn how to use Adaptive Cards to create rich, interactive responses in your agent experiences, with guidance on design patterns and best practices.
-   [ISV UX guidance for copilot experiences](/en-us/microsoft-cloud/dev/copilot/isv/ux-guidance). User experience frameworks, foundational principles, and collaborative user experience tips for building custom Copilot experiences.
-   [Export and import copilot components](/en-us/microsoft-copilot-studio/authoring-export-import-copilot-components). Managing and reusing components across copilot solutions in Microsoft Copilot Studio.
-   [Microsoft Teams Adaptive Card Samples](https://github.com/OfficeDev/Microsoft-Teams-Adaptive-Card-Samples/tree/main/samples). Starter templates for Adaptive Cards in Teams and Copilot experiences.
-   [Adaptive Cards designer](https://adaptivecards.microsoft.com/designer.html). Browser-based tool for prototyping and testing Adaptive Card layouts.

## System prompt engineering（Fluent 2 官网 Content Engineering 板块）

# System prompt engineering

System prompt engineering is the practice of defining the instructions that shape how an AI system behaves. It is one way designers can influence model output before someone sends a request.

* * *

## What is a system prompt?

A system prompt, also called a system message, system instruction, or meta-prompt, is a set of natural-language instructions that tells an AI system how to behave and perform. It runs behind the scenes, but it shapes every response people receive.

When someone sends a message, that input is processed in the context of the system prompt. A system prompt can govern:

-   What the AI system's role and purpose are
-   How it should respond and what it should avoid
-   What tone and personality it should express
-   What format its responses should follow

System prompts require clear information architecture, precise and consistent language, and concise writing. They are also a shared design artifact, requiring collaboration with product managers, engineers, and applied scientists for refinement.

* * *

## Structure a system prompt

Start by organizing a system prompt into four components: role, task, rules, and examples. This structure makes the prompt easier to test, scale, and iterate.

| Component | Description |
| --- | --- |
| Role | Defines the AI system's baseline persona, purpose, and point of view so its responses match expectations. |
| Task | Defines the specific action the AI system performs. |
| Rules | Specifies how the task should be accomplished, including guardrails that prevent harmful output. |
| Example output | Gives the system an examp

## Define prompts for complex tasks（Fluent 2 官网 Content Engineering 板块）

# Define prompts for complex tasks

Complex tasks fail when prompts assume one-step intent. Design them as explicit multi-step behaviors with clear context assumptions and explicit output contracts.

For complex tasks, structure matters as much as wording. You need ordered steps, context layers, and clear handling for unknowns.

* * *

## Three context layers

A complex prompt should account for three layers of context. These layers change what good output looks like.

| Layer | What it includes | Why it matters |
| --- | --- | --- |
| Internal | Intent, role, preferences, emotional state, experience level. | Changes the level of scaffolding and tone you need. |
| Here and now | Time pressure, constraints, previous turns, available resources. | Changes what is practical in the moment. |
| Out there | Audience, stakeholders, stakes, risk profile, organizational norms. | Changes the consequences of a wrong or incomplete answer. |

If you remove these layers and scoring does not change, your prompt is testing phrasing, not scenario quality.

* * *

## Complex-task structure

Use the same Role → Task → Rules → Example output frame, then add explicit step structure inside Task and Rules.

1.  Define one trigger for the complex task.
2.  Break the task into ordered sub-steps.
3.  Define what each step must produce.
4.  State when to stop and ask for clarification.
5.  Include one example output that matches the required format.

Do not combine multiple unrelated workflows in one pattern. If the trigger ch
