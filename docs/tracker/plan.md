# go-build-it — Phased delivery plan

Status: Draft · 2026-11-30 · Based on [requirements rev 10](../requirements.md) and [Approach A mockups, archived](../mockups/archive/a-mission-control/desktop.html) · [screens as built](../mockups/index.html) · Live status: [tracker](index.html)

## 1. How this plan is built

- **Approach A is the UI baseline.** Every UI task names the Approach A view it implements (desktop `A-v01`…`A-v14` plus detail views `02b`, `03b`, `04b`, `05b`, `12b`; mobile `A-M1`…`A-M11`).
- **Every requirement maps to at least one task.** The tracker's *Requirement coverage* tab checks this.
- **Each phase ends at a review gate (◆),** the same mechanism the app itself provides (FR-115). A gate passes only when the owner approves it.
- **The MVP is the desktop app at the end of P5.** Mobile (P6), observability UI (P7), docs/UAT/auto-update (P8) and experimental features (P9) follow.
- **Simple path first.** Harness compaction is the MVP default; smart handoffs and attachable headed sessions are experimental (P9), as decided in rev 2.
- **Rev 3 (P10–P15): herdr and per-project teams.** P0–P9 delivered rev 2. Rev 3 makes [herdr](https://herdr.dev) the only agent backend ([ADR-009](../decisions/ADR-009-herdr-backend.md)) and replaces global teams with per-project team members made from global persona archetypes ([ADR-010](../decisions/ADR-010-project-team-members.md)). It starts with a spike and redesigned mockups (P10), then builds the runtime (P11), teams (P12), members on herdr (P13), the live terminal and UI (P14), and docs, UAT and the upstream watch (P15). Rev 3 phases are not MVP-flagged: the MVP shipped with P5.
- **Rev 4 (P16): change log and guided updates** ([ADR-011](../decisions/ADR-011-changelog-guided-updates.md)).
- **Rev 5 (P17–P18): doctor, AI-agent install and Learn** ([ADR-012](../decisions/ADR-012-doctor-and-learning.md)). P17 makes the doctor prove that gbi can start herdr and a harness, and explain failures to a person or an AI agent; it adds the install that works from the GitHub URL alone. P18 adds lessons with a coach panel and a practice project, driving gbi from your AI harness, and *How go-build-it thinks*.
- **Rev 6 (P19): folder trust** ([ADR-013](../decisions/ADR-013-folder-trust.md)). go-build-it answers a harness's "trust this folder" prompt for the folders it created, so members, helpers and the doctor start without a person. Other prompts stay with the person.
- **Rev 7 (P20): project documents** ([ADR-014](../decisions/ADR-014-project-documents.md)). Artifacts gets six sub-tabs: HTML entry points for requirements, mockups, plan and tracker, chosen explicitly; labels for every file, set through the CLI; a sandboxed viewer that follows links; Compare for mockups and the real app; traceability.
- **Rev 8 (P21): tabs from docs/gbi.toml** ([ADR-014](../decisions/ADR-014-project-documents.md), amended). Each project decides its Artifacts sub-tabs: its own roles such as vision, their order, their names, and leaving out roles it doesn't use.
- **Rev 9 (P22–P23): starter personas and standards; remote access** ([ADR-015](../decisions/ADR-015-remote-access.md)). P22 gives the six starter archetypes full role instructions, upgrades them in place when never edited, and preloads the starter standards on new installations. P23 proves go-build-it is served on the tailnet, is this go-build-it and is private, never takes another service's address, and shows a QR code for a phone.
- **Rev 10 (P24): model discovery and the landing link.** Archetypes and members choose their model from the list each harness offers (asked from the harness, or built in for Claude Code), and the logo and title lead to the landing page.
- **Dogfooding from P4.** Once Courier can branch, PR, merge and release (end of P4), go-build-it manages its own remaining phases, and this tracker's data is imported into it.
- **Sizes, not dates.** S ≈ up to a day of agent work, M ≈ 2–4 days, L ≈ 1–2 weeks. Progress is weighted S=1, M=3, L=8. Dates are set once the P0 spike shows real throughput.

## 2. Phases at a glance

| Phase | Name | MVP | Tasks | Points | Gate |
|---|---|---|---|---|---|
| P0 | Foundations & decisions | ✓ | 12 | 27 | ◆ Decisions review |
| P1 | Core platform (walking skeleton) | ✓ | 12 | 30 | ◆ Skeleton demo |
| P2 | Projects, catalog & artifacts | ✓ | 9 | 21 | ◆ Catalog review |
| P3 | Team, standards & harness engine | ✓ | 17 | 44 | ◆ Adapter demo |
| P4 | Courier: git & release | ✓ | 7 | 17 | ◆ Release rehearsal |
| P5 | Human-in-the-loop (MVP) | ✓ | 15 | 55 | ◆ MVP dress rehearsal |
| P6 | Mobile web UI |  | 9 | 17 | ◆ One-handed UAT |
| P7 | Observability & self-improvement |  | 5 | 13 | ◆ First retro |
| P8 | Docs, UAT, updates & integrations |  | 7 | 22 | ◆ v1 UAT |
| P9 | Experimental & expansion |  | 8 | 44 | ◆ Graduation reviews |
| P10 | herdr direction: decisions, spike & design |  | 11 | 24 | ◆ herdr direction review |
| P11 | herdr runtime foundation |  | 7 | 19 | ◆ Runtime demo |
| P12 | Per-project teams from archetypes |  | 9 | 24 | ◆ Team review |
| P13 | Team members on herdr |  | 13 | 39 | ◆ Member demo |
| P14 | Live terminal & UI |  | 8 | 21 | ◆ Watch & steer UAT |
| P15 | Rev 3 docs, UAT & upstream watch |  | 5 | 16 | ◆ Rev 3 UAT |
| P16 | Change log & guided updates |  | 11 | 19 | ◆ Update UAT |
| P17 | Doctor & AI-agent install |  | 10 | 22 | ◆ Doctor UAT |
| P18 | Learn: lessons, practice project, harness control |  | 12 | 33 | ◆ Learn UAT |
| P19 | Folder trust |  | 5 | 9 | ◆ Folder trust UAT |
| P20 | Project documents |  | 12 | 31 | ◆ Documents UAT |
| P21 | Tabs from docs/gbi.toml |  | 3 | 5 | ◆ Tabs UAT |
| P22 | Starter archetypes & standards |  | 4 | 6 | ◆ Personas review |
| P23 | Remote access |  | 6 | 10 | ◆ Remote access UAT |
| P24 | Model discovery & landing link |  | 6 | 8 | ◆ Model picker review |
| P25 | Phones get the mobile UI |  | 7 | 7 | ◆ Phone review |
| P26 | Harnesses that work in herdr |  | 14 | 22 | ◆ Harness check |
| P27 | Dev mode and users |  | 11 | 32 | ◆ Two users in dev mode |
| P28 | The personal Assistant, the setup wizard and warm harnesses |  | 17 | 63 | ◆ Two Assistants at work |
| P29 | Sign-in |  | 16 | 52 | ◆ Sign-in review |
| P30 | Users, View as and settings (the admin console) |  | 5 | 25 | ◆ Access review by the owner |
| P31 | Harness credentials |  | 5 | 15 | ◆ Credentials review |
| P32 | Sign-off records |  | 2 | 6 | ◆ Sign-off rehearsal |
| P33 | Single sign-on (OIDC) |  | 3 | 12 | ◆ SSO sign-in |
| P34 | User spaces and isolation levels |  | 17 | 67 | ◆ Two users, two workspaces |

## 3. Critical path

- **Main chain:** P0 decisions and scaffold → P1 platform → P3 adapter interface → P3 queue and dispatcher → P4 Courier → P5 human loop → **MVP**.
- **In parallel:** P0-04 harness spike → P3 adapters; P1 → P2 projects and artifacts (feeds P3 context preparation and P5 editors).
- **After the MVP:** P5 → P6 mobile; P1 history store → P7 observability; P0-12 e2e harness + P5 rehearsals → P8 UAT and docs; P3 sessions view → P9 attachable sessions.

**Rev 3 chain:** P10 requirements and ADRs → P10-04 herdr spike → P11-01 herdr client → P11-02 session supervisor → P13-02 member pane lifecycle → P13-03 dispatch → P13-13 removal of tmux and headless runs → P14 live terminal → P15 UAT. P12 (teams) runs in parallel with P11 and must land before P13-02. Mockups (P10-07, P10-08) gate the UI tasks in P12 and P14.

The longest rev 2 chain ran through the **harness spike (P0-04, Q2)**, the adapter interface, the queue and dispatcher, Courier, and the work review. Start P0-04 first: its findings decide the scope of P3-06 and P3-07.

## 4. Phases in detail

### P0 · Foundations & decisions (MVP)

**Goal:** Lock the requirements and UI baseline, answer the questions that block building, and set up the repo, CI, standards and design kit.

**◆ Gate: Decisions review.** Passes when:
- Approach A confirmed as UI baseline
- Q2 spike results recorded; adapters scoped
- Q1, Q5, Q6 decided (Q4 can wait for P9)
- Repo builds a CalVer-stamped binary in CI

| Task | Size | Requirements | Approach A views | Depends on |
|---|---|---|---|---|
| **P0-01** Requirements draft (rev 2, incl. mockup feedback) ✅ | M | FR-01 | — | — |
| **P0-02** Three UI approaches mocked; Approach A reviewed ✅ | L | FR-34, FR-35 | A-all | P0-01 |
| **P0-03** Confirm Approach A as baseline; list aspects borrowed from B/C ✅ | S | FR-34, FR-35 | A-all | P0-02 |
| **P0-04** Harness spike: headless + usage reporting for Claude Code, OpenCode, Antigravity ✅ · waits on Q2 | M | FR-60, FR-61, FR-62, FR-71 | — | — |
| **P0-05** Decide default git workflow; write the Git workflow standard ✅ · waits on Q5 | S | FR-91 | A-v11 | — |
| **P0-06** Decide auto-update channel and signing ✅ · waits on Q6 | S | FR-06 | — | — |
| **P0-07** Decide external-interface access for MVP (default: refuse; Tailscale only) ✅ · waits on Q1 | S | FR-18, NFR-21 | — | — |
| **P0-08** Decide multi-user scope for v1 ✅ · waits on Q4 | S | FR-17, FR-117a | — | — |
| **P0-09** Repo scaffold: Go module, React + TS + Vite, embed, lint, CI, CalVer stamping ✅ | M | FR-01, FR-05 | — | — |
| **P0-10** Write go-build-it's own global standards (backend, frontend, tests, docs, versioning) ✅ | S | FR-50, FR-51 | A-v11 | P0-05 |
| **P0-11** Design tokens and component kit from Approach A (light + dark) ✅ | M | FR-34 | A-v01, A-v03b, A-v04b | P0-09 |
| **P0-12** Playwright e2e harness with desktop + phone screenshot capture ✅ | S | FR-133 | — | P0-09 |

### P1 · Core platform (walking skeleton) (MVP)

**Goal:** One Go binary with embedded React: config, SQLite, API, CLI parity, access classification, Tailscale Serve, live updates, history store, desktop shell.

**◆ Gate: Skeleton demo.** Passes when:
- Install, open on localhost and over Tailscale Serve with the right identity badge
- Every API call has a CLI command with --json
- History records every write with who/what/when/why

| Task | Size | Requirements | Approach A views | Depends on |
|---|---|---|---|---|
| **P1-01** State dir ~/.go-build-it and config loader (cross-platform paths) ✅ | S | FR-03, NFR-01 | — | P0-09 |
| **P1-02** SQLite storage layer and migrations ✅ | M | FR-04 | — | P1-01 |
| **P1-03** HTTP API skeleton, OpenAPI spec, generated TS client ✅ | M | FR-31 | — | P1-02 |
| **P1-04** CLI gbi as an API client with --json; parity test ✅ | M | FR-30, FR-32 | — | P1-03 |
| **P1-05** Request origin classifier and identity attribution ✅ | S | FR-15, FR-16, FR-17 | A-v13 | P1-03 |
| **P1-06** Loopback-only default; external refused unless configured ✅ | S | FR-19, FR-18, NFR-21 | — | P1-05, P0-07 |
| **P1-07** Tailscale Serve detection and guided setup ✅ | M | FR-20 | A-v13 | P1-05 |
| **P1-08** Live updates channel (SSE) and client store ✅ | M | FR-36 | — | P1-03 |
| **P1-09** Desktop shell: sidebar, topbar, identity badge, routing, ⌘K stub ✅ | M | FR-34 | A-v01 | P0-11, P1-03 |
| **P1-10** History event store used by every write (who/what/when/why/origin) ✅ | M | NFR-10 | — | P1-02 |
| **P1-11** Background service install (launchd) and gbi service commands ✅ | M | FR-02 | — | P1-04 |
| **P1-12** Release build: single binary, CalVer tag, checksums, signature ✅ | M | FR-01, FR-05 | — | P0-06, P0-09 |

### P2 · Projects, catalog & artifacts (MVP)

**Goal:** Manage real projects: catalog cards, project overview, roadmap and item detail, artifacts with git revisions, values and problem definition.

**◆ Gate: Catalog review.** Passes when:
- 6 real repos imported and shown correctly
- Release, website, CI and unpushed-work data on every card
- Roadmap items open their detail page

| Task | Size | Requirements | Approach A views | Depends on |
|---|---|---|---|---|
| **P2-01** Project model, import existing repo, lifecycle states ✅ | M | FR-43 | A-v01 | P1-02 |
| **P2-02** Forge detection and gh / glab auth check ✅ | S | FR-90 | A-v13 | P2-01 |
| **P2-03** Catalog view: cards, needs-you first, search, filter, sort ✅ | M | FR-40, FR-41, FR-42 | A-v01, A-M1 | P1-09, P2-01 |
| **P2-04** Card data: release, commits since, website, CI, PRs/issues, placeholders ✅ | M | FR-41, FR-41a, FR-44 | A-v01 | P2-02 |
| **P2-05** Unpushed-work detector and card warning ✅ | S | FR-94 | A-v01 | P2-01 |
| **P2-06** Project overview page ✅ | M | FR-41, NFR-11 | A-v02, A-M2 | P2-03 |
| **P2-07** Roadmap model (milestones, gates) and roadmap item detail page ✅ | M | FR-45b, FR-115 | A-v02, A-v02b | P2-06 |
| **P2-08** Artifacts browser: repo docs, git revisions, rendered Markdown and HTML mockups ✅ | M | FR-45, FR-46 | A-v03 | P2-01 |
| **P2-09** Problem definition and values with provenance ✅ | S | FR-123 | A-v03 | P2-08 |

### P3 · Team, standards & harness engine (MVP)

**Goal:** Personas and standards feed headless harness sessions; the queue dispatches tasks; context is monitored; compaction and rate limits are handled.

**◆ Gate: Adapter demo.** Passes when:
- Claude Code and OpenCode each finish a task headlessly (Antigravity if Q2 allows)
- Context % visible live, marked measured or estimated
- Compaction logged; rate-limit pause and auto-resume shown
- Queue survives a restart

| Task | Size | Requirements | Approach A views | Depends on |
|---|---|---|---|---|
| **P3-01** Teams, personas, humans and roles; assign to projects ✅ | M | FR-10, FR-11, FR-12, FR-25, FR-26 | A-v10 | P1-03 |
| **P3-02** Global standards store with project overrides and reasons ✅ | M | FR-50, FR-51, FR-52 | A-v11 | P1-03, P0-10 |
| **P3-03** Generate AGENTS.md / CLAUDE.md / OpenCode instructions per project and persona ✅ | S | FR-53 | A-v11 | P3-02, P3-01 |
| **P3-04** Harness adapter interface (start, events, input, usage, cancel, limits) ✅ | M | FR-61 | — | P0-04 |
| **P3-05** Claude Code adapter (stream-json) ✅ | M | FR-60, FR-62 | — | P3-04 |
| **P3-06** OpenCode adapter (run/serve; usage estimate per Q-34) ✅ | M | FR-62, FR-71 | — | P3-04 |
| **P3-07** Antigravity adapter (scope from Q2 spike) ✅ · waits on Q2 | M | FR-62 | — | P3-04 |
| **P3-08** Harness detection and settings (UI + CLI) ✅ | S | FR-63 | A-v13 | P3-04 |
| **P3-09** Git worktree per concurrent session ✅ | S | FR-64 | — | P3-04 |
| **P3-10** Session context preparation (task, reqs, standards, values, handoff) ✅ | M | FR-70 | A-v05 | P3-03, P2-09 |
| **P3-11** Context monitor with measured / estimated flag ✅ | S | FR-71 | A-v05 | P3-05, P3-06 |
| **P3-12** Compaction detection and history logging (MVP default) ✅ | S | FR-72 | A-v05, A-v12 | P3-11, P1-10 |
| **P3-13** Rate-limit detection, pause and auto-resume ✅ | M | FR-65 | A-v05 | P3-05 |
| **P3-14** Task queue: priorities, deps, role routing, concurrency, retries, persistence ✅ | L | FR-80, FR-81, FR-82 | A-v06 | P1-02 |
| **P3-15** Dispatcher: pick task, start session as persona, resume after restart ✅ | M | FR-60, FR-81, FR-82 | A-v06 | P3-14, P3-10 |
| **P3-16** Sessions view: table, structured live output, terminal (raw) view ✅ | M | FR-66, NFR-11 | A-v05, A-v05b | P3-15, P1-08 |
| **P3-17** PM sizing: flag tasks with repeated compactions; propose split ✅ | S | FR-75 | A-v06 | P3-12, P3-14 |

### P4 · Courier: git & release (MVP)

**Goal:** The Git / Release Manager runs the workflow from the Git workflow standard: branches, PRs, CI, merges, CalVer releases and Pages, with no LLM unless judgment is needed.

**◆ Gate: Release rehearsal.** Passes when:
- Task → branch → PR → merge → tag → Pages, end to end on a sample project
- Nothing completed is left unpushed
- From here go-build-it can manage its own remaining phases (dogfooding)

| Task | Size | Requirements | Approach A views | Depends on |
|---|---|---|---|---|
| **P4-01** Workflow engine from the Git workflow standard (with overrides) ✅ | M | FR-91 | A-v11 | P3-02, P0-05 |
| **P4-02** Deterministic git ops: branch, commit, push, PR/MR, CI status ✅ | M | FR-92, FR-93 | A-v09 | P4-01, P2-02 |
| **P4-03** Agent-assisted ops: merge conflicts, release notes ✅ | M | FR-92, FR-93 | — | P4-02, P3-15 |
| **P4-04** Push guarantee and reconciliation loop ✅ | S | FR-94 | A-v01 | P4-02 |
| **P4-05** Managed-project releases: CalVer tag and forge release ✅ | M | FR-92, FR-44 | A-v02 | P4-02 |
| **P4-06** Pages publishing (GitHub / GitLab) and stored URL ✅ | M | FR-44 | A-v01, A-v02 | P4-05 |
| **P4-07** Artifact revisions committed by Courier ✅ | S | FR-46, FR-45a | A-v03b | P4-02 |

### P5 · Human-in-the-loop (MVP) (MVP)

**Goal:** Questions, attachment viewer, dictation, assessment-style work review, review gates and dress rehearsals, option sets, and agent-assisted editing of artifacts, personas and standards.

**◆ Gate: MVP dress rehearsal.** Passes when:
- Full desktop UAT walkthrough passes for the Owner role
- A real feature goes option set → rehearsal → build → assessment review → release
- MVP release tagged

| Task | Size | Requirements | Approach A views | Depends on |
|---|---|---|---|---|
| **P5-01** Questions: blocking / non-blocking, assumptions, answers routed to sessions ✅ | M | FR-100, FR-101, FR-105 | A-v04 | P3-15 |
| **P5-02** Questions dashboard: triage list, detail, structured answers, propose value ✅ | M | FR-102, FR-103, FR-104 | A-v04, A-M3, A-M4 | P5-01 |
| **P5-03** Attachment and mockup viewer: live HTML with viewports, images, diffs, logs, pins ✅ | L | FR-102a, FR-116a | A-v04b, A-M11 | P0-11 |
| **P5-04** Voice dictation component with editable transcript ✅ | S | FR-107 | A-v04, A-v09 | P0-11 |
| **P5-05** Lens assessment: standards, requirements, feedback addressed ✅ | M | FR-54, FR-112 | A-v09 | P3-15, P3-02 |
| **P5-06** Mockup vs built comparison from e2e screenshots (side by side, overlay, slider) ✅ | M | FR-112 | A-v09 | P0-12, P5-03 |
| **P5-07** Work review page; verdicts feed follow-up task context ✅ | M | FR-110, FR-111, FR-112 | A-v09, A-M5 | P5-05, P5-06, P4-02 |
| **P5-08** Review gates block downstream work until approved ✅ | S | FR-115, FR-118 | A-v02b | P2-07, P3-14 |
| **P5-09** Dress rehearsal runner: steps, findings by several reviewers, live agent changes, gate decision ✅ | L | FR-116, FR-117, FR-117a, FR-118 | A-v08, A-M6 | P5-08, P5-03 |
| **P5-10** Option sets: generate against values, large preview, compare, combination tray ✅ | L | FR-120, FR-121, FR-122, FR-124 | A-v07, A-M7 | P5-03, P2-09 |
| **P5-11** Values and problem definition refined from answers, choices, feedback ✅ | S | FR-123, FR-105 | A-v03 | P5-02, P5-10 |
| **P5-12** Artifact editor: WYSIWYG + Markdown, agent chat with inline proposals, save → revision ✅ | L | FR-45a | A-v03b | P4-07, P3-15 |
| **P5-13** Persona coach and rich persona editor ✅ | M | FR-13 | A-v10 | P5-12, P3-01 |
| **P5-14** Standards editing through the artifact editor with agent chat ✅ | S | FR-51 | A-v11 | P5-12, P3-02 |
| **P5-15** Needs-you aggregation: badges and overview card across questions, reviews, gates, options ✅ | S | FR-104 | A-v02, A-v01 | P5-02, P5-07, P5-08, P5-10 |

### P6 · Mobile web UI

**Goal:** The separate phone UI from Approach A mobile: projects, inbox, answer, review, rehearsal, options, sessions with terminal, viewer, more.

**◆ Gate: One-handed UAT.** Passes when:
- Answer a blocking question, approve a review and give rehearsal feedback one-handed in under a minute each
- Phone e2e screenshots in docs

| Task | Size | Requirements | Approach A views | Depends on |
|---|---|---|---|---|
| **P6-01** Mobile shell: routing and 4 bottom tabs ✅ | M | FR-35 | A-M1 | P1-09 |
| **P6-02** Projects and project status screens ✅ | S | FR-35, FR-40, FR-41 | A-M1, A-M2 | P6-01, P2-06 |
| **P6-03** Inbox and answer screen with dictation ✅ | M | FR-104, FR-107 | A-M3, A-M4 | P6-01, P5-02, P5-04 |
| **P6-04** Review screen (assessment + verdict) ✅ | S | FR-110, FR-112 | A-M5 | P6-01, P5-07 |
| **P6-05** Rehearsal step and option set screens ✅ | M | FR-117, FR-122 | A-M6, A-M7 | P5-09, P5-10 |
| **P6-06** Sessions and terminal view with key bar ✅ | M | FR-66 | A-M8, A-M10 | P3-16 |
| **P6-07** Full-screen viewer on phone ✅ | S | FR-102a, FR-116a | A-M11 | P5-03 |
| **P6-08** More: read-only areas and chat-based edits ✅ | S | FR-35 | A-M9 | P6-01 |
| **P6-09** PWA install; spike web push (out-of-app notifications stay out of scope) ✅ | S | FR-106 | — | P6-01 |

### P7 · Observability & self-improvement

**Goal:** History UI and event detail pages, metrics agents can analyze, and improvement proposals that go through normal review.

**◆ Gate: First retro.** Passes when:
- Rebuild any task's story from history alone
- An agent proposes an improvement from real metrics and it is reviewed

| Task | Size | Requirements | Approach A views | Depends on |
|---|---|---|---|---|
| **P7-01** History UI: search, filters, metric tiles ✅ | M | NFR-10, NFR-11 | A-v12 | P1-10 |
| **P7-02** Event detail views per type, human actions included ✅ | M | NFR-14 | A-v12b | P7-01 |
| **P7-03** Metrics pipeline: rework, answer time, time per task, compactions, limits ✅ | M | NFR-12 | A-v12 | P1-10 |
| **P7-04** Agent improvement proposals through normal review ✅ | M | NFR-13 | A-v12 | P7-03, P5-07 |
| **P7-05** Agent-readable history export / analysis API ✅ | S | NFR-12 | — | P7-03 |

### P8 · Docs, UAT, updates & integrations

**Goal:** Embedded searchable docs with auto-captured screenshots, the per-role UAT walkthrough, finished settings, auto-update with rollback, MCP server.

**◆ Gate: v1 UAT.** Passes when:
- UAT scripts for every role pass and regenerate docs screenshots
- Auto-update and rollback demonstrated
- External agent drives the app through MCP

| Task | Size | Requirements | Approach A views | Depends on |
|---|---|---|---|---|
| **P8-01** Embedded docs: Markdown, search, contextual ? Docs links ✅ | M | FR-130 | A-v14 | P1-09 |
| **P8-02** UAT walkthrough per role as Playwright scripts ✅ | L | FR-132, FR-133 | A-v14 | P0-12, P5-09 |
| **P8-03** Screenshot regeneration into docs ✅ | S | FR-131, FR-133 | A-v14 | P8-02, P8-01 |
| **P8-04** Settings page complete: harnesses, access, forges, experimental, updates ✅ | M | FR-63, FR-19, FR-20 | A-v13 | P3-08, P1-07 |
| **P8-05** Auto-update: verify, install when idle, roll back ✅ | M | FR-06 | A-v13 | P1-12 |
| **P8-06** MCP server over the API ✅ | M | FR-33 | — | P1-04 |
| **P8-07** Security posture check: exposure tests; no sandbox by design ✅ | S | NFR-20, NFR-21 | — | P1-06 |

### P9 · Experimental & expansion

**Goal:** Features behind flags or after v1: smart handoffs, attachable headed sessions, Pi-agent, Linux and Windows, external access challenge, multi-user.

**◆ Gate: Graduation reviews.** Passes when:
- Each experimental feature has evidence (NFR-12 metrics) before it becomes default
- Linux and Windows pass the UAT suite

| Task | Size | Requirements | Approach A views | Depends on |
|---|---|---|---|---|
| **P9-01** Smart handoffs behind experimental flag: threshold, briefing, Lens check, next session ✅ · waits on Q3 | L | FR-72, FR-73, FR-74 | A-v05 | P3-12, P5-05 |
| **P9-02** Handoff vs compaction evaluation and graduation criteria ✅ · waits on Q3 | M | FR-72, NFR-12 | A-v12 | P9-01, P7-03 |
| **P9-03** Attachable headed sessions: PTY/multiplexer, attach, detach, control handback ✅ · waits on Q7 | L | FR-67 | A-v05b, A-M10 | P3-16 |
| **P9-04** Pi-agent adapter ✅ | M | FR-62 | — | P3-04 |
| **P9-05** Linux support (systemd) ✅ | M | NFR-01, FR-02 | — | P1-11 |
| **P9-06** Windows support (service, paths) ✅ | L | NFR-01, FR-02 | — | P1-11 |
| **P9-07** External interface challenge (if Q1 allows external access) ✅ · waits on Q1 | M | FR-18 | — | P1-06 |
| **P9-08** Multi-user roles and review assignment ✅ · waits on Q4 | L | FR-17, FR-117a | — | P5-09 |

### P10 · herdr direction: decisions, spike & design

**Goal:** Record rev 3 (herdr as the only backend, per-project team members from archetypes), prove the herdr integration with a spike, decide the open questions, and redesign the affected mockups before building.

**◆ Gate: herdr direction review.** Passes when:
- Requirements rev 3, ADR-009 and ADR-010 approved by the owner
- Spike: a Claude member in the gbi herdr session takes a prompt, finishes, reports its conversation ID and usage, and streams live to a browser
- Q8 and Q10 decided (Q9 can wait for P15)
- Rev 3 mockups (desktop, mobile, herdr layout) reviewed

| Task | Size | Requirements | Approach A views | Depends on |
|---|---|---|---|---|
| **P10-01** Requirements rev 3: herdr backend, per-project team members, upstream tracking ✅ | M | FR-01, FR-07 | — | — |
| **P10-02** ADR-009: herdr is the only agent backend; ADR-008 superseded ✅ | S | FR-60, FR-07 | — | P10-01 |
| **P10-03** ADR-010: per-project team members from global persona archetypes ✅ | S | FR-11, FR-12 | — | P10-01 |
| **P10-04** Spike: gbi herdr session, agent start + prompt --wait, agent_session → transcript usage, terminal observe → xterm.js ✅ | M | FR-60, FR-61, FR-66, FR-71 | — | P10-02 |
| **P10-05** Decide conversation rotation policy from spike cost data ✅ · waits on Q8 | S | FR-76 | — | P10-04 |
| **P10-06** Decide how archetype changes reach project members ✅ · waits on Q10 | S | FR-12b | — | P10-03 |
| **P10-07** Mockups rev 3, desktop: live members, live terminal, archetypes, project team, herdr settings and setup, card and overview team panel, queue assignment ✅ | L | FR-34, FR-12a, FR-66, FR-67 | A-v01, A-v02, A-v05, A-v05b, A-v06, A-v10, A-v10b, A-v13, A-v15 | P10-02, P10-03 |
| **P10-08** Mockups rev 3, mobile: members, terminal control and takeover, project team, blocked members in Inbox ✅ | M | FR-35, FR-66 | A-M2, A-M3, A-M8, A-M10 | P10-07 |
| **P10-09** herdr layout spec: what herdr --session gbi shows (workspaces, grouped worktrees, pane labels, tokens, summaries, notifications) ✅ | S | FR-67 | — | P10-04 |
| **P10-10** Upstream baseline: docs/upstream/ with herdr and Ovis revisions reviewed and findings ✅ | S | NFR-30 | — | P10-02 |
| **P10-11** Docs tooling in the repo: tracker, plan and HTML generators under scripts/docs ✅ | S |  | — | — |

### P11 · herdr runtime foundation

**Goal:** go-build-it owns and supervises the gbi herdr session: generated client, version and capability checks, onboarding and integrations, login service, event reconciliation, fake harness, CI with herdr on every platform.

**◆ Gate: Runtime demo.** Passes when:
- Login starts go-build-it and the gbi herdr session; restarting go-build-it leaves agents running
- Doctor shows herdr version, session and integration status, and fixes outdated integrations
- CI is green on macOS, Linux and Windows with a pinned herdr

| Task | Size | Requirements | Approach A views | Depends on |
|---|---|---|---|---|
| **P11-01** herdr client: socket/named-pipe NDJSON transport, types generated from herdr api schema, ping capability check, supported version range ✅ | M | NFR-32, FR-07 | — | P10-04 |
| **P11-02** Supervise herdr server --session gbi: start, health, restart, stop ✅ | M | FR-07 | — | P11-01 |
| **P11-03** Doctor and onboarding: herdr install and version, integration status, install or update integrations ✅ | M | FR-07 | A-v15, A-v13 | P11-01, P10-07 |
| **P11-04** Login service brings up go-build-it and the gbi session; go-build-it restarts and updates leave agents running ✅ | S | FR-08, FR-02, FR-06 | — | P11-02 |
| **P11-05** Event subscription and snapshot reconciler with events_lost recovery ✅ | M | NFR-11, FR-68 | — | P11-01 |
| **P11-06** Fake harness in herdr: reports state with pane.report_agent and writes a transcript ✅ | M | FR-61 | — | P11-01 |
| **P11-07** CI installs a pinned herdr on macOS, Linux and Windows; weekly job against latest herdr ✅ | M | NFR-32, NFR-01 | — | P11-06 |

### P12 · Per-project teams from archetypes

**Goal:** Replace global teams and personas with global persona archetypes and per-project team members that can be tuned, compared with their archetype, and promoted back.

**◆ Gate: Team review.** Passes when:
- Every imported project has a team made from starter archetypes
- A member's tuning, its difference from the archetype, and an archetype change applied per member are shown
- Each member's instruction file is generated in its worktree

| Task | Size | Requirements | Approach A views | Depends on |
|---|---|---|---|---|
| **P12-01** Schema: archetypes and project_members replace global teams and personas ✅ | M | FR-11, FR-12, FR-12d, FR-12e | — | P10-03 |
| **P12-02** Starter archetype per built-in role ✅ | S | FR-12, FR-25 | — | P12-01 |
| **P12-03** API, CLI and MCP: archetypes, project members (add, tune, remove), human roles per project ✅ | M | FR-30, FR-12a, FR-12e | — | P12-01 |
| **P12-04** Archetype change review: affected members, per-member apply keeping tuning ✅ · waits on Q10 | M | FR-12b | A-v10 | P12-03, P10-06 |
| **P12-05** Promote member tuning to its archetype through the artifact editor ✅ | S | FR-12c, FR-13 | A-v03b | P12-03 |
| **P12-06** Archetypes library and project Team tab with member detail and tuning ✅ | L | FR-13, FR-12a, FR-10 | A-v10, A-v10b | P12-03, P10-07 |
| **P12-07** Per-member instruction file generated in the member's worktree ✅ | S | FR-53 | — | P12-01 |
| **P12-08** Queue assignment to a role or a specific member; dispatcher picks a free member ✅ | M | FR-81 | A-v06 | P12-01 |
| **P12-09** Catalog card and overview show the project team and each member's herdr state ✅ | S | FR-41 | A-v01, A-v02, A-M2 | P12-06, P11-05 |

### P13 · Team members on herdr

**Goal:** Run every AI team member as a long-running harness in its herdr pane: profiles, pane lifecycle, dispatch, transcripts, status, limits, conversation rotation, reconnection and labels. Remove tmux and headless runs.

**◆ Gate: Member demo.** Passes when:
- Claude Code, Antigravity and Pi members each finish a task end to end through herdr, reviewed by Lens
- A blocked member shows as needing the human; herdr restart resumes members in their conversations
- herdr --session gbi shows every project and member labelled with role, task and context %
- No tmux or stream-json code remains

| Task | Size | Requirements | Approach A views | Depends on |
|---|---|---|---|---|
| **P13-01** Harness profiles: Claude Code, Antigravity, Pi, OpenCode (kind, launch and resume args, transcript reader, limit signals) ✅ | L | FR-61, FR-62, FR-63 | — | P11-01 |
| **P13-02** Member pane lifecycle: workspace per project, member worktree opened grouped, agent start, name, release ✅ | M | FR-12d, FR-64, FR-67 | — | P12-01, P11-02 |
| **P13-03** Dispatch: write .gbi-task.md, agent prompt --wait, hand completion to Courier and Lens ✅ | M | FR-60, FR-70 | — | P13-02, P12-08 |
| **P13-04** Transcript readers: structured events, messages and usage (measured or estimated) per harness ✅ | L | FR-66, FR-71, NFR-10 | — | P13-01 |
| **P13-05** Status mapping: herdr state drives session and task state; blocked becomes a needs-you item ✅ | M | FR-68 | — | P11-05, P13-02 |
| **P13-06** Rate and usage limit detection with pause and auto-resume ✅ | S | FR-65 | — | P13-04 |
| **P13-07** Conversation continuity and rotation per policy; smart handoff starts the new conversation ✅ · waits on Q8 | M | FR-69, FR-76, FR-72, FR-73, FR-74 | — | P13-04, P10-05 |
| **P13-08** Reconnect after herdr or machine restart by conversation ID; queue resumes ✅ | M | FR-69, FR-82 | — | P13-05 |
| **P13-09** herdr labels: pane metadata (name, role, task, context %), workspace summaries, notifications for gates and questions ✅ | S | FR-67 | — | P13-02, P10-09 |
| **P13-10** Permission prompts: permission modes, per-project allowlists, optional Claude permission hook as structured approval ✅ | M | FR-68 | — | P13-05 |
| **P13-11** Lens reviews run in a fresh conversation per review ✅ | S | FR-54, FR-112 | — | P13-03 |
| **P13-12** Interrupt, cancel and restart a member through herdr ✅ | S | FR-61 | — | P13-02 |
| **P13-13** Remove tmux mode, attachable_sessions flag and the headless stream-json path ✅ | S | FR-60 | — | P13-03, P13-04 |

### P14 · Live terminal & UI

**Goal:** Watch and steer any team member from the desktop and mobile UI through herdr's terminal streams, and bring herdr state into the live views, Inbox, settings and history.

**◆ Gate: Watch & steer UAT.** Passes when:
- Watch any member live on desktop and phone; take control and hand it back
- Blocked members appear in the Questions dashboard and mobile Inbox
- Every herdr state change, rotation and takeover is in the history

| Task | Size | Requirements | Approach A views | Depends on |
|---|---|---|---|---|
| **P14-01** Terminal bridge: herdr terminal session observe/control → WebSocket with ack-based flow control and takeover ✅ | L | FR-66 | — | P11-01, P10-04 |
| **P14-02** Desktop terminal view with take control and hand back ✅ | M | FR-66 | A-v05b | P14-01, P10-07 |
| **P14-03** Mobile terminal with key bar ✅ | M | FR-35, FR-66 | A-M10 | P14-01, P10-08 |
| **P14-04** Live members view: herdr state, task, context %, structured view ✅ | M | NFR-11, FR-66 | A-v05, A-M8 | P13-04, P13-05 |
| **P14-05** Blocked members in the Questions dashboard and mobile Inbox ✅ | S | FR-68, FR-104 | A-v04, A-M3 | P13-05 |
| **P14-06** Open in herdr: copy herdr --session gbi and focus the member's pane ✅ | S | FR-67 | A-v05 | P13-02 |
| **P14-07** Settings: herdr section (version, session, socket, integrations) ✅ | S | FR-63, FR-07 | A-v13 | P11-03 |
| **P14-08** History events for herdr state changes, rotations and takeovers ✅ | S | NFR-10, NFR-14 | A-v12, A-v12b | P13-05, P14-01 |

### P15 · Rev 3 docs, UAT & upstream watch

**Goal:** Update the embedded docs, UAT scripts and screenshots for the herdr flow, schedule the weekly herdr/Ovis upstream review, and settle Windows support.

**◆ Gate: Rev 3 UAT.** Passes when:
- UAT scripts for every role pass on the herdr flow and regenerate screenshots
- The first scheduled upstream review has run and recorded its findings
- Windows support level decided (Q9) and documented

| Task | Size | Requirements | Approach A views | Depends on |
|---|---|---|---|---|
| **P15-01** User docs rewrite: install, team, sessions, settings, mobile and CLI for herdr and archetypes ✅ | M | FR-130 | A-v14 | P14-04, P12-06 |
| **P15-02** UAT scripts for the herdr flow per role; regenerate screenshots ✅ | L | FR-132, FR-133, FR-131 | A-v14 | P15-01, P11-06 |
| **P15-03** Weekly upstream review job for herdr and Ovis that opens an issue or PR ✅ | S | NFR-31 | — | P10-10 |
| **P15-04** Windows at herdr's support level ✅ · waits on Q9 | M | NFR-01 | — | P11-07 |
| **P15-05** Rev 3 close-out: retire obsolete tests and text, mockup change log, coverage check ✅ | S | FR-01 | — | P15-02 |

### P16 · Change log & guided updates

**Goal:** Keep go-build-it's change log in the repo and in the app, open it from the version number, check for updates there, and update with one button that shows each step completing, across the restart.

**◆ Gate: Update UAT.** Passes when:
- Clicking the version (desktop and mobile) opens the change log with the installed version marked
- Check for updates lists every newer release's change log entry
- Update now runs all eight steps through a real restart against a signed test release, and the restarted server finishes the job
- A failed verification leaves the running version untouched and offers Try again; history records every update

| Task | Size | Requirements | Approach A views | Depends on |
|---|---|---|---|---|
| **P16-01** Requirements rev 4 (FR-06a–e), ADR-011, mockups 16 and M12, plan and tracker ✅ | S | FR-06a, FR-06b, FR-06c, FR-06d, FR-06e | A-v16, A-M12, A-v13, A-v01 | — |
| **P16-02** CHANGELOG.md embedded in the binary, parser and validity test; release tooling (gbi dev changelog release|notes) and make release check ✅ | S | FR-06a, FR-05 | — | P16-01 |
| **P16-03** Update check lists every newer stable release with its notes and when it ran ✅ | S | FR-06c | A-v16 | P16-01 |
| **P16-04** Update job: eight named steps, download progress, binary self-test, saved to disk; Try again and Roll back ✅ | M | FR-06d, FR-06 | A-v16 | P16-03 |
| **P16-05** Restart in place (exec on macOS/Linux, spawn on Windows), port retry, restarted server finishes restart and reconnect steps ✅ | M | FR-06d, FR-08, NFR-01 | — | P16-04 |
| **P16-06** Automatic updater uses the same job; history events for start, completion, failure and rollback ✅ | S | FR-06e, NFR-10 | — | P16-04 |
| **P16-07** API and CLI: changelog, updates check/install/job/rollback; regenerate the TS client ✅ | S | FR-30, FR-31, FR-06d | — | P16-04 |
| **P16-08** Desktop change log page from the sidebar version (g v), check, Update now with live steps through the restart ✅ | M | FR-06b, FR-06c, FR-06d | A-v16, A-v01, A-v13 | P16-07 |
| **P16-09** Mobile change log screen from the version on More ✅ | S | FR-06b, FR-35 | A-M12, A-M9 | P16-08 |
| **P16-10** End-to-end update test against a fake signed release with a real restart (scripts/update_e2e.sh, web/e2e/update.spec.ts) ✅ | M | FR-06d, FR-132 | A-v16 | P16-05, P16-08 |
| **P16-11** Docs: settings and updates page, keyboard (g v), CLI, README release steps; keyboard test ✅ | S | FR-130, FR-06a | A-v14 | P16-08 |

### P17 · Doctor & AI-agent install

**Goal:** Prove that gbi can start herdr and each harness inside it, explain every failure to a person or an AI agent with evidence and a fix, and let an AI agent install gbi from the GitHub URL alone.

**◆ Gate: Doctor UAT.** Passes when:
- gbi doctor runs with no server; static and live tiers open and close a real pane in the gbi session
- The harness tier starts the scripted harness in herdr and reports a blocked or missing harness with evidence and a human fix
- --json exit codes 0/1/2, --fix and --report behave as specified; every result id has a troubleshooting section
- install.sh installs from a fake signed release, refuses a tampered one, and the installed gbi passes the doctor

| Task | Size | Requirements | Approach A views | Depends on |
|---|---|---|---|---|
| **P17-01** Requirements rev 5 (FR-02a–b, FR-07a–e, FR-134–139), ADR-012, mockups 17–20 and M13, plan and tracker ✅ · waits on Q11, Q12 | S | FR-02a, FR-02b, FR-07a, FR-07b, FR-07c, FR-07d, FR-07e, FR-134, FR-135, FR-136, FR-137, FR-138, FR-139 | A-v17, A-v18, A-v19, A-v20, A-M13 | — |
| **P17-02** internal/doctor: result contract (stable ids, evidence, auto/human fixes, docs link) and the static tier, incl. harnesses on the login service PATH ✅ | M | FR-07a, FR-07c, FR-07 | A-v17 | P17-01 |
| **P17-03** Live tier: start the gbi session, open a throwaway doctor tab, echo round trip, harness binaries inside the pane, close ✅ | M | FR-07b, FR-08 | A-v17 | P17-02 |
| **P17-04** Harness tier (start, wait for ready, blocked/exited/timeout with screen evidence) and opt-in prompt tier; tested with the scripted harness in a real herdr ✅ · waits on Q11 | M | FR-07b, FR-60 | A-v17 | P17-03 |
| **P17-05** gbi doctor in-process: --json with exit codes 0/1/2, --fix, --report with secrets removed, --tier, --harness, --prompt ✅ | S | FR-07d, FR-32 | — | P17-04 |
| **P17-06** API (GET /api/doctor, POST /api/doctor/fix) and Settings → herdr setup UI: tiers, evidence, human fixes, Test harnesses, test prompt, Copy report ✅ | M | FR-07a, FR-07c, FR-30 | A-v17, A-v15 | P17-05 |
| **P17-07** Troubleshooting page with one section per doctor id, and a test that every id has one ✅ | S | FR-07e, FR-130 | A-v14 | P17-02 |
| **P17-08** scripts/install.sh and install.ps1: version and directory, checksum and Ed25519 signature checks; AGENTS.md; test that the README, scripts and binary carry the same public key ✅ | M | FR-02b, FR-06 | — | P17-01 |
| **P17-09** README: Install with an AI agent (numbered steps, rules, build from source while no release exists) ✅ | S | FR-02a | — | P17-08, P17-05 |
| **P17-10** Install e2e: install.sh against a fake signed release (and a tampered one), then the installed gbi passes the doctor against an isolated herdr; in CI ✅ | M | FR-02a, FR-02b, FR-07b | — | P17-08, P17-05 |

### P18 · Learn: lessons, practice project, harness control

**Goal:** Teach every feature through short lessons with pro tips, run in a practice project that costs nothing, show how to drive gbi from your AI harness, and explain why gbi is designed the way it is.

**◆ Gate: Learn UAT.** Passes when:
- Every lesson can be completed in the practice project and each step checks itself off
- The coach panel's Show me goes to the right view and highlights the control; progress survives a reload
- Every $ gbi example in the lessons and cookbook runs against a demo instance
- How go-build-it thinks covers herdr, archetypes, worktrees, gates, questions, history and the route table, each linking its ADRs

| Task | Size | Requirements | Approach A views | Depends on |
|---|---|---|---|---|
| **P18-01** Lesson format in docs/learn (front matter, steps with check/show lines, Pro tips), parser and tests; API and CLI gbi learn list|get|start|done ✅ | M | FR-134, FR-135, FR-30 | — | P17-01 |
| **P18-02** Progress per user (learn_progress): steps checked from history events in the practice project, visits and ticks ✅ | M | FR-135, NFR-10 | — | P18-01 |
| **P18-03** Practice project: gbi learn practice [--reset|--remove], seeded repo under ~/.go-build-it/practice, starter team on the scripted harness, practice label ✅ | M | FR-136 | A-v18 | P18-01 |
| **P18-04** Learn page (g l): lessons with progress, practice project card, How go-build-it thinks ✅ | M | FR-134, FR-138 | A-v18 | P18-02, P18-03 |
| **P18-05** Coach panel docked in the shell: current step, live check-off, Show me navigation and highlight, Pro tips, Esc to hide ✅ | M | FR-134, FR-135 | A-v19 | P18-04 |
| **P18-06** Mobile Learn screen (M13) and Learn on More ✅ | S | FR-134, FR-35 | A-M13, A-M9 | P18-04 |
| **P18-07** Lessons 0–10 covering every feature, with Pro tips ✅ | L | FR-134, FR-132 | A-v18, A-v19 | P18-05 |
| **P18-08** Drive gbi from your AI harness: lesson, cookbook page (Claude Code first; Antigravity, Pi, OpenCode notes) and gbi agent guide ✅ | M | FR-137, FR-33 | A-v20 | P18-01 |
| **P18-09** How go-build-it thinks: explanation pages linking the ADRs ✅ | S | FR-138 | A-v18 | P17-01 |
| **P18-10** scripts/docs_examples.sh runs every $ gbi example in the lessons and cookbook against a demo instance ✅ | S | FR-139 | — | P18-07, P18-08 |
| **P18-11** web/e2e/learn.spec.ts completes every lesson in the practice project and regenerates the lesson screenshots ✅ | M | FR-139, FR-133, FR-131 | A-v18, A-v19, A-M13 | P18-07 |
| **P18-12** Docs and release notes: keyboard (g l), CLI page, README tests, CHANGELOG Unreleased; keyboard test ✅ | S | FR-130, FR-06a | A-v14 | P18-11, P17-10 |

### P19 · Folder trust

**Goal:** Start members, helpers and the doctor without a person: go-build-it answers a harness's folder trust prompt for folders it created, records it, and leaves every other prompt to the person.

**◆ Gate: Folder trust UAT.** Passes when:
- A member whose harness starts at a trust prompt in its worktree runs its task without becoming blocked; agent.trusted is in the history
- The doctor's harness tier answers the trust prompt and passes; with the setting off it fails with a human fix naming the prompt
- Real Claude Code and Antigravity trust prompts are recognised and answered; sign-in and permission screens are not
- Folders outside ~/.go-build-it are never answered

| Task | Size | Requirements | Approach A views | Depends on |
|---|---|---|---|---|
| **P19-01** Requirements rev 6 (FR-07f, FR-68 amended), ADR-013 (amends ADR-009), plan and tracker ✅ | S | FR-07f, FR-68 | — | — |
| **P19-02** internal/sessions/trust.go: recognise the trust screen and the keys that choose Yes; only folders inside go-build-it's directory; agent.send_keys with a pane fallback ✅ | M | FR-07f | — | P19-01 |
| **P19-03** Answer it when a member starts, while it waits to be ready, and for helpers; agent.trusted history event ✅ | M | FR-07f, FR-68 | — | P19-02 |
| **P19-04** Doctor harness tier answers it; names it in the human fix when the setting is off; fake member --start-trust ✅ | S | FR-07f, FR-07b | A-v17 | P19-02 |
| **P19-05** Setting [agents] trust_folders (on by default) and the Settings toggle; docs (sessions, settings, troubleshooting), CHANGELOG ✅ | S | FR-07f, FR-07e | A-v15 | P19-03, P19-04 |

### P20 · Project documents

**Goal:** Give every project the same documents: HTML entry points for requirements, mockups, plan and tracker, explicit labels for every file, a viewer that follows links, a comparison of mockups with the real app, and traceability.

**◆ Gate: Documents UAT.** Passes when:
- The six Artifacts sub-tabs show the chosen HTML entry points in a sandbox; links between documents switch tabs and keep the anchor
- Files are labelled only by gbi artifacts add/label or the UI; unlabelled files are listed; changes are committed in docs/gbi.toml
- Compare shows each view with its screenshot side by side and overlaid; accept and file-task are stored with the checksum and come back on change
- gbi artifacts init, check, snapshot and gbi trace list work on a demo project and on go-build-it's own docs

| Task | Size | Requirements | Approach A views | Depends on |
|---|---|---|---|---|
| **P20-01** Requirements rev 7 (FR-140–FR-150), ADR-014, mockups 21–26 and M14, plan and tracker ✅ | S | FR-140, FR-141, FR-142, FR-143, FR-144, FR-145, FR-146, FR-147, FR-148, FR-149, FR-150 | A-v21, A-v22, A-v23, A-v24, A-v25, A-v26, A-M14 | — |
| **P20-02** internal/artifacts: docs/gbi.toml entries and labels (folder labels, fixed label list, validation), scan of docs/, Courier commits; routes and CLI artifacts list/add/label/entry ✅ | M | FR-141, FR-142, FR-143, FR-30 | A-v25 | P20-01 |
| **P20-03** Raw serving for the viewer: sandbox CSP, CORS for the page's own files, gbi-nav.js injected into HTML, Markdown opened rendered; gbi-md.js with requirement anchors ✅ | M | FR-144, FR-145 | A-v21, A-v22 | P20-01 |
| **P20-04** Templates and gbi artifacts init (never overwrites); gbi artifacts check (entries, unlabelled, stale labels, broken links, unknown IDs) ✅ | M | FR-149, FR-150 | A-v25, A-v26 | P20-02 |
| **P20-05** Traceability from IDs: requirements, data-view/data-req/data-route, task reqs and text; gaps; gbi trace list ✅ | M | FR-146 | A-v24 | P20-02 |
| **P20-06** Compare: views × screenshots, states, docs/compare.json with SHA-256, accept and file task; gbi compare list/accept/task ✅ | M | FR-147 | A-v23 | P20-05 |
| **P20-07** Tracker snapshot docs/tracker/tracker.json from milestones and tasks; gbi artifacts snapshot ✅ | S | FR-148 | A-v26 | P20-02 |
| **P20-08** Artifacts UI: six sub-tabs, entry viewer that follows links and keeps the address, Support files with labels and entry points, Compare side by side and overlay, Traceability, Tracker ✅ | L | FR-140, FR-141, FR-142, FR-144, FR-146, FR-147, FR-148 | A-v21, A-v22, A-v23, A-v24, A-v25, A-v26 | P20-03, P20-04, P20-06, P20-07 |
| **P20-09** Mobile: project Documents with the sub-tabs and Compare (M14) ✅ | S | FR-140, FR-147, FR-35 | A-M14 | P20-08 |
| **P20-10** Project documents standard, agent guide, user docs and CLI examples; go-build-it's own docs/gbi.toml ✅ | S | FR-150, FR-130, FR-139 | A-v14 | P20-04 |
| **P20-11** Demo and UAT e2e for the documents tabs (screenshots regenerated); CHANGELOG ✅ | M | FR-133, FR-06a | A-v21, A-v23, A-v25 | P20-08, P20-10 |
| **P20-12** Release 2026.11.09.2: signed binaries, install check ✅ | S | FR-05, FR-06 | — | P20-11 |

### P21 · Tabs from docs/gbi.toml

**Goal:** Let each project decide its Artifacts sub-tabs in docs/gbi.toml: its own roles (e.g. vision), their order, their names, and leaving out roles such as mockups.

**◆ Gate: Tabs UAT.** Passes when:
- A vision entry listed first in [entries] is the first sub-tab; tabs = [...] sets order and presence, titles rename
- A project without a mockups entry has no Mockups or Compare tab, and check does not report it
- gbi keeps order, tabs and titles when it rewrites the file; init creates only the roles used

| Task | Size | Requirements | Approach A views | Depends on |
|---|---|---|---|---|
| **P21-01** Requirements rev 8 (FR-151; FR-140 amended), ADR-014 amendment, mockup 25 ✅ | S | FR-151, FR-140 | A-v25 | — |
| **P21-02** Manifest: any role, [entries] order, tabs, titles; kept on rewrite; check and init follow the file ✅ | M | FR-151, FR-141, FR-149, FR-150 | A-v25 | P21-01 |
| **P21-03** Sub-tabs on desktop and phone from the manifest; docs, standard, changelog ✅ | S | FR-151, FR-140, FR-130 | A-v21, A-M14 | P21-02 |

### P22 · Starter archetypes & standards

**Goal:** Give every new installation strong starter personas and standards: full role instructions for the six archetypes, upgraded in place when never edited, and the owner's standards preloaded.

**◆ Gate: Personas review.** Passes when:
- Each starter archetype states its mission, what good looks like, how it works with gbi commands, when it hands back and what it never does
- An unedited starter is upgraded as a new revision, keeping the owner's harness and model; edited ones are untouched; members move through the change review
- A fresh installation has the six archetypes and the starter standards; an existing one is not reseeded

| Task | Size | Requirements | Approach A views | Depends on |
|---|---|---|---|---|
| **P22-01** Requirements rev 9 (FR-12f, FR-50a); mockup 10 note ✅ | S | FR-12f, FR-50a | A-v10 | — |
| **P22-02** Starter archetype instructions for PM, architect, developer, QA, reviewer and release manager; upgrade unedited starters; role descriptions; release notes follow the release manager ✅ | M | FR-12f, FR-12, FR-12b, FR-93 | A-v10 | P22-01 |
| **P22-03** New installations start with the starter standards from docs/standards; never reseed ✅ | S | FR-50a, FR-50 | — | P22-01 |
| **P22-04** User docs (starter archetypes table) and CHANGELOG ✅ | S | FR-12f, FR-130 | — | P22-02, P22-03 |

### P23 · Remote access

**Goal:** Prove go-build-it is served on the tailnet, is this go-build-it and is private; show what else the machine serves; never take another service's address; a QR code for a phone.

**◆ Gate: Remote access UAT.** Passes when:
- The checklist matches the Serve rule exactly, proves the round trip reaches this go-build-it, and fails when Funnel is on
- With another service on 443, setup names it, proposes go-build-it's own port and runs only after confirmation; stop removes only go-build-it's rule
- A QR code of the working URL appears in Settings and in gbi tailscale qr; gbi doctor reports tailscale.serve

| Task | Size | Requirements | Approach A views | Depends on |
|---|---|---|---|---|
| **P23-01** Requirements rev 9 (FR-20a-FR-20d), ADR-015, mockup 27 ✅ | S | FR-20a, FR-20b, FR-20c, FR-20d | A-v27 | — |
| **P23-02** Serve detection: exact rule, round trip to this go-build-it, Funnel, other services and their programs; setup never replaces an address; stop removes only its own rule; owner only; history ✅ | M | FR-20, FR-20a, FR-20b | A-v27 | P23-01 |
| **P23-03** Settings: Remote access card with the checklist, other services, proposal and confirm, stop, and the QR code; gbi tailscale qr ✅ | M | FR-20a, FR-20b, FR-20c | A-v27, A-v13 | P23-02 |
| **P23-04** Doctor check tailscale.serve and its troubleshooting section ✅ | S | FR-20d, FR-07c | — | P23-02 |
| **P23-05** Scripted tailscale in the demo; UAT steps and screenshots; user docs; CHANGELOG ✅ | S | FR-133, FR-130, FR-06a | A-v27 | P23-03, P23-04 |
| **P23-06** Release 2026.11.12.1: signed binaries, install check ✅ | S | FR-05, FR-06 | — | P22-04, P23-05 |

### P24 · Model discovery & landing link

**Goal:** Choose models from what each harness actually offers, in a searchable list that still accepts any name; the logo and title lead to the landing page.

**◆ Gate: Model picker review.** Passes when:
- Archetype and member model fields list the harness's models (agy, pi, opencode asked; Claude Code built in); any name can be typed, with a warning when unknown
- Lists are cached per harness, refresh on request or daily in the background, and a failed refresh keeps the last good list; gbi harnesses models returns the same
- Clicking or pressing Enter on the logo or title opens the project catalog

| Task | Size | Requirements | Approach A views | Depends on |
|---|---|---|---|---|
| **P24-01** Requirements rev 10 (FR-63a, FR-34a); mockup 10 ✅ | S | FR-63a, FR-34a | A-v10 | — |
| **P24-02** Model lists per harness profile: agy models, pi --list-models, opencode models, Claude Code built in; cached route gbi harnesses models ✅ | M | FR-63a, FR-61, FR-30 | — | P24-01 |
| **P24-03** ModelPicker for archetype default model and member override ✅ | S | FR-63a, FR-12, FR-12a | A-v10, A-v10b | P24-02 |
| **P24-04** Logo and title link to the landing page ✅ | S | FR-34a, FR-34 | A-v01 | — |
| **P24-05** Tests, UAT step, docs and CHANGELOG ✅ | S | FR-133, FR-130, FR-06a | A-v10 | P24-03, P24-04 |
| **P24-06** Release 2026.11.12.2: signed binaries, install check ✅ | S | FR-05, FR-06 | — | P24-05 |

### P25 · Phones get the mobile UI

**Goal:** A phone always reaches a usable screen: the QR code and any desktop link open the mobile UI; the desktop site stays usable on a narrow screen.

**◆ Gate: Phone review.** Passes when:
- Scanning the Remote access QR code opens /m/; the address is written under the code and gbi tailscale qr prints it
- On a phone, a desktop link (question, project, documents, session) opens the matching mobile screen; Desktop site sticks per device until Mobile UI
- On a narrow screen the desktop UI has a ☰ menu (closes on a choice, a tap outside, Esc) and no page is wider than the screen

| Task | Size | Requirements | Approach A views | Depends on |
|---|---|---|---|---|
| **P25-01** Requirements rev 11 (FR-35a, FR-20c); mockups M9, M15, 27 ✅ | S | FR-35a, FR-20c | A-M9, A-M15, A-v27 | — |
| **P25-02** QR code opens the mobile UI: PhoneURL in the status, written under the code, gbi tailscale qr ✅ | S | FR-20c | A-v27 | P25-01 |
| **P25-03** Phone redirect to the matching mobile screen; Desktop site per device; Mobile UI clears it ✅ | S | FR-35a, FR-35 | A-M9, A-M15 | P25-01 |
| **P25-04** ☰ drawer for the desktop UI on narrow screens; desktop pages fit the width ✅ | S | FR-35a, FR-34 | A-M15 | P25-01 |
| **P25-05** Lessons started on the phone tick their visit steps ✅ | S | FR-134, FR-35 | A-M13 | P25-03 |
| **P25-06** Tests, UAT and keyboard steps, docs and CHANGELOG ✅ | S | FR-133, FR-130, FR-06a | A-M15 | P25-02, P25-03, P25-04, P25-05 |
| **P25-07** Release 2026.11.12.3: signed binaries, install check ✅ | S | FR-05, FR-06 | — | P25-06 |

### P26 · Harnesses that work in herdr

**Goal:** Real AI harnesses run go-build-it's work in herdr without silent stalls: prompts are delivered, helpers answer, answered questions resume work, reviews see the whole change, and a check proves it before every release.

**◆ Gate: Harness check.** Passes when:
- scripts/harness_e2e.sh passes for Claude Code: a task without a permission stop, a helper answer, a blocking question that resumes by itself, a second task in the same conversation
- A stopped harness says what its screen shows (for example a model or plan menu)
- Approving a review with evidence gaps needs a reason; standards that don't apply aren't counted

| Task | Size | Requirements | Approach A views | Depends on |
|---|---|---|---|---|
| **P26-01** Resend a task a starting harness dropped (members) ✅ | S | FR-60, FR-68 | — | — |
| **P26-02** Claude Code members run in auto permission mode; a mode in the harness flags replaces it ✅ | S | FR-63 | — | — |
| **P26-03** Answering the last blocking question resumes the task, waiting for a busy member; requested changes start the follow-up ✅ | S | FR-105, FR-111 | — | — |
| **P26-04** One-question helpers: folder trust answered before the prompt, dropped prompts resent ✅ | S | FR-206, FR-07f | — | — |
| **P26-05** Reviewer gets the task, the whole change and the worktree; standards can be marked does not apply; npm and Node tests counted ✅ | M | FR-112, FR-112a | — | — |
| **P26-06** Evidence gaps: no verdict preselected; approving with gaps needs a reason (desktop and phone); not run is never pass ✅ | S | FR-112a, FR-110 | A-v09, A-M5 | P26-05 |
| **P26-07** A stopped harness's screen becomes the reason the person sees ✅ | S | FR-205, FR-68 | — | — |
| **P26-08** Partial settings changes merge at every depth ✅ | S | FR-63 | — | — |
| **P26-09** One document action is one commit ✅ | S | FR-46 | — | — |
| **P26-10** Harness check script (NFR-23); measured on Claude Code with model opus ✅ | M | NFR-23, FR-07b | — | P26-01, P26-03, P26-04, P26-07 |
| **P26-11** Screens as built with a review against the vision; design mockups archived ✅ | M | FR-141, FR-133 | — | — |
| **P26-12** Requirements rev 12–13, ADR-016, user management mockups (Take 1 chosen, section D) ✅ | M | FR-160, FR-190, FR-194, FR-200 | UM-1a, UM-D1, UM-D2, UM-D3, UM-D4 | — |
| **P26-13** Doctor names a herdr socket path that is too long for the OS | S | FR-07b, FR-07 | — | P26-10 |
| **P26-14** Release 2026.11.20.1: signed binaries, install check, harness check ✅ | S | FR-05, FR-06, NFR-23 | — | P26-10, P26-11, P26-12 |

### P27 · Dev mode and users

**Goal:** One person on one machine can play two users and try multi-user work: users exist, access roles and grants decide what each may do, every route is checked, and the dev bar switches users and explains each allow or deny.

**◆ Gate: Two users in dev mode.** Passes when:
- gbi serve --dev creates david (Owner) and maria (Contributor); the dev bar switches between them on every desktop and phone screen
- As maria, approving a gate is denied and the bar names the missing permission; as david it is allowed
- Every action is recorded as the user acted as, marked dev with who switched
- Dev mode refuses to start while Tailscale Serve or external interfaces are on

| Task | Size | Requirements | Approach A views | Depends on |
|---|---|---|---|---|
| **P27-01** Users table and store: ID, name, email, status, created and last seen; history points at user IDs | M | FR-160, FR-169 | UM-1a | P26-14 |
| **P27-03** Every route declares its permission in the route table; one check for UI, CLI and MCP; denials name the missing permission | L | FR-185, FR-30, FR-31 | — | — |
| **P27-04** AI members checked the same way, with their archetype's ceiling; acting for a person gets both their permissions | M | FR-179 | — | P27-03 |
| **P27-05** Solo and multi-user modes; at least one Owner always | S | FR-163, FR-188 | UM-S2 | P27-01 |
| **P27-06** Dev mode: gbi serve --dev, refused while reachable from other machines, shown in doctor and Settings | S | FR-190 | UM-D1 | P27-05 |
| **P27-07** Dev bar on every desktop and phone screen; switch user in one click and gbi dev as USER | M | FR-191 | UM-D1 | P27-06, P27-03 |
| **P27-08** Two dev users on first start; add more from the bar | S | FR-192 | UM-D1 | P27-07 |
| **P27-09** Dev actions recorded as the user, marked dev with who switched; the bar explains the last allow or deny (whose request, and whether an AI member may) | M | FR-193, FR-186 | UM-D1 | P27-07 |
| **P27-10** Per-user inbox, projects and pins follow the acting user; nothing of another user's shown | M | FR-170 | UM-1d | P27-07 |
| **P27-12** Use GLOSSARY.md's words in code, UI, CLI and docs: AI member (not persona), Archetype, Review assessment (not Lens review; Lens is only a name), Team role, User space and Workspace | M | FR-26, FR-179 | — | P26-14 |
| **P27-11** Tests (route permission table, dev bar UAT for two users), docs, CHANGELOG, release | M | FR-133, FR-130, NFR-23 | UM-D1 | P27-04, P27-08, P27-09, P27-10, P27-12 |

### P28 · The personal Assistant, the setup wizard and warm harnesses

**Goal:** Every user sets up their Assistant in the browser (a harness signed in through a terminal on the page, or an API key) and nothing on their own machine; it is made from the Assistant archetype, tuned in their profile, always running while they are signed in, shown on every screen, the one every side chat talks to, and kept warm.

**◆ Gate: Two Assistants at work.** Passes when:
- Switching to maria starts her Assistant; both Assistants show their status in the top bar and on the phone
- Every side chat (artifacts, archetypes, standards, Learn) talks to your Assistant, which drafts a change you accept
- The Assistant drafts an answer and a review verdict for its user and cannot submit either itself
- A warm Assistant starts replying within 5 s; a warm member starts a task within 10 s (NFR-24)
- maria finishes the setup wizard in the browser with Claude Code (or an API key) and her Assistant answers; skipping it leaves a Set up chip and a Finish setting up card

| Task | Size | Requirements | Approach A views | Depends on |
|---|---|---|---|---|
| **P28-01** Assistant archetype (system-wide); each user's Assistant made from it; tuning and harness/model choice in the profile | M | FR-195, FR-12b | UM-D3 | P27-11 |
| **P28-02** Assistant always running while its user is signed in or switched to; own herdr pane in the user's User space; idle stop; conversation resumed | M | FR-196 | UM-D3 | P28-01 |
| **P28-03** Assistant status chip on every desktop and phone screen; the Assistant panel | M | FR-197 | UM-D2 | P28-02 |
| **P28-04** Every side chat talks to your Assistant (artifacts, archetypes, standards, persona coach, Learn) | L | FR-194 | UM-D2 | P28-03 |
| **P28-05** Assistant acts with its user's permissions and a token bound to both; drafts decisions for the user to confirm | M | FR-198, FR-199, FR-167 | UM-D2 | P28-02, P27-04 |
| **P28-06** Warm harnesses: each signed-in user's Assistant and the Teams that are spun up, within count and memory limits · waits on Q17 | L | FR-204 | UM-D4 | P28-02 |
| **P28-07** Measure start and reply times and memory per harness; set the defaults; NFR-24 in the harness check · waits on Q17 | S | NFR-24, NFR-23 | UM-D4 | P28-06 |
| **P28-09** Spike: sign Claude Code, Antigravity and Pi in through a web terminal on a server; record which need an API key | S | FR-220, FR-221 | UM-W2 | P27-11 |
| **P28-10** Setup wizard: choose a harness, sign it in in a terminal on the page (link as a button, paste box), detect success by checking the harness; only its owner sees the terminal | L | FR-219, FR-220, FR-224 | UM-W1, UM-W2 | P28-09, P28-02 |
| **P28-11** Check step: a test prompt, a model that works on the person's plan; API key fallback | M | FR-219, FR-221, FR-205 | UM-W3 | P28-10 |
| **P28-12** Skip, the Set up chip and the Finish setting up checklist (home, profile, phone); Fix when a sign-in expires, with an inbox item | M | FR-222, FR-223 | UM-W4 | P28-10, P28-03 |
| **P28-15** Spin up a Project's Team: open its herdr workspace, start every AI member resuming its Conversation, PM first when limits bind; gbi team up and MCP | M | FR-247, FR-204 | — | P28-06 |
| **P28-16** Spin down: wait for running work (default) or stop now, sessions marked interrupted; Conversations kept | S | FR-248 | — | P28-15 |
| **P28-17** Idle spin-down (My settings, default 30 minutes, capped by Server settings); the PM may spin its Team down with gbi team down; queued work spins members up; all recorded | M | FR-249, FR-250 | — | P28-16 |
| **P28-18** A Project's first tab: chat with the Project Manager (chat view of its pane) with a switch to its terminal view; Spin up and Spin down; Open team terminal (the whole herdr workspace in xterm); Copy command (gbi workspace attach) | L | FR-251, FR-227 | — | P28-15 |
| **P28-13** Findable everywhere: first sign-in, top bar, home card, profile, Settings, phone home and More, ⌘K, Learn lesson 0, docs | S | FR-228 | UM-W4 | P28-12 |
| **P28-08** Tests, docs, CHANGELOG, release | M | FR-133, FR-130 | UM-D2 | P28-04, P28-05, P28-07, P28-11, P28-12, P28-13 |

### P29 · Sign-in

**Goal:** Multi-user mode: people sign in with local accounts and a second step; the CLI, MCP and agent sessions use expiring tokens; loopback and Tailscale are trusted only as configured.

**◆ Gate: Sign-in review.** Passes when:
- The owner switches to multi-user mode; maria accepts an invitation, sets a password and a passkey, and signs in
- gbi login gets a token; an agent session's token ends with its session; X-GBI-Persona is ignored
- Loopback is refused until trusted as a named service account; an unlinked Tailscale login gets the sign-in page
- A fresh shared-server install prints a one-time link; the admin finishes Server setup in the browser (or with gbi server setup) and invites maria, who sets up her own Assistant

| Task | Size | Requirements | Approach A views | Depends on |
|---|---|---|---|---|
| **P29-01** Local accounts: Argon2id passwords, leaked-password check, admin reset | M | FR-161, NFR-22 | UM-S1 | P27-11 |
| **P29-02** Second step: passkeys (WebAuthn) and one-time codes (TOTP); required per setting · waits on Q15 | L | FR-161 | UM-S1, UM-S2 | P29-01 |
| **P29-03** Web sessions: expiry, idle timeout, secure cookies, CSRF, lockout after failed tries | M | FR-168, FR-186 | UM-S2 | P29-01 |
| **P29-04** Loopback untrusted in multi-user mode; trust as a named service account, with the warning | S | FR-164, NFR-21 | UM-S2 | P29-03 |
| **P29-05** Tailscale identity only for linked users | S | FR-165, FR-17 | UM-S1 | P29-03 |
| **P29-06** gbi login (device code), expiring revocable tokens for CLI and MCP | M | FR-166 | — | P29-03 |
| **P29-07** Agent sessions get short-lived tokens; X-GBI-Persona ignored in multi-user mode; gbi users recover | M | FR-167 | — | P29-06 |
| **P29-09** CLI contexts: gbi context add/use, gbi login per server; every changing command names its server; gbi mcp uses the context | M | FR-226, FR-166 | — | P29-06 |
| **P29-10** gbi sessions attach: watch and take over your agents' terminals from the CLI | M | FR-227, FR-66 | — | P29-09 |
| **P29-11** A shared-server install starts in multi-user mode; gbi serve on a workstation stays solo | S | FR-163 | — | P29-08 |
| **P29-12** Server setup: one-time link printed by a shared-server install, the Admin's password and second step set there; every step also a gbi server setup command and MCP operation | L | FR-229, FR-230 | UM-V1 | P29-11 |
| **P29-13** Required steps (the Admin account, explicit isolation level) block invites; defaults for the rest; Server setup incomplete in the admin console; doctor check server.setup | M | FR-231, FR-234 | UM-V1, UM-V3 | P29-12 |
| **P29-14** Switching solo to multi-user starts Server setup and creates the Admin; the solo person becomes the first User and keeps their setup as their User space; solo has no Server setup and no Admin | M | FR-233, FR-163 | UM-V1 | P29-12 |
| **P29-15** Second step always required for the Admin, optional for Users; invite links for people without an account, expiring after 7 days | M | FR-161, FR-169 | — | P29-12 |
| **P29-17** The reserved Admin account: no Projects, Assistant or credentials; cannot be removed; each Admin sign-in recorded with where it came from | M | FR-241, FR-188, FR-186 | — | P29-12 |
| **P29-08** Tests, docs, CHANGELOG, release | M | FR-133, FR-130 | UM-S1 | P29-02, P29-04, P29-05, P29-07, P29-09, P29-10, P29-13, P29-14, P29-15, P29-17 |

### P30 · Users, View as and settings (the admin console)

**Goal:** Take 1: People & access with users, statuses, groups, service accounts and custom roles; each project has an Access tab that answers "can this person do this, and why?"; access is requested and granted from the inbox.

**◆ Gate: Access review by the owner.** Passes when:
- Suspending a user ends their sessions and tokens at once and is recorded with the reason
- A custom role made by ticking permissions shows who it affects before saving
- Check access explains an allow or a deny for any user, AI member and permission
- A person without access requests it; the request lands in the project admin's inbox and can be granted

| Task | Size | Requirements | Approach A views | Depends on |
|---|---|---|---|---|
| **P30-01** Admin console → Users: statuses and filters, invitations by email, bulk actions; gbi users · waits on Q15 | L | FR-169, FR-170 | UM-1a | P29-08 |
| **P30-02** A User's page: status, sign-in methods, setup and credential health (never keys), User space use and limits, sessions and tokens, history; View as opens the rest | M | FR-170 | UM-1d | P30-01 |
| **P30-08** Private per User: every route checks the request is its own User's (or the Admin's, read-only); Projects, Conversations, queues, gates and history never shown to another User; no access roles, grants or groups | L | FR-239, FR-243, FR-185, FR-179, FR-183 | — | P30-01 |
| **P30-09** Admin's yellow bar with View as: everything as the chosen User sees it, read-only; each use in that User's own history; shares its component with the dev bar | M | FR-242, FR-186 | — | P30-08, P29-17 |
| **P30-10** Server settings (Admin) and My settings (each User): defaults a User may override, limits nobody exceeds, each screen says its level; shared Archetypes and standards edited only by the Admin; personal Archetypes | M | FR-245, FR-240 | — | P30-08 |

### P31 · Harness credentials

**Goal:** Shared or Per user credentials, as one setting: harnesses signed in before go-build-it starts, or API keys per harness and model, each tested by the doctor; work runs on the right person's credentials.

**◆ Gate: Credentials review.** Passes when:
- In Per user mode, maria signs in her own Claude Code from her profile and her Assistant runs on it
- An API key is saved, tested, never shown again and never in a log
- Automatic dispatch starts paid work only for a project that names whose credentials pay

| Task | Size | Requirements | Approach A views | Depends on |
|---|---|---|---|---|
| **P31-01** Credentials always belong to one User (no Shared mode); My settings shows each harness's credential and tests it | M | FR-200, FR-202 | UM-D4 | P28-08 |
| **P31-02** Harness signed in inside a user's own config folder, guided in a herdr pane | M | FR-201 | UM-D3, UM-D4 | P31-01 |
| **P31-03** API keys per harness and model, encrypted, never shown again or logged | M | FR-201, NFR-22 | UM-D4 | P31-01 |
| **P31-06** Tests (harness check in Per user mode), docs, CHANGELOG, release | M | FR-133, NFR-23 | — | P31-05 |
| **P31-05** Credential vault per User: API keys encrypted, never shown again; signed-in harnesses recorded; set once in Personal setup, managed in My settings, used by every Workspace; work runs on the Project's User's credentials | M | FR-244, FR-203, FR-200, FR-202 | — | P31-02 |

### P32 · Sign-off records

**Goal:** Gates are signed off by the groups that must sign them, in order or together; sign-offs are tied to versions; an access review finds risky access and exports it.

**◆ Gate: Sign-off rehearsal.** Passes when:
- A gate with a two-step route reaches each signer's inbox and shows progress; changing the artifact withdraws the sign-off
- Nobody can sign off their own work
- An access review lists unused accounts and self-approval risks and exports CSV

| Task | Size | Requirements | Approach A views | Depends on |
|---|---|---|---|---|
| **P32-02** Sign-offs tied to versions; changing what was signed withdraws the sign-off | M | FR-183 | UM-3c | — |
| **P32-06** Tests, docs, CHANGELOG, release | M | FR-133, FR-130 | — | P32-02 |

### P33 · Single sign-on (OIDC)

**Goal:** People sign in with the organisation's identity provider; groups can follow its claims; a break-glass account stays.

**◆ Gate: SSO sign-in.** Passes when:
- Settings test the OIDC connection and show the redirect URL
- A user signs in with SSO and is matched by verified email; a group follows a claim
- Local accounts can be turned off with one break-glass account kept

| Task | Size | Requirements | Approach A views | Depends on |
|---|---|---|---|---|
| **P33-01** OIDC settings: issuer, client, secret, connection test, redirect URL · waits on Q14 | M | FR-162 | UM-S2 | P29-08 |
| **P33-02** Sign in with SSO; match by verified email; local accounts off with break-glass for the Admin · waits on Q14 | L | FR-162 | UM-S1 | P33-01 |
| **P33-03** Tests, docs, CHANGELOG, release | S | FR-133, FR-130 | — | P33-02 |

### P34 · User spaces and isolation levels

**Goal:** Every User has one User space at every isolation level, with a Workspace per Project inside it; the Admin chooses None, Container (runc) or Strong (gVisor, no KVM needed) in Server setup and can change it later; images pulled with go-containerregistry, no daemon, never root; code leaves only through the Forge.

**◆ Gate: Two users, two workspaces.** Passes when:
- On a stock Linux server, david and maria each get a workspace; from inside maria's, nothing of david's (files, processes, credentials) or the server's data can be seen
- An agent task runs in its starter's workspace, is watched and taken over from the UI, and its change leaves only through Courier and review
- A workspace starts in under 3 s, and a real task (npm ci, tests, git) runs within 10% of the host or with a reasoned exception (NFR-25)
- The doctor explains what a host is missing for the runtime; macOS and Windows stay None and solo mode on Linux defaults to None
- Switching the level from None to Strong moves each User space at its next start with its files and sign-ins; at None the warning shows in Settings, the admin console and the doctor

| Task | Size | Requirements | Approach A views | Depends on |
|---|---|---|---|---|
| **P34-01** Spike on a plain cloud VM without KVM: gVisor runs a workspace image from go-containerregistry, rootless under the server account; herdr and harnesses inside; start time and a real task measured (KVM mode later, where a KVM machine is to hand) · waits on Q18, Q20 | M | FR-208, FR-209, NFR-25 | — | P28-08 |
| **P34-02** Decide ADR-017 from the spike (accept, or fall back to Container as the recommended level, or containerd) · waits on Q18, Q19, Q20 | S | FR-208 | — | P34-01 |
| **P34-03** Runtime interface (create, start, run, attach, stop, remove, use) with None, runc and gVisor implementations | L | FR-208 | — | P34-02 |
| **P34-04** Images: pull by digest with go-containerregistry, unpack per user, persistent home; default workspace image (git, toolchains, herdr, harnesses); project images from a registry · waits on Q19 | L | FR-209 | — | P34-03 |
| **P34-05** Limits (CPU, memory, disk, processes) as a server default with per-User overrides; use shown in Settings, profile and the dev bar | M | FR-210 | — | P34-03 |
| **P34-06** Network allow-list per workspace; go-build-it's API reachable only through the user's token | M | FR-211 | — | P34-03 |
| **P34-07** herdr inside each User space; terminal view, output and blocked detection across the boundary; people watch only their own agents, the Admin through View as | L | FR-214, FR-66, FR-68 | — | P34-03 |
| **P34-08** Worktrees and clones inside workspaces; code leaves only as commits through Courier and review; agent work runs in its starter's workspace | L | FR-207, FR-212, FR-213 | — | P34-07 |
| **P34-09** User space lifecycle: create, start, stop when nothing runs, keep, reset or remove by the Admin, all recorded where the User sees it; image updates staged | M | FR-215, FR-218 | — | P34-04, P34-08 |
| **P34-10** Workspace shell from the UI (desktop and phone) and gbi workspace shell; image, limits, use and network on the profile | M | FR-217 | — | P34-07 |
| **P34-11** Doctor: which levels the host supports (subordinate IDs for the server account, cgroups v2 delegation, runsc, KVM for gVisor's KVM mode), each gap explained | M | FR-216, NFR-20 | — | P34-03 |
| **P34-13** Isolation level setting (None, Container, Strong), per server only, with the None warning everywhere it applies; the None runtime behind the same interface | M | FR-235, FR-208, FR-207 | UM-V2 | P34-03 |
| **P34-14** Host preparation in Server setup: sudo commands shown and checked, never root; only levels whose checks pass are offered; rootless under the server account, one container per User space | M | FR-232, FR-238, FR-216 | UM-V2 | P34-13, P29-13 |
| **P34-15** Change the level later: each User space moves at its next start, keeping files and sign-ins; restart to apply in the admin console; recorded | M | FR-236 | UM-V3 | P34-13, P34-09 |
| **P34-16** Solo mode on Linux may opt in to Container or Strong; macOS and Windows stay None | S | FR-237, FR-216 | — | P34-13 |
| **P34-17** A User space holds a Workspace per Project (clone and herdr workspace); harness sign-ins once for all of them; members may read their User's other Projects and are told to change only their own | M | FR-246, FR-207, FR-213, FR-212 | — | P34-13 |
| **P34-12** Tests (isolation checks between two users, harness check inside a workspace), docs, CHANGELOG, release | M | FR-133, NFR-23, NFR-25 | — | P34-09, P34-10, P34-11, P34-14, P34-15, P34-16, P34-17 |

## 5. Open questions schedule

| Question | Answer before | Why |
|---|---|---|
| Q2 harness headless + usage | P0 (spike P0-04) | Sets adapter scope for OpenCode and Antigravity |
| Q5 default git workflow | P0 (P0-05) | Courier's workflow engine reads the Git workflow standard |
| Q6 update channel | P0 (P0-06) | Release build and signing in P1-12 |
| Q1 external access | P0 (P0-07) | MVP default: refuse; full challenge only if needed (P9-07) |
| Q4 multi-user | before P5-09 | Rehearsals already show a second reviewer (FR-117a) |
| Q3 handoff threshold and graduation | P9 | Smart handoffs are experimental |
| Q7 attachable sessions | answered (rev 3) | Every session runs in herdr (ADR-009) |
| Q8 conversation rotation policy | P10 (P10-05) | Needs the spike's cost data; drives P13-07 |
| Q10 archetype change propagation | P10 (P10-06) | Shapes P12-04 |
| Q9 Windows support level | P15 (P15-04) | Depends on herdr's Windows beta |

## 6. Risks

| Risk | Effect | Mitigation |
|---|---|---|
| Antigravity has no usable headless mode (Q2) | One of three initial adapters slips | Spike first; ship Claude Code + OpenCode for MVP; keep the adapter interface harness-neutral |
| Context usage can only be estimated for some harnesses | Wrong compaction/handoff timing | Measured vs estimated flag (P3-11); compare estimates with real values (Q-34 answer) |
| Rich editor + agent inline proposals are complex (P5-12) | MVP slips | Use proven libraries (e.g. TipTap or CodeMirror); proposals as plain diffs first |
| Attachment viewer rendering untrusted HTML mockups | Script access to the app | Sandboxed iframe with no same-origin access |
| Subscription rate limits slow the team | Throughput drops | Pause/resume (P3-13), concurrency limits, schedule heavy work off-peak |
| Scope creep from experimental features | MVP never lands | Experimental work stays in P9 behind flags until a graduation review |
| herdr API changes (0.9.x, frequent releases) | go-build-it breaks after a herdr update | Types generated from `herdr api schema` (P11-01), capability check at connect, pinned herdr in CI plus a weekly latest-herdr job (P11-07), weekly upstream review (P15-03) |
| Transcript formats and screen-based state are not documented as stable | Wrong usage or status | Per-harness transcript readers with fixtures (P13-04); herdr state is authoritative; follow Ovis's readers (NFR-30) |
| Long-running conversations get expensive or degrade | Cost and quality drop | Memory kept in go-build-it, rotation policy (Q8, P13-07), fresh conversation per Lens review (P13-11) |
| herdr on Windows is beta | Windows lags | Support Windows at herdr's level (Q9, P15-04) |
| Permission prompts stall unattended members | Work waits on the human | Permission modes and allowlists, optional Claude permission hook (P13-10); blocked members surface in the Inbox (P14-05) |

## 7. Tracking

Status lives in [`tracker-data.js`](tracker-data.js) and is shown by [`index.html`](index.html). Set a task's `status` to `todo`, `in-progress`, `blocked` or `done` and commit. The task tables in this document are generated from the same data, so regenerate them when tasks are added or renamed:

- `python3 scripts/docs/add_rev3_phases.py`: re-sync requirements and rev 3 tasks into the data, and check coverage
- `python3 scripts/docs/setstatus.py done P10-04`: set task status
- `python3 scripts/docs/genmd.py`: regenerate this file
- `python3 scripts/docs/md2html.py docs/tracker/plan.md docs/tracker/plan.html` (and the same for `docs/requirements.md`): regenerate the HTML views
