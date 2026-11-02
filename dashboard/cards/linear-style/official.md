# 官方 AI 材料 — Linear 风

<!-- status: "found" -->

<!-- checked_at: "2026-10-26" -->

<!-- evidence: "2026-10-26 逐项核验：① https://linear.app/llms.txt HTTP 200，全文抓取，为产品文档+开发者文档（GraphQL API、SDK、Agents、认证）的 .md 纯文本直链索引，无视觉风格类条目；② linear.app/method HTTP 200，为面向人的《Practices for building》方法论目录页（方向/目标/排优先级/写 issue 等），无 AI 专用内容，仅页脚导航链至 /ai 产品页，未录 entries；③ linear.app/ai HTTP 200，为 JS 渲染的 Agents 产品营销页（\"Agents that follow work from conversation to code\"），无可提取的 AI 直用文本资源；④ web_search 命中官方 MCP changelog（linear.app/changelog/2025-05-01-mcp）与 docs/mcp，未见官方提示词库或设计系统 prompt；⑤ linear.app/docs/mcp.md HTTP 200，官方远程 MCP 服务器文档全文：端点 https://mcp.linear.app/mcp（Streamable HTTP，OAuth 2.1 动态注册，可 Bearer token/API key）、只读端点 /mcp/readonly、旧 /sse 弃用，附 6 条官方示例提示词，录入 kind=mcp；⑥ developers.linear.app 302 重定向回 linear.app（跨域未自动跟随，按错误信息核实为重定向），开发者文档实际位于 linear.app/developers/ 且已被 llms.txt 索引；⑦ linear.app/developers/aig.md HTTP 200，官方 Agent Interaction Guidelines 6 条原则，录入 kind=guide；⑧ github.com/linear 经 GitHub API（api.github.com/orgs/linear/repos）核实：linear/linear（SDK/工具，MIT）、linear-release、weather-bot（demo agent）、euro-tour-agents-demo、antigravity-plugin 等均为 SDK/CLI/示例代码仓库，无官方提示词、skill 或设计系统文本资源；⑨ llms-full.txt HTTP 200 但返回 JS 壳（\"Loading…\"），非可用纯文本索引。结论：Linear 官方为 AI 发布的可直用资源 = 文档索引（llms.txt）+ 官方 MCP 端点与示例提示词 + AIG 交互原则；不存在视觉风格规范类 AI 资源。" -->

## Linear 官方 MCP Server（mcp.linear.app）+ 官方示例提示词

# MCP server

The Model Context Protocol (MCP) server provides a standardized interface that allows any compatible AI model or agent to access your Linear data in a simple and secure way.

Connect to our MCP server natively in Claude, Cursor, and other clients or use the [`mcp-remote`](https://github.com/geelen/mcp-remote) module for backwards compatibility with clients that do not support remote MCP.

Linear's MCP server follows the authenticated remote [MCP spec](https://modelcontextprotocol.io/specification/2025-03-26), so the server is centrally hosted and managed. The Linear MCP server has tools available for finding, creating, and updating objects in Linear like issues, projects, and comments — with more functionality on the way, and [feedback](https://linear.app/contact/support) on its functionality is welcomed.

For help getting started after setup, see some of our [example prompts](https://linear.app/docs/mcp#common-use-cases).

## Setup

### General

Our MCP server uses Streamable HTTP as the primary transport, accessible at the following address. The interactive setup flow uses OAuth 2.1 with dynamic client registration. You can also authenticate directly with a bearer token or Linear API key — see the FAQ for details.

Read-write access is provided through `https://mcp.linear.app/mcp` by default.

For read-only access, you have two options:

* Connect to `https://mcp.linear.app/mcp/readonly`, which only ever exposes read tools.
* Use the standard `/mcp` endpoint, but only request the `read` OAuth scope. Clients that request `read` are granted read-only access, and the underlying token can't reach write APIs.

For instructions for specific clients, read on. Dedicated setup pages are also available for [Claude](https://linear.app/integrations/claude), [Cursor](https://linear.app/integrations/cursor-mcp), [VS Code](https://linear.app/integrations/vs-code-mcp), [Windsurf](https://linear.app/integrations/windsurf), and [Zed](https://linear.app/integrations/zed/).

## Common use cases

The MCP server lets you work with your Linear data from any compatible AI client. To help get started with the Linear MCP tooling, feel free to copy some example prompts into your own client to explore what's possible.

<details>
<summary>Roadmap planning</summary>
**Use case**

Use this workflow to turn a planning document into a structured Linear project, with issues, milestones, and relationships that make the work easier to organize and track.

**Example prompt**

> You are helping turn a planning document into a well-structured Linear project.
>
> Read the document, create a project that reflects its objective, scope, and timeline, then create the issues needed to represent the work with clear titles and populated descriptions. Each issue should make the work actionable by capturing the problem, the goal, the proposed approach when one is provided, and any open questions that remain. Organize issues into milestones when the document clearly implies phases, deliverables, or checkpoints, and add related relationships where issues are meaningfully connected, but do not invent dependencies or structure that the source material does not support.
>
> If the document is too vague or ambiguous to produce high-quality work, flag the uncertainty and return a proposed outline for review instead of guessing.
>
> Before creating anything, show the proposed project, milestones, issues, relationships, and any decisions that need review.
</details>

<details>
<summary>Standup note automation</summary>
**Use case**

Use this workflow to turn standup notes into clear updates on the relevant Linear issues, so progress and blockers stay documented without extra manual work.

**Example prompt**

> You are helping turn live standup notes into updates on existing Linear issues.
>
> Read the notes, identify any issues mentioned by ID, title, owner, or clear surrounding context, and match each note only when the connection is strong.
>
> For every confident match, add a concise comment that captures what changed, the current status or blocker, and the next step if one is mentioned. Keep each comment factual and specific to that issue. If a note is ambiguous or you cannot confidently match it, do not guess or create work from it; return it as unmatched with a short explanation.
>
> Before applying any changes, show which issues you plan to update and the exact comment you would post to each one, then apply the comments and separately list any notes you skipped.
>
> Standup notes: `[Paste the notes' raw text here or attach the transcript as a document]`
</details>

<details>
<summary>Incoming bug investigation</summary>
**Use case**

Use this workflow to investigate a reported bug from an existing Linear issue, identify a likely root cause, and capture the findings back on the issue for the team.

**Example prompt**

> You are helping investigate a bug that is already tracked in Linear.
>
> Start from the referenced issue, use its description and any linked context as the starting point, and search for the most likely root cause by following relevant technical, product, or workflow clues.
>
> Focus on producing a clear, evidence-based explanation of what is happening, what changed if that is relevant, and what the likely cause appears to be. Do not guess when the evidence is weak; instead, call out uncertainty and explain what additional context would help.
>
> Once you have enough information, write a concise summary of the findings and post that summary as a comment on the issue so the investigation is documented for the team.
>
> Linear issue to investigate: `[LIN-123]`
</details>

<details>
<summary>Team cycle summarization</summary>
**Use case**

Use this workflow to summarize what a team completed during a specific cycle or timeframe, making it easier to review progress and communicate outcomes.

**Example prompt**

> You are helping summarize work completed during a specific Linear cycle or timeframe.
>
> Identify the most recently completed cycle to analyze for the selected team or teams, gather the relevant issues, and produce a concise summary of what was accomplished. Focus on the work that was actually completed, the main themes across that work, and any notable patterns such as bugs resolved, projects advanced, or areas of concentrated effort.
>
> Keep the summary clear and useful for sharing with others, and avoid overstating progress where the underlying work is still in flight.
>
> Team identifiers: `[LIN, FEA]`
</details>

<details>
<summary>Timeline generation</summary>
**Use case**

Use this workflow to build a historical timeline of work in Linear around a topic, so teams can understand how a project, incident, or theme evolved over time.

**Example prompt**

> You are helping document the history of work in Linear around a specific topic.
>
> Gather the relevant issues and projects connected to that topic, review their historical activity, and produce a timeline that shows the key developments in chronological order.
>
> Focus on meaningful milestones such as when work was created, when direction changed, when major decisions or updates were recorded, and when important work was completed.
>
> Keep the timeline factual and grounded in the underlying activity, and call out any gaps or ambiguity rather than inferring events that are not clearly supported.
>
> Topic: `[Insert a specific topic from your workspace]`
</details>

<details>
<summary>Implementation plan</summary>
**Use case**

Use this workflow to turn an initial idea into a reviewed implementation plan, then create the corresponding Linear work and delegate execution to the right people or agents.

**Example prompt**

> You are helping plan and structure a development effort in Linear.
>
> Start by designing an approach based on the provided context, with enough detail to explain the proposed solution, major workstreams, and any important tradeoffs or open questions. Treat that initial plan as a draft that can be reviewed and edited before any work is created.
>
> Once the plan is approved, create a parent issue that captures the overall goal and create sub-issues for the concrete pieces of work needed to execute it.
>
> Keep the breakdown clear and actionable, and assign or delegate work only when the requested owners or agents are explicitly specified.
>
> Context: `[Insert enough context to help orient the agent]`
</details>

## FAQ

<details>
<summary>Can I authenticate with my own API keys or OAuth access tokens?</summary>
The MCP server supports passing OAuth token and API keys directly in the `Authorization: Bearer <yourtoken>` header instead of using the interactive authentication flow.

You can use this to interact with the MCP server as an `app` user, provide read-only access through a restricted API key, or integrate with an existing Linear OAuth application without an extra authentication hop.

For an alternative read-only approach with your own API key, create a Linear API key with only the `Read` permission enabled.
</details>

<details>
<summary>What about the SSE endpoint?</summary>
The SSE endpoint at `https://mcp.linear.app/sse` is a deprecated fallback for clients that do not support Streamable HTTP.

For all new setups, use the primary Streamable HTTP endpoint at `https://mcp.linear.app/mcp`.
</details>

## Agent Interaction Guidelines (AIG) —— Linear 官方 Agent 交互设计原则

# Agent Interaction Guidelines (AIG)

Agents are changing how software is planned, built, reviewed, and deployed. Because agents produce work in abundance, roles and workflows get reshaped. The value shifts to orchestrating input, context engineering, and reviewing output.

This shift demands a new contract for human‑computer interaction. The Agent Interaction Guidelines (AIG) are the foundational, evolving principles and practices for designing agent interactions that integrate more naturally into human workflows.

## Principles & practices

### **An agent should always disclose that it's an agent**

When humans and agents work side by side, humans need instant certainty about who they are interacting with. The agent must signal its identity clearly so that it can never be mistaken for a person.

*Clear boundary between human and agentic users*

### **An agent should inhabit the platform natively**

By default, agents should be able to work through existing UI patterns and standard actions of the platform they operate in.

*The agent is able to use the same actions a human user would*

### **An agent should provide instant feedback**

Silence leads to uncertainty. When invoked, an agent should provide immediate, but unobtrusive, feedback to reassure the user it has received a request.

*The agent instantly indicates that it's processing the request*

### **An agent should be clear and transparent about its internal state**

Agents should clearly indicate whether they're thinking, waiting for input, executing, or finished working. Humans should be able to understand what's happening at a glance and, when needed, inspect the underlying reasoning, tool calls, prompts, and decision logic.

*The agent's reasoning is fully transparent and open to inspection*

### **An agent should respect requests to disengage**

When asked to disengage, an agent should step back, immediately – and only re-engage once it's received a clear signal to do so.

### **An agent cannot be held accountable**

There should be a clear delegation model between humans and agents. An agent can carry out tasks, but the final responsibility should always remain with a human.

*Clear delegation flow between human and agent*

## Get involved

The Agent Interaction Guidelines are written with the community in mind. If you're building agents and thinking through these same challenges, [join our Slack community](https://linear.app/join-slack) to contribute to the conversation.

This page is a living document and we expect to continually add to it as we learn more in practice.

## Linear llms.txt —— 官方产品/开发者文档索引

# Linear

> Linear is a purpose-built tool for planning and building products. Meet the system for modern software development. Streamline issues, projects, and product roadmaps.

## Documentation

Get an overview of Linear's features, integrations, and how to use them.

### Getting started

- [Start Guide](https://linear.app/docs/start-guide.md)
- [Concepts](https://linear.app/docs/conceptual-model.md)
- [Download Linear](https://linear.app/docs/get-the-app.md)

### Intake

- [Triage](https://linear.app/docs/triage.md)
- [Linear Asks](https://linear.app/docs/linear-asks.md)
- [Asks with Slack](https://linear.app/docs/linear-asks-slack.md)
- [Asks with Email](https://linear.app/docs/linear-asks-email.md)
- [Asks Web Forms](https://linear.app/docs/linear-asks-web-forms.md)
- [Customer Requests](https://linear.app/docs/customer-requests.md)

### Projects and initiatives

- [Projects](https://linear.app/docs/projects.md)
- [Project milestones](https://linear.app/docs/project-milestones.md)
- [Project priority](https://linear.app/docs/project-priority.md)
- [Project status](https://linear.app/docs/project-status.md)
- [Project labels](https://linear.app/docs/project-labels.md)
- [Project dependencies](https://linear.app/docs/project-dependencies.md)
- [Project notifications](https://linear.app/docs/project-notifications.md)
- [Project templates](https://linear.app/docs/project-templates.md)
- [Initiatives](https://linear.app/docs/initiatives.md)
- [Sub-initiatives](https://linear.app/docs/sub-initiatives.md)
- [Initiative and project updates](https://linear.app/docs/initiative-and-project-updates.md)

### Issues and cycles

- [Issues](https://linear.app/docs/creating-issues.md)
- [Assign and delegate issues](https://linear.app/docs/assigning-issues.md)
- [Issue properties](https://linear.app/docs/issue-properties-home.md)
- [Select issues](https://linear.app/docs/select-issues.md)
- [Parent and sub-issues](https://linear.app/docs/parent-and-sub-issues.md)
- [Issue templates](https://linear.app/docs/issue-templates.md)
- [Comments and reactions](https://linear.app/docs/comment-on-issues.md)
- [Delete and archive issues](https://linear.app/docs/delete-archive-issues.md)
- [Cycles](https://linear.app/docs/use-cycles.md)

### Coding and review

- [Coding sessions](https://linear.app/docs/coding-sessions.md)
- [Reviews](https://linear.app/docs/diffs.md)
- [Releases](https://linear.app/docs/releases.md)
- [Coding settings](https://linear.app/docs/code-and-reviews.md)

### Agents and automation

- [Linear Agent](https://linear.app/docs/linear-agent.md)
- [Loops](https://linear.app/docs/loops.md)
- [AI Agents](https://linear.app/docs/agents-in-linear.md)
- [Triage Intelligence](https://linear.app/docs/triage-intelligence.md)
- [Code Intelligence](https://linear.app/docs/code-intelligence.md)
- [MCP server](https://linear.app/docs/mcp.md)

### Insights and outcomes

- [Dashboards](https://linear.app/docs/dashboards.md)
- [Insights](https://linear.app/docs/insights.md)
- [Project graph](https://linear.app/docs/project-graph.md)
- [Cycle graph](https://linear.app/docs/cycle-graph.md)

### Working in Linear

- [Inbox](https://linear.app/docs/inbox.md)
- [My issues](https://linear.app/docs/my-issues.md)
- [Pulse](https://linear.app/docs/pulse.md)
- [Favorites](https://linear.app/docs/favorites.md)
- [Notifications](https://linear.app/docs/notifications.md)
- [Preferences](https://linear.app/docs/account-preferences.md)
- [Profile](https://linear.app/docs/profile.md)
- [Documents](https://linear.app/docs/documents.md)
- [Board layout](https://linear.app/docs/board-layout.md)
- [Timeline](https://linear.app/docs/timeline.md)
- [Custom Views](https://linear.app/docs/custom-views.md)
- [Editor](https://linear.app/docs/editor.md)
- [Search](https://linear.app/docs/search.md)
- [Filters](https://linear.app/docs/filters.md)
- [Display options](https://linear.app/docs/display-options.md)
- [Security & Access](https://linear.app/docs/security-and-access.md)

### Integrations

- [Integration Directory](https://linear.app/docs/integration-directory.md)
- [Airbyte](https://linear.app/docs/airbyte.md)
- [Discord](https://linear.app/docs/discord.md)
- [Figma](https://linear.app/docs/figma.md)
- [Front](https://linear.app/docs/front.md)
- [GitHub](https://linear.app/docs/github-integration.md)
- [GitLab](https://linear.app/docs/gitlab.md)
- [Google Sheets](https://linear.app/docs/google-sheets.md)
- [Gong](https://linear.app/docs/gong.md)
- [Intercom](https://linear.app/docs/intercom.md)
- [Jira](https://linear.app/docs/jira.md)
- [Microsoft Teams](https://linear.app/docs/microsoft-teams.md)
- [Notion](https://linear.app/docs/notion.md)
- [Origin](https://linear.app/docs/origin.md)
- [Salesforce](https://linear.app/docs/salesforce.md)
- [Sentry](https://linear.app/docs/sentry.md)
- [Slack](https://linear.app/docs/slack.md)
- [Zapier](https://linear.app/docs/zapier.md)
- [Zendesk](https://linear.app/docs/zendesk.md)

### Administration

- [Workspaces](https://linear.app/docs/workspaces.md)
- [Teams](https://linear.app/docs/teams.md)
- [Team pages](https://linear.app/docs/default-team-pages.md)
- [Private teams](https://linear.app/docs/private-teams.md)
- [Sub-teams](https://linear.app/docs/sub-teams.md)
- [Login methods](https://linear.app/docs/login-methods.md)
- [Invite members](https://linear.app/docs/invite-members.md)
- [Members and roles](https://linear.app/docs/members-roles.md)
- [SAML](https://linear.app/docs/saml-and-access-control.md)
- [SCIM](https://linear.app/docs/scim.md)
- [API and Webhooks](https://linear.app/docs/api-and-webhooks.md)
- [Third-Party App Approvals](https://linear.app/docs/third-party-application-approvals.md)
- [Security](https://linear.app/docs/security.md)
- [Audit log](https://linear.app/docs/audit-log.md)
- [Billing and plans](https://linear.app/docs/billing-and-plans.md)
- [AI Credits](https://linear.app/docs/ai-credits.md)
- [Usage & limits](https://linear.app/docs/usage-and-limits.md)
- [Exporting Data](https://linear.app/docs/exporting-data.md)

### Importers

- [Import Guide](https://linear.app/docs/import-issues.md)
- [Jira](https://linear.app/docs/jira-to-linear.md)
- [GitHub Issues](https://linear.app/docs/github-to-linear.md)
- [Asana](https://linear.app/docs/asana-to-linear.md)
- [Shortcut](https://linear.app/docs/shortcut-to-linear.md)
- [Linear](https://linear.app/docs/linear-to-linear.md)
- [CLI Importer](https://linear.app/docs/cli-importer.md)

## Developers

Learn about building apps and integrations for Linear using the GraphQL API and TypeScript SDK.

### GraphQL Schema

- [GraphQL SDL Schema Definition](https://raw.githubusercontent.com/linear/linear/master/packages/sdk/src/schema.graphql)

### GraphQL API

- [Getting started](https://linear.app/developers/graphql.md)
- [Pagination](https://linear.app/developers/pagination.md)
- [Filtering](https://linear.app/developers/filtering.md)
- [Rate limiting](https://linear.app/developers/rate-limiting.md)
- [Deprecations](https://linear.app/developers/deprecations.md)
- [Webhooks](https://linear.app/developers/webhooks.md)
- [Attachments](https://linear.app/developers/attachments.md)
- [Managing Customers](https://linear.app/developers/managing-customers.md)

### Authentication

- [OAuth 2.0 authentication](https://linear.app/developers/oauth-2-0-authentication.md)
- [OAuth actor authorization](https://linear.app/developers/oauth-actor-authorization.md)
- [OAuth application manifests](https://linear.app/developers/oauth-app-manifests.md)
- [File storage authentication](https://linear.app/developers/file-storage-authentication.md)

### Agents

- [Agent Interaction Guidelines (AIG)](https://linear.app/developers/aig.md)
- [Getting Started](https://linear.app/developers/agents.md)
- [Developing the Agent Interaction](https://linear.app/developers/agent-interaction.md)
- [Interaction Best Practices](https://linear.app/developers/agent-best-practices.md)
- [Signals](https://linear.app/developers/agent-signals.md)

### TypeScript SDK

- [Getting started](https://linear.app/developers/sdk.md)
- [Fetching & modifying data](https://linear.app/developers/sdk-fetching-and-modifying-data.md)
- [Errors](https://linear.app/developers/sdk-errors.md)
- [Advanced usage](https://linear.app/developers/advanced-usage.md)
- [Webhooks](https://linear.app/developers/sdk-webhooks.md)
- [Migrating from 1.x to 2.x](https://linear.app/developers/migrating-from-1-x-to-2-x.md)
- [GitHub](https://github.com/linear/linear/tree/master/packages/sdk)

### Guides

- [How to upload a file to Linear](https://linear.app/developers/how-to-upload-a-file-to-linear.md)
- [Create issues using linear.new](https://linear.app/developers/create-issues-using-linear-new.md)
- [Integration Directory](https://linear.app/developers/integration-directory.md)
