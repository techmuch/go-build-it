// go-build-it delivery tracker data. Edit task "status" values here
// (todo | in-progress | blocked | done) and update "updated". The page reads this file.
window.TRACKER = {
 "project": "go-build-it",
 "updated": "2026-11-30",
 "sizes": {
  "S": 1,
  "M": 3,
  "L": 8
 },
 "phases": [
  {
   "id": "P0",
   "name": "Foundations & decisions",
   "mvp": true,
   "goal": "Lock the requirements and UI baseline, answer the questions that block building, and set up the repo, CI, standards and design kit.",
   "gate": "Decisions review",
   "gateCriteria": [
    "Approach A confirmed as UI baseline",
    "Q2 spike results recorded; adapters scoped",
    "Q1, Q5, Q6 decided (Q4 can wait for P9)",
    "Repo builds a CalVer-stamped binary in CI"
   ],
   "gateApproved": "2026-11-08",
   "gateApprovedBy": "david (owner)"
  },
  {
   "id": "P1",
   "name": "Core platform (walking skeleton)",
   "mvp": true,
   "goal": "One Go binary with embedded React: config, SQLite, API, CLI parity, access classification, Tailscale Serve, live updates, history store, desktop shell.",
   "gate": "Skeleton demo",
   "gateCriteria": [
    "Install, open on localhost and over Tailscale Serve with the right identity badge",
    "Every API call has a CLI command with --json",
    "History records every write with who/what/when/why"
   ],
   "gateApproved": "2026-11-08",
   "gateApprovedBy": "david (owner)"
  },
  {
   "id": "P2",
   "name": "Projects, catalog & artifacts",
   "mvp": true,
   "goal": "Manage real projects: catalog cards, project overview, roadmap and item detail, artifacts with git revisions, values and problem definition.",
   "gate": "Catalog review",
   "gateCriteria": [
    "6 real repos imported and shown correctly",
    "Release, website, CI and unpushed-work data on every card",
    "Roadmap items open their detail page"
   ],
   "gateApproved": "2026-11-08",
   "gateApprovedBy": "david (owner)"
  },
  {
   "id": "P3",
   "name": "Team, standards & harness engine",
   "mvp": true,
   "goal": "Personas and standards feed headless harness sessions; the queue dispatches tasks; context is monitored; compaction and rate limits are handled.",
   "gate": "Adapter demo",
   "gateCriteria": [
    "Claude Code and OpenCode each finish a task headlessly (Antigravity if Q2 allows)",
    "Context % visible live, marked measured or estimated",
    "Compaction logged; rate-limit pause and auto-resume shown",
    "Queue survives a restart"
   ],
   "gateApproved": "2026-11-08",
   "gateApprovedBy": "david (owner)"
  },
  {
   "id": "P4",
   "name": "Courier: git & release",
   "mvp": true,
   "goal": "The Git / Release Manager runs the workflow from the Git workflow standard: branches, PRs, CI, merges, CalVer releases and Pages, with no LLM unless judgment is needed.",
   "gate": "Release rehearsal",
   "gateCriteria": [
    "Task → branch → PR → merge → tag → Pages, end to end on a sample project",
    "Nothing completed is left unpushed",
    "From here go-build-it can manage its own remaining phases (dogfooding)"
   ],
   "gateApproved": "2026-11-08",
   "gateApprovedBy": "david (owner)"
  },
  {
   "id": "P5",
   "name": "Human-in-the-loop (MVP)",
   "mvp": true,
   "goal": "Questions, attachment viewer, dictation, assessment-style work review, review gates and dress rehearsals, option sets, and agent-assisted editing of artifacts, personas and standards.",
   "gate": "MVP dress rehearsal",
   "gateCriteria": [
    "Full desktop UAT walkthrough passes for the Owner role",
    "A real feature goes option set → rehearsal → build → assessment review → release",
    "MVP release tagged"
   ],
   "gateApproved": "2026-11-08",
   "gateApprovedBy": "david (owner)"
  },
  {
   "id": "P6",
   "name": "Mobile web UI",
   "mvp": false,
   "goal": "The separate phone UI from Approach A mobile: projects, inbox, answer, review, rehearsal, options, sessions with terminal, viewer, more.",
   "gate": "One-handed UAT",
   "gateCriteria": [
    "Answer a blocking question, approve a review and give rehearsal feedback one-handed in under a minute each",
    "Phone e2e screenshots in docs"
   ],
   "gateApproved": "2026-11-08",
   "gateApprovedBy": "david (owner)"
  },
  {
   "id": "P7",
   "name": "Observability & self-improvement",
   "mvp": false,
   "goal": "History UI and event detail pages, metrics agents can analyze, and improvement proposals that go through normal review.",
   "gate": "First retro",
   "gateCriteria": [
    "Rebuild any task's story from history alone",
    "An agent proposes an improvement from real metrics and it is reviewed"
   ],
   "gateApproved": "2026-11-08",
   "gateApprovedBy": "david (owner)"
  },
  {
   "id": "P8",
   "name": "Docs, UAT, updates & integrations",
   "mvp": false,
   "goal": "Embedded searchable docs with auto-captured screenshots, the per-role UAT walkthrough, finished settings, auto-update with rollback, MCP server.",
   "gate": "v1 UAT",
   "gateCriteria": [
    "UAT scripts for every role pass and regenerate docs screenshots",
    "Auto-update and rollback demonstrated",
    "External agent drives the app through MCP"
   ],
   "gateApproved": "2026-11-08",
   "gateApprovedBy": "david (owner)"
  },
  {
   "id": "P9",
   "name": "Experimental & expansion",
   "mvp": false,
   "goal": "Features behind flags or after v1: smart handoffs, attachable headed sessions, Pi-agent, Linux and Windows, external access challenge, multi-user.",
   "gate": "Graduation reviews",
   "gateCriteria": [
    "Each experimental feature has evidence (NFR-12 metrics) before it becomes default",
    "Linux and Windows pass the UAT suite"
   ],
   "gateApproved": "2026-11-08",
   "gateApprovedBy": "david (owner)"
  },
  {
   "id": "P10",
   "name": "herdr direction: decisions, spike & design",
   "mvp": false,
   "goal": "Record rev 3 (herdr as the only backend, per-project team members from archetypes), prove the herdr integration with a spike, decide the open questions, and redesign the affected mockups before building.",
   "gate": "herdr direction review",
   "gateCriteria": [
    "Requirements rev 3, ADR-009 and ADR-010 approved by the owner",
    "Spike: a Claude member in the gbi herdr session takes a prompt, finishes, reports its conversation ID and usage, and streams live to a browser",
    "Q8 and Q10 decided (Q9 can wait for P15)",
    "Rev 3 mockups (desktop, mobile, herdr layout) reviewed"
   ],
   "gateApproved": "2026-11-08",
   "gateApprovedBy": "david (owner)"
  },
  {
   "id": "P11",
   "name": "herdr runtime foundation",
   "mvp": false,
   "goal": "go-build-it owns and supervises the gbi herdr session: generated client, version and capability checks, onboarding and integrations, login service, event reconciliation, fake harness, CI with herdr on every platform.",
   "gate": "Runtime demo",
   "gateCriteria": [
    "Login starts go-build-it and the gbi herdr session; restarting go-build-it leaves agents running",
    "Doctor shows herdr version, session and integration status, and fixes outdated integrations",
    "CI is green on macOS, Linux and Windows with a pinned herdr"
   ],
   "gateApproved": "2026-11-08",
   "gateApprovedBy": "david (owner)"
  },
  {
   "id": "P12",
   "name": "Per-project teams from archetypes",
   "mvp": false,
   "goal": "Replace global teams and personas with global persona archetypes and per-project team members that can be tuned, compared with their archetype, and promoted back.",
   "gate": "Team review",
   "gateCriteria": [
    "Every imported project has a team made from starter archetypes",
    "A member's tuning, its difference from the archetype, and an archetype change applied per member are shown",
    "Each member's instruction file is generated in its worktree"
   ],
   "gateApproved": "2026-11-09",
   "gateApprovedBy": "david (owner)"
  },
  {
   "id": "P13",
   "name": "Team members on herdr",
   "mvp": false,
   "goal": "Run every AI team member as a long-running harness in its herdr pane: profiles, pane lifecycle, dispatch, transcripts, status, limits, conversation rotation, reconnection and labels. Remove tmux and headless runs.",
   "gate": "Member demo",
   "gateCriteria": [
    "Claude Code, Antigravity and Pi members each finish a task end to end through herdr, reviewed by Lens",
    "A blocked member shows as needing the human; herdr restart resumes members in their conversations",
    "herdr --session gbi shows every project and member labelled with role, task and context %",
    "No tmux or stream-json code remains"
   ],
   "gateApproved": "2026-11-09",
   "gateApprovedBy": "david (owner)"
  },
  {
   "id": "P14",
   "name": "Live terminal & UI",
   "mvp": false,
   "goal": "Watch and steer any team member from the desktop and mobile UI through herdr's terminal streams, and bring herdr state into the live views, Inbox, settings and history.",
   "gate": "Watch & steer UAT",
   "gateCriteria": [
    "Watch any member live on desktop and phone; take control and hand it back",
    "Blocked members appear in the Questions dashboard and mobile Inbox",
    "Every herdr state change, rotation and takeover is in the history"
   ],
   "gateApproved": "2026-11-09",
   "gateApprovedBy": "david (owner)"
  },
  {
   "id": "P15",
   "name": "Rev 3 docs, UAT & upstream watch",
   "mvp": false,
   "goal": "Update the embedded docs, UAT scripts and screenshots for the herdr flow, schedule the weekly herdr/Ovis upstream review, and settle Windows support.",
   "gate": "Rev 3 UAT",
   "gateCriteria": [
    "UAT scripts for every role pass on the herdr flow and regenerate screenshots",
    "The first scheduled upstream review has run and recorded its findings",
    "Windows support level decided (Q9) and documented"
   ],
   "gateApproved": "2026-11-09",
   "gateApprovedBy": "david (owner)",
   "gateEvidence": "User docs, README and mockups updated for rev 3; UAT (29 tests) drives the herdr flow per role including answering a waiting member in the live terminal, screenshots regenerated; weekly upstream-review workflow ran on GitHub (run 42585354081, no relevant changes) after the first review was recorded in docs/upstream; Windows supported at herdr's beta level (PowerShell pane commands, informational CI)."
  },
  {
   "id": "P16",
   "name": "Change log & guided updates",
   "mvp": false,
   "goal": "Keep go-build-it's change log in the repo and in the app, open it from the version number, check for updates there, and update with one button that shows each step completing, across the restart.",
   "gate": "Update UAT",
   "gateCriteria": [
    "Clicking the version (desktop and mobile) opens the change log with the installed version marked",
    "Check for updates lists every newer release's change log entry",
    "Update now runs all eight steps through a real restart against a signed test release, and the restarted server finishes the job",
    "A failed verification leaves the running version untouched and offers Try again; history records every update"
   ],
   "gateApproved": "2026-11-09",
   "gateApprovedBy": "david (owner)",
   "gateEvidence": "Desktop sidebar version and mobile More version open the change log (g v too), with the installed version marked. Check lists every newer release's notes and the sidebar shows 'update ready'. scripts/update_e2e.sh ran Update now from 2026.01.01.1 to 2026.12.31.1 against a fake signed release while a demo member was blocked in herdr: all eight steps were seen running and done, the server restarted in place (same PID) and finished the restart and reconnect steps, the blocked member S-3 was still live afterwards, the previous binary was kept, and update.completed was recorded. Go tests cover a tampered download, the wrong key, the wrong version and missing SHA256SUMS: each fails before Install with the binary untouched and Try again offered. Interrupted and wrong-version restarts and the rollback job are covered too. UAT 29/29 still passes."
  },
  {
   "id": "P17",
   "name": "Doctor & AI-agent install",
   "mvp": false,
   "goal": "Prove that gbi can start herdr and each harness inside it, explain every failure to a person or an AI agent with evidence and a fix, and let an AI agent install gbi from the GitHub URL alone.",
   "gate": "Doctor UAT",
   "gateCriteria": [
    "gbi doctor runs with no server; static and live tiers open and close a real pane in the gbi session",
    "The harness tier starts the scripted harness in herdr and reports a blocked or missing harness with evidence and a human fix",
    "--json exit codes 0/1/2, --fix and --report behave as specified; every result id has a troubleshooting section",
    "install.sh installs from a fake signed release, refuses a tampered one, and the installed gbi passes the doctor"
   ],
   "gateApproved": "2026-11-09",
   "gateApprovedBy": "david (owner)",
   "gateEvidence": "gbi doctor runs without the server; tiers tested against a real isolated herdr with the scripted harness (all tiers pass, blocked sign-in → human fix with screen evidence, harness missing inside panes → automatic set-binary fix); exit codes 0/1/2, --fix and --report; scripts/install_e2e.sh: tampered and wrong-key releases refused, missing release → exit 3, installed gbi passes every doctor tier; troubleshooting section per check id (test)"
  },
  {
   "id": "P18",
   "name": "Learn: lessons, practice project, harness control",
   "mvp": false,
   "goal": "Teach every feature through short lessons with pro tips, run in a practice project that costs nothing, show how to drive gbi from your AI harness, and explain why gbi is designed the way it is.",
   "gate": "Learn UAT",
   "gateCriteria": [
    "Every lesson can be completed in the practice project and each step checks itself off",
    "The coach panel's Show me goes to the right view and highlights the control; progress survives a reload",
    "Every $ gbi example in the lessons and cookbook runs against a demo instance",
    "How go-build-it thinks covers herdr, archetypes, worktrees, gates, questions, history and the route table, each linking its ADRs"
   ],
   "gateApproved": "2026-11-09",
   "gateApprovedBy": "david (owner)",
   "gateEvidence": "scripts/learn_e2e.sh: 16 gbi examples from lessons and cookbook run against a demo; web/e2e/learn.spec.ts completes all 11 lessons in the practice project with each step checked off (history events, visits, ticks), Show me highlights, progress survives reload, Esc/g l, phone Learn; How go-build-it thinks: 7 pages linking ADRs; UAT + keyboard 29/29 and update e2e still pass"
  },
  {
   "id": "P19",
   "name": "Folder trust",
   "mvp": false,
   "goal": "Start members, helpers and the doctor without a person: go-build-it answers a harness's folder trust prompt for folders it created, records it, and leaves every other prompt to the person.",
   "gate": "Folder trust UAT",
   "gateCriteria": [
    "A member whose harness starts at a trust prompt in its worktree runs its task without becoming blocked; agent.trusted is in the history",
    "The doctor's harness tier answers the trust prompt and passes; with the setting off it fails with a human fix naming the prompt",
    "Real Claude Code and Antigravity trust prompts are recognised and answered; sign-in and permission screens are not",
    "Folders outside ~/.go-build-it are never answered"
   ],
   "gateApproved": "2026-11-09",
   "gateApprovedBy": "david (owner)",
   "gateEvidence": "Folder trust: real Claude Code 2.1.321 and Antigravity 1.5.3 trust screens answered by hand and in unit tests; doctor and member tests with a fake trust screen in an isolated herdr; make test; UAT 29/29; CI green (PR #17)"
  },
  {
   "id": "P20",
   "name": "Project documents",
   "mvp": false,
   "goal": "Give every project the same documents: HTML entry points for requirements, mockups, plan and tracker, explicit labels for every file, a viewer that follows links, a comparison of mockups with the real app, and traceability.",
   "gate": "Documents UAT",
   "gateCriteria": [
    "The six Artifacts sub-tabs show the chosen HTML entry points in a sandbox; links between documents switch tabs and keep the anchor",
    "Files are labelled only by gbi artifacts add/label or the UI; unlabelled files are listed; changes are committed in docs/gbi.toml",
    "Compare shows each view with its screenshot side by side and overlaid; accept and file-task are stored with the checksum and come back on change",
    "gbi artifacts init, check, snapshot and gbi trace list work on a demo project and on go-build-it's own docs"
   ],
   "gateApproved": "2026-11-09",
   "gateApprovedBy": "david (owner)",
   "gateEvidence": "Project documents: internal/artifacts unit tests incl. go-build-it's own docs/gbi.toml passing the check; TestProjectDocuments through the real CLI (init, add, label, entry, check, compare accept/task, trace, snapshot, raw sandbox); UAT 31/31 incl. 03b documents and M14; Learn 14/14 incl. the new lesson 2 step; 19 CLI examples; update and install e2e; release 2026.11.09.2"
  },
  {
   "id": "P21",
   "name": "Tabs from docs/gbi.toml",
   "mvp": false,
   "goal": "Let each project decide its Artifacts sub-tabs in docs/gbi.toml: its own roles (e.g. vision), their order, their names, and leaving out roles such as mockups.",
   "gate": "Tabs UAT",
   "gateCriteria": [
    "A vision entry listed first in [entries] is the first sub-tab; tabs = [...] sets order and presence, titles rename",
    "A project without a mockups entry has no Mockups or Compare tab, and check does not report it",
    "gbi keeps order, tabs and titles when it rewrites the file; init creates only the roles used"
   ]
  },
  {
   "id": "P22",
   "name": "Starter archetypes & standards",
   "mvp": false,
   "goal": "Give every new installation strong starter personas and standards: full role instructions for the six archetypes, upgraded in place when never edited, and the owner's standards preloaded.",
   "gate": "Personas review",
   "gateCriteria": [
    "Each starter archetype states its mission, what good looks like, how it works with gbi commands, when it hands back and what it never does",
    "An unedited starter is upgraded as a new revision, keeping the owner's harness and model; edited ones are untouched; members move through the change review",
    "A fresh installation has the six archetypes and the starter standards; an existing one is not reseeded"
   ]
  },
  {
   "id": "P23",
   "name": "Remote access",
   "mvp": false,
   "goal": "Prove go-build-it is served on the tailnet, is this go-build-it and is private; show what else the machine serves; never take another service's address; a QR code for a phone.",
   "gate": "Remote access UAT",
   "gateCriteria": [
    "The checklist matches the Serve rule exactly, proves the round trip reaches this go-build-it, and fails when Funnel is on",
    "With another service on 443, setup names it, proposes go-build-it's own port and runs only after confirmation; stop removes only go-build-it's rule",
    "A QR code of the working URL appears in Settings and in gbi tailscale qr; gbi doctor reports tailscale.serve"
   ]
  },
  {
   "id": "P24",
   "name": "Model discovery & landing link",
   "mvp": false,
   "goal": "Choose models from what each harness actually offers, in a searchable list that still accepts any name; the logo and title lead to the landing page.",
   "gate": "Model picker review",
   "gateCriteria": [
    "Archetype and member model fields list the harness's models (agy, pi, opencode asked; Claude Code built in); any name can be typed, with a warning when unknown",
    "Lists are cached per harness, refresh on request or daily in the background, and a failed refresh keeps the last good list; gbi harnesses models returns the same",
    "Clicking or pressing Enter on the logo or title opens the project catalog"
   ]
  },
  {
   "id": "P25",
   "name": "Phones get the mobile UI",
   "mvp": false,
   "goal": "A phone always reaches a usable screen: the QR code and any desktop link open the mobile UI; the desktop site stays usable on a narrow screen.",
   "gate": "Phone review",
   "gateCriteria": [
    "Scanning the Remote access QR code opens /m/; the address is written under the code and gbi tailscale qr prints it",
    "On a phone, a desktop link (question, project, documents, session) opens the matching mobile screen; Desktop site sticks per device until Mobile UI",
    "On a narrow screen the desktop UI has a ☰ menu (closes on a choice, a tap outside, Esc) and no page is wider than the screen"
   ]
  },
  {
   "id": "P26",
   "name": "Harnesses that work in herdr",
   "mvp": false,
   "goal": "Real AI harnesses run go-build-it's work in herdr without silent stalls: prompts are delivered, helpers answer, answered questions resume work, reviews see the whole change, and a check proves it before every release.",
   "gate": "Harness check",
   "gateCriteria": [
    "scripts/harness_e2e.sh passes for Claude Code: a task without a permission stop, a helper answer, a blocking question that resumes by itself, a second task in the same conversation",
    "A stopped harness says what its screen shows (for example a model or plan menu)",
    "Approving a review with evidence gaps needs a reason; standards that don't apply aren't counted"
   ]
  },
  {
   "id": "P27",
   "name": "Dev mode and users",
   "mvp": false,
   "goal": "One person on one machine can play two users and try multi-user work: users exist, access roles and grants decide what each may do, every route is checked, and the dev bar switches users and explains each allow or deny.",
   "gate": "Two users in dev mode",
   "gateCriteria": [
    "gbi serve --dev creates david (Owner) and maria (Contributor); the dev bar switches between them on every desktop and phone screen",
    "As maria, approving a gate is denied and the bar names the missing permission; as david it is allowed",
    "Every action is recorded as the user acted as, marked dev with who switched",
    "Dev mode refuses to start while Tailscale Serve or external interfaces are on"
   ]
  },
  {
   "id": "P28",
   "name": "The personal Assistant, the setup wizard and warm harnesses",
   "mvp": false,
   "goal": "Every user sets up their Assistant in the browser (a harness signed in through a terminal on the page, or an API key) and nothing on their own machine; it is made from the Assistant archetype, tuned in their profile, always running while they are signed in, shown on every screen, the one every side chat talks to, and kept warm.",
   "gate": "Two Assistants at work",
   "gateCriteria": [
    "Switching to maria starts her Assistant; both Assistants show their status in the top bar and on the phone",
    "Every side chat (artifacts, archetypes, standards, Learn) talks to your Assistant, which drafts a change you accept",
    "The Assistant drafts an answer and a review verdict for its user and cannot submit either itself",
    "A warm Assistant starts replying within 5 s; a warm member starts a task within 10 s (NFR-24)",
    "maria finishes the setup wizard in the browser with Claude Code (or an API key) and her Assistant answers; skipping it leaves a Set up chip and a Finish setting up card"
   ]
  },
  {
   "id": "P29",
   "name": "Sign-in",
   "mvp": false,
   "goal": "Multi-user mode: people sign in with local accounts and a second step; the CLI, MCP and agent sessions use expiring tokens; loopback and Tailscale are trusted only as configured.",
   "gate": "Sign-in review",
   "gateCriteria": [
    "The owner switches to multi-user mode; maria accepts an invitation, sets a password and a passkey, and signs in",
    "gbi login gets a token; an agent session's token ends with its session; X-GBI-Persona is ignored",
    "Loopback is refused until trusted as a named service account; an unlinked Tailscale login gets the sign-in page",
    "A fresh shared-server install prints a one-time link; the admin finishes Server setup in the browser (or with gbi server setup) and invites maria, who sets up her own Assistant"
   ]
  },
  {
   "id": "P30",
   "name": "Users, View as and settings (the admin console)",
   "mvp": false,
   "goal": "Take 1: People & access with users, statuses, groups, service accounts and custom roles; each project has an Access tab that answers \"can this person do this, and why?\"; access is requested and granted from the inbox.",
   "gate": "Access review by the owner",
   "gateCriteria": [
    "Suspending a user ends their sessions and tokens at once and is recorded with the reason",
    "A custom role made by ticking permissions shows who it affects before saving",
    "Check access explains an allow or a deny for any user, AI member and permission",
    "A person without access requests it; the request lands in the project admin's inbox and can be granted"
   ]
  },
  {
   "id": "P31",
   "name": "Harness credentials",
   "mvp": false,
   "goal": "Shared or Per user credentials, as one setting: harnesses signed in before go-build-it starts, or API keys per harness and model, each tested by the doctor; work runs on the right person's credentials.",
   "gate": "Credentials review",
   "gateCriteria": [
    "In Per user mode, maria signs in her own Claude Code from her profile and her Assistant runs on it",
    "An API key is saved, tested, never shown again and never in a log",
    "Automatic dispatch starts paid work only for a project that names whose credentials pay"
   ]
  },
  {
   "id": "P32",
   "name": "Sign-off records",
   "mvp": false,
   "goal": "Gates are signed off by the groups that must sign them, in order or together; sign-offs are tied to versions; an access review finds risky access and exports it.",
   "gate": "Sign-off rehearsal",
   "gateCriteria": [
    "A gate with a two-step route reaches each signer's inbox and shows progress; changing the artifact withdraws the sign-off",
    "Nobody can sign off their own work",
    "An access review lists unused accounts and self-approval risks and exports CSV"
   ]
  },
  {
   "id": "P33",
   "name": "Single sign-on (OIDC)",
   "mvp": false,
   "goal": "People sign in with the organisation's identity provider; groups can follow its claims; a break-glass account stays.",
   "gate": "SSO sign-in",
   "gateCriteria": [
    "Settings test the OIDC connection and show the redirect URL",
    "A user signs in with SSO and is matched by verified email; a group follows a claim",
    "Local accounts can be turned off with one break-glass account kept"
   ]
  },
  {
   "id": "P34",
   "name": "User spaces and isolation levels",
   "mvp": false,
   "goal": "Every User has one User space at every isolation level, with a Workspace per Project inside it; the Admin chooses None, Container (runc) or Strong (gVisor, no KVM needed) in Server setup and can change it later; images pulled with go-containerregistry, no daemon, never root; code leaves only through the Forge.",
   "gate": "Two users, two workspaces",
   "gateCriteria": [
    "On a stock Linux server, david and maria each get a workspace; from inside maria's, nothing of david's (files, processes, credentials) or the server's data can be seen",
    "An agent task runs in its starter's workspace, is watched and taken over from the UI, and its change leaves only through Courier and review",
    "A workspace starts in under 3 s, and a real task (npm ci, tests, git) runs within 10% of the host or with a reasoned exception (NFR-25)",
    "The doctor explains what a host is missing for the runtime; macOS and Windows stay None and solo mode on Linux defaults to None",
    "Switching the level from None to Strong moves each User space at its next start with its files and sign-ins; at None the warning shows in Settings, the admin console and the doctor"
   ]
  }
 ],
 "tasks": [
  {
   "id": "P0-01",
   "phase": "P0",
   "title": "Requirements draft (rev 2, incl. mockup feedback)",
   "reqs": [
    "FR-01"
   ],
   "views": [],
   "size": "M",
   "deps": [],
   "status": "done",
   "done": "docs/requirements.md rev 2 committed; IDs stable.",
   "q": []
  },
  {
   "id": "P0-02",
   "phase": "P0",
   "title": "Three UI approaches mocked; Approach A reviewed",
   "reqs": [
    "FR-34",
    "FR-35"
   ],
   "views": [
    "A-all"
   ],
   "size": "L",
   "deps": [
    "P0-01"
   ],
   "status": "done",
   "done": "docs/mockups rev 2 with overview and change log.",
   "q": []
  },
  {
   "id": "P0-03",
   "phase": "P0",
   "title": "Confirm Approach A as baseline; list aspects borrowed from B/C",
   "reqs": [
    "FR-34",
    "FR-35"
   ],
   "views": [
    "A-all"
   ],
   "size": "S",
   "deps": [
    "P0-02"
   ],
   "status": "done",
   "done": "Decision recorded in docs/decisions/ADR-001-ui-approach.md.",
   "q": []
  },
  {
   "id": "P0-04",
   "phase": "P0",
   "title": "Harness spike: headless + usage reporting for Claude Code, OpenCode, Antigravity",
   "reqs": [
    "FR-60",
    "FR-61",
    "FR-62",
    "FR-71"
   ],
   "views": [],
   "size": "M",
   "deps": [],
   "status": "done",
   "done": "Each harness: start headless, stream events, read context usage (measured or estimated), detect rate limits. Findings recorded against Q2.",
   "q": [
    "Q2"
   ]
  },
  {
   "id": "P0-05",
   "phase": "P0",
   "title": "Decide default git workflow; write the Git workflow standard",
   "reqs": [
    "FR-91"
   ],
   "views": [
    "A-v11"
   ],
   "size": "S",
   "deps": [],
   "status": "done",
   "done": "Branch naming, PR/MR rules, merge strategy, tagging written as a global standard.",
   "q": [
    "Q5"
   ]
  },
  {
   "id": "P0-06",
   "phase": "P0",
   "title": "Decide auto-update channel and signing",
   "reqs": [
    "FR-06"
   ],
   "views": [],
   "size": "S",
   "deps": [],
   "status": "done",
   "done": "Channel (GitHub Releases, Homebrew tap…) and signature scheme chosen.",
   "q": [
    "Q6"
   ]
  },
  {
   "id": "P0-07",
   "phase": "P0",
   "title": "Decide external-interface access for MVP (default: refuse; Tailscale only)",
   "reqs": [
    "FR-18",
    "NFR-21"
   ],
   "views": [],
   "size": "S",
   "deps": [],
   "status": "done",
   "done": "Decision recorded; full challenge deferred to P9-07 if needed.",
   "q": [
    "Q1"
   ]
  },
  {
   "id": "P0-08",
   "phase": "P0",
   "title": "Decide multi-user scope for v1",
   "reqs": [
    "FR-17",
    "FR-117a"
   ],
   "views": [],
   "size": "S",
   "deps": [],
   "status": "done",
   "done": "Single owner + attributed reviewers, or full roles. Affects rehearsal and review assignment.",
   "q": [
    "Q4"
   ]
  },
  {
   "id": "P0-09",
   "phase": "P0",
   "title": "Repo scaffold: Go module, React + TS + Vite, embed, lint, CI, CalVer stamping",
   "reqs": [
    "FR-01",
    "FR-05"
   ],
   "views": [],
   "size": "M",
   "deps": [],
   "status": "done",
   "done": "make build produces one binary with the frontend embedded; CI runs lint, unit and e2e.",
   "q": []
  },
  {
   "id": "P0-10",
   "phase": "P0",
   "title": "Write go-build-it's own global standards (backend, frontend, tests, docs, versioning)",
   "reqs": [
    "FR-50",
    "FR-51"
   ],
   "views": [
    "A-v11"
   ],
   "size": "S",
   "deps": [
    "P0-05"
   ],
   "status": "done",
   "done": "Markdown standards in repo; later imported into the app (dogfooding).",
   "q": []
  },
  {
   "id": "P0-11",
   "phase": "P0",
   "title": "Design tokens and component kit from Approach A (light + dark)",
   "reqs": [
    "FR-34"
   ],
   "views": [
    "A-v01",
    "A-v03b",
    "A-v04b"
   ],
   "size": "M",
   "deps": [
    "P0-09"
   ],
   "status": "done",
   "done": "Sidebar, topbar, table, chip, card, segmented control, editor shell, chat panel, viewer overlay; dark theme.",
   "q": []
  },
  {
   "id": "P0-12",
   "phase": "P0",
   "title": "Playwright e2e harness with desktop + phone screenshot capture",
   "reqs": [
    "FR-133"
   ],
   "views": [],
   "size": "S",
   "deps": [
    "P0-09"
   ],
   "status": "done",
   "done": "Every e2e test can save named screenshots at both sizes.",
   "q": []
  },
  {
   "id": "P1-01",
   "phase": "P1",
   "title": "State dir ~/.go-build-it and config loader (cross-platform paths)",
   "reqs": [
    "FR-03",
    "NFR-01"
   ],
   "views": [],
   "size": "S",
   "deps": [
    "P0-09"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P1-02",
   "phase": "P1",
   "title": "SQLite storage layer and migrations",
   "reqs": [
    "FR-04"
   ],
   "views": [],
   "size": "M",
   "deps": [
    "P1-01"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P1-03",
   "phase": "P1",
   "title": "HTTP API skeleton, OpenAPI spec, generated TS client",
   "reqs": [
    "FR-31"
   ],
   "views": [],
   "size": "M",
   "deps": [
    "P1-02"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P1-04",
   "phase": "P1",
   "title": "CLI gbi as an API client with --json; parity test",
   "reqs": [
    "FR-30",
    "FR-32"
   ],
   "views": [],
   "size": "M",
   "deps": [
    "P1-03"
   ],
   "status": "done",
   "done": "A test fails if any API operation lacks a CLI command.",
   "q": []
  },
  {
   "id": "P1-05",
   "phase": "P1",
   "title": "Request origin classifier and identity attribution",
   "reqs": [
    "FR-15",
    "FR-16",
    "FR-17"
   ],
   "views": [
    "A-v13"
   ],
   "size": "S",
   "deps": [
    "P1-03"
   ],
   "status": "done",
   "done": "Local, Tailscale Serve (with login) and external classified; identity badge in UI.",
   "q": []
  },
  {
   "id": "P1-06",
   "phase": "P1",
   "title": "Loopback-only default; external refused unless configured",
   "reqs": [
    "FR-19",
    "FR-18",
    "NFR-21"
   ],
   "views": [],
   "size": "S",
   "deps": [
    "P1-05",
    "P0-07"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P1-07",
   "phase": "P1",
   "title": "Tailscale Serve detection and guided setup",
   "reqs": [
    "FR-20"
   ],
   "views": [
    "A-v13"
   ],
   "size": "M",
   "deps": [
    "P1-05"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P1-08",
   "phase": "P1",
   "title": "Live updates channel (SSE) and client store",
   "reqs": [
    "FR-36"
   ],
   "views": [],
   "size": "M",
   "deps": [
    "P1-03"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P1-09",
   "phase": "P1",
   "title": "Desktop shell: sidebar, topbar, identity badge, routing, ⌘K stub",
   "reqs": [
    "FR-34"
   ],
   "views": [
    "A-v01"
   ],
   "size": "M",
   "deps": [
    "P0-11",
    "P1-03"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P1-10",
   "phase": "P1",
   "title": "History event store used by every write (who/what/when/why/origin)",
   "reqs": [
    "NFR-10"
   ],
   "views": [],
   "size": "M",
   "deps": [
    "P1-02"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P1-11",
   "phase": "P1",
   "title": "Background service install (launchd) and gbi service commands",
   "reqs": [
    "FR-02"
   ],
   "views": [],
   "size": "M",
   "deps": [
    "P1-04"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P1-12",
   "phase": "P1",
   "title": "Release build: single binary, CalVer tag, checksums, signature",
   "reqs": [
    "FR-01",
    "FR-05"
   ],
   "views": [],
   "size": "M",
   "deps": [
    "P0-06",
    "P0-09"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P2-01",
   "phase": "P2",
   "title": "Project model, import existing repo, lifecycle states",
   "reqs": [
    "FR-43"
   ],
   "views": [
    "A-v01"
   ],
   "size": "M",
   "deps": [
    "P1-02"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P2-02",
   "phase": "P2",
   "title": "Forge detection and gh / glab auth check",
   "reqs": [
    "FR-90"
   ],
   "views": [
    "A-v13"
   ],
   "size": "S",
   "deps": [
    "P2-01"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P2-03",
   "phase": "P2",
   "title": "Catalog view: cards, needs-you first, search, filter, sort",
   "reqs": [
    "FR-40",
    "FR-41",
    "FR-42"
   ],
   "views": [
    "A-v01",
    "A-M1"
   ],
   "size": "M",
   "deps": [
    "P1-09",
    "P2-01"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P2-04",
   "phase": "P2",
   "title": "Card data: release, commits since, website, CI, PRs/issues, placeholders",
   "reqs": [
    "FR-41",
    "FR-41a",
    "FR-44"
   ],
   "views": [
    "A-v01"
   ],
   "size": "M",
   "deps": [
    "P2-02"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P2-05",
   "phase": "P2",
   "title": "Unpushed-work detector and card warning",
   "reqs": [
    "FR-94"
   ],
   "views": [
    "A-v01"
   ],
   "size": "S",
   "deps": [
    "P2-01"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P2-06",
   "phase": "P2",
   "title": "Project overview page",
   "reqs": [
    "FR-41",
    "NFR-11"
   ],
   "views": [
    "A-v02",
    "A-M2"
   ],
   "size": "M",
   "deps": [
    "P2-03"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P2-07",
   "phase": "P2",
   "title": "Roadmap model (milestones, gates) and roadmap item detail page",
   "reqs": [
    "FR-45b",
    "FR-115"
   ],
   "views": [
    "A-v02",
    "A-v02b"
   ],
   "size": "M",
   "deps": [
    "P2-06"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P2-08",
   "phase": "P2",
   "title": "Artifacts browser: repo docs, git revisions, rendered Markdown and HTML mockups",
   "reqs": [
    "FR-45",
    "FR-46"
   ],
   "views": [
    "A-v03"
   ],
   "size": "M",
   "deps": [
    "P2-01"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P2-09",
   "phase": "P2",
   "title": "Problem definition and values with provenance",
   "reqs": [
    "FR-123"
   ],
   "views": [
    "A-v03"
   ],
   "size": "S",
   "deps": [
    "P2-08"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P3-01",
   "phase": "P3",
   "title": "Teams, personas, humans and roles; assign to projects",
   "reqs": [
    "FR-10",
    "FR-11",
    "FR-12",
    "FR-25",
    "FR-26"
   ],
   "views": [
    "A-v10"
   ],
   "size": "M",
   "deps": [
    "P1-03"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P3-02",
   "phase": "P3",
   "title": "Global standards store with project overrides and reasons",
   "reqs": [
    "FR-50",
    "FR-51",
    "FR-52"
   ],
   "views": [
    "A-v11"
   ],
   "size": "M",
   "deps": [
    "P1-03",
    "P0-10"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P3-03",
   "phase": "P3",
   "title": "Generate AGENTS.md / CLAUDE.md / OpenCode instructions per project and persona",
   "reqs": [
    "FR-53"
   ],
   "views": [
    "A-v11"
   ],
   "size": "S",
   "deps": [
    "P3-02",
    "P3-01"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P3-04",
   "phase": "P3",
   "title": "Harness adapter interface (start, events, input, usage, cancel, limits)",
   "reqs": [
    "FR-61"
   ],
   "views": [],
   "size": "M",
   "deps": [
    "P0-04"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P3-05",
   "phase": "P3",
   "title": "Claude Code adapter (stream-json)",
   "reqs": [
    "FR-60",
    "FR-62"
   ],
   "views": [],
   "size": "M",
   "deps": [
    "P3-04"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P3-06",
   "phase": "P3",
   "title": "OpenCode adapter (run/serve; usage estimate per Q-34)",
   "reqs": [
    "FR-62",
    "FR-71"
   ],
   "views": [],
   "size": "M",
   "deps": [
    "P3-04"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P3-07",
   "phase": "P3",
   "title": "Antigravity adapter (scope from Q2 spike)",
   "reqs": [
    "FR-62"
   ],
   "views": [],
   "size": "M",
   "deps": [
    "P3-04"
   ],
   "status": "done",
   "done": "",
   "q": [
    "Q2"
   ]
  },
  {
   "id": "P3-08",
   "phase": "P3",
   "title": "Harness detection and settings (UI + CLI)",
   "reqs": [
    "FR-63"
   ],
   "views": [
    "A-v13"
   ],
   "size": "S",
   "deps": [
    "P3-04"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P3-09",
   "phase": "P3",
   "title": "Git worktree per concurrent session",
   "reqs": [
    "FR-64"
   ],
   "views": [],
   "size": "S",
   "deps": [
    "P3-04"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P3-10",
   "phase": "P3",
   "title": "Session context preparation (task, reqs, standards, values, handoff)",
   "reqs": [
    "FR-70"
   ],
   "views": [
    "A-v05"
   ],
   "size": "M",
   "deps": [
    "P3-03",
    "P2-09"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P3-11",
   "phase": "P3",
   "title": "Context monitor with measured / estimated flag",
   "reqs": [
    "FR-71"
   ],
   "views": [
    "A-v05"
   ],
   "size": "S",
   "deps": [
    "P3-05",
    "P3-06"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P3-12",
   "phase": "P3",
   "title": "Compaction detection and history logging (MVP default)",
   "reqs": [
    "FR-72"
   ],
   "views": [
    "A-v05",
    "A-v12"
   ],
   "size": "S",
   "deps": [
    "P3-11",
    "P1-10"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P3-13",
   "phase": "P3",
   "title": "Rate-limit detection, pause and auto-resume",
   "reqs": [
    "FR-65"
   ],
   "views": [
    "A-v05"
   ],
   "size": "M",
   "deps": [
    "P3-05"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P3-14",
   "phase": "P3",
   "title": "Task queue: priorities, deps, role routing, concurrency, retries, persistence",
   "reqs": [
    "FR-80",
    "FR-81",
    "FR-82"
   ],
   "views": [
    "A-v06"
   ],
   "size": "L",
   "deps": [
    "P1-02"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P3-15",
   "phase": "P3",
   "title": "Dispatcher: pick task, start session as persona, resume after restart",
   "reqs": [
    "FR-60",
    "FR-81",
    "FR-82"
   ],
   "views": [
    "A-v06"
   ],
   "size": "M",
   "deps": [
    "P3-14",
    "P3-10"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P3-16",
   "phase": "P3",
   "title": "Sessions view: table, structured live output, terminal (raw) view",
   "reqs": [
    "FR-66",
    "NFR-11"
   ],
   "views": [
    "A-v05",
    "A-v05b"
   ],
   "size": "M",
   "deps": [
    "P3-15",
    "P1-08"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P3-17",
   "phase": "P3",
   "title": "PM sizing: flag tasks with repeated compactions; propose split",
   "reqs": [
    "FR-75"
   ],
   "views": [
    "A-v06"
   ],
   "size": "S",
   "deps": [
    "P3-12",
    "P3-14"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P4-01",
   "phase": "P4",
   "title": "Workflow engine from the Git workflow standard (with overrides)",
   "reqs": [
    "FR-91"
   ],
   "views": [
    "A-v11"
   ],
   "size": "M",
   "deps": [
    "P3-02",
    "P0-05"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P4-02",
   "phase": "P4",
   "title": "Deterministic git ops: branch, commit, push, PR/MR, CI status",
   "reqs": [
    "FR-92",
    "FR-93"
   ],
   "views": [
    "A-v09"
   ],
   "size": "M",
   "deps": [
    "P4-01",
    "P2-02"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P4-03",
   "phase": "P4",
   "title": "Agent-assisted ops: merge conflicts, release notes",
   "reqs": [
    "FR-92",
    "FR-93"
   ],
   "views": [],
   "size": "M",
   "deps": [
    "P4-02",
    "P3-15"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P4-04",
   "phase": "P4",
   "title": "Push guarantee and reconciliation loop",
   "reqs": [
    "FR-94"
   ],
   "views": [
    "A-v01"
   ],
   "size": "S",
   "deps": [
    "P4-02"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P4-05",
   "phase": "P4",
   "title": "Managed-project releases: CalVer tag and forge release",
   "reqs": [
    "FR-92",
    "FR-44"
   ],
   "views": [
    "A-v02"
   ],
   "size": "M",
   "deps": [
    "P4-02"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P4-06",
   "phase": "P4",
   "title": "Pages publishing (GitHub / GitLab) and stored URL",
   "reqs": [
    "FR-44"
   ],
   "views": [
    "A-v01",
    "A-v02"
   ],
   "size": "M",
   "deps": [
    "P4-05"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P4-07",
   "phase": "P4",
   "title": "Artifact revisions committed by Courier",
   "reqs": [
    "FR-46",
    "FR-45a"
   ],
   "views": [
    "A-v03b"
   ],
   "size": "S",
   "deps": [
    "P4-02"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P5-01",
   "phase": "P5",
   "title": "Questions: blocking / non-blocking, assumptions, answers routed to sessions",
   "reqs": [
    "FR-100",
    "FR-101",
    "FR-105"
   ],
   "views": [
    "A-v04"
   ],
   "size": "M",
   "deps": [
    "P3-15"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P5-02",
   "phase": "P5",
   "title": "Questions dashboard: triage list, detail, structured answers, propose value",
   "reqs": [
    "FR-102",
    "FR-103",
    "FR-104"
   ],
   "views": [
    "A-v04",
    "A-M3",
    "A-M4"
   ],
   "size": "M",
   "deps": [
    "P5-01"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P5-03",
   "phase": "P5",
   "title": "Attachment and mockup viewer: live HTML with viewports, images, diffs, logs, pins",
   "reqs": [
    "FR-102a",
    "FR-116a"
   ],
   "views": [
    "A-v04b",
    "A-M11"
   ],
   "size": "L",
   "deps": [
    "P0-11"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P5-04",
   "phase": "P5",
   "title": "Voice dictation component with editable transcript",
   "reqs": [
    "FR-107"
   ],
   "views": [
    "A-v04",
    "A-v09"
   ],
   "size": "S",
   "deps": [
    "P0-11"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P5-05",
   "phase": "P5",
   "title": "Lens assessment: standards, requirements, feedback addressed",
   "reqs": [
    "FR-54",
    "FR-112"
   ],
   "views": [
    "A-v09"
   ],
   "size": "M",
   "deps": [
    "P3-15",
    "P3-02"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P5-06",
   "phase": "P5",
   "title": "Mockup vs built comparison from e2e screenshots (side by side, overlay, slider)",
   "reqs": [
    "FR-112"
   ],
   "views": [
    "A-v09"
   ],
   "size": "M",
   "deps": [
    "P0-12",
    "P5-03"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P5-07",
   "phase": "P5",
   "title": "Work review page; verdicts feed follow-up task context",
   "reqs": [
    "FR-110",
    "FR-111",
    "FR-112"
   ],
   "views": [
    "A-v09",
    "A-M5"
   ],
   "size": "M",
   "deps": [
    "P5-05",
    "P5-06",
    "P4-02"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P5-08",
   "phase": "P5",
   "title": "Review gates block downstream work until approved",
   "reqs": [
    "FR-115",
    "FR-118"
   ],
   "views": [
    "A-v02b"
   ],
   "size": "S",
   "deps": [
    "P2-07",
    "P3-14"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P5-09",
   "phase": "P5",
   "title": "Dress rehearsal runner: steps, findings by several reviewers, live agent changes, gate decision",
   "reqs": [
    "FR-116",
    "FR-117",
    "FR-117a",
    "FR-118"
   ],
   "views": [
    "A-v08",
    "A-M6"
   ],
   "size": "L",
   "deps": [
    "P5-08",
    "P5-03"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P5-10",
   "phase": "P5",
   "title": "Option sets: generate against values, large preview, compare, combination tray",
   "reqs": [
    "FR-120",
    "FR-121",
    "FR-122",
    "FR-124"
   ],
   "views": [
    "A-v07",
    "A-M7"
   ],
   "size": "L",
   "deps": [
    "P5-03",
    "P2-09"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P5-11",
   "phase": "P5",
   "title": "Values and problem definition refined from answers, choices, feedback",
   "reqs": [
    "FR-123",
    "FR-105"
   ],
   "views": [
    "A-v03"
   ],
   "size": "S",
   "deps": [
    "P5-02",
    "P5-10"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P5-12",
   "phase": "P5",
   "title": "Artifact editor: WYSIWYG + Markdown, agent chat with inline proposals, save → revision",
   "reqs": [
    "FR-45a"
   ],
   "views": [
    "A-v03b"
   ],
   "size": "L",
   "deps": [
    "P4-07",
    "P3-15"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P5-13",
   "phase": "P5",
   "title": "Persona coach and rich persona editor",
   "reqs": [
    "FR-13"
   ],
   "views": [
    "A-v10"
   ],
   "size": "M",
   "deps": [
    "P5-12",
    "P3-01"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P5-14",
   "phase": "P5",
   "title": "Standards editing through the artifact editor with agent chat",
   "reqs": [
    "FR-51"
   ],
   "views": [
    "A-v11"
   ],
   "size": "S",
   "deps": [
    "P5-12",
    "P3-02"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P5-15",
   "phase": "P5",
   "title": "Needs-you aggregation: badges and overview card across questions, reviews, gates, options",
   "reqs": [
    "FR-104"
   ],
   "views": [
    "A-v02",
    "A-v01"
   ],
   "size": "S",
   "deps": [
    "P5-02",
    "P5-07",
    "P5-08",
    "P5-10"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P6-01",
   "phase": "P6",
   "title": "Mobile shell: routing and 4 bottom tabs",
   "reqs": [
    "FR-35"
   ],
   "views": [
    "A-M1"
   ],
   "size": "M",
   "deps": [
    "P1-09"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P6-02",
   "phase": "P6",
   "title": "Projects and project status screens",
   "reqs": [
    "FR-35",
    "FR-40",
    "FR-41"
   ],
   "views": [
    "A-M1",
    "A-M2"
   ],
   "size": "S",
   "deps": [
    "P6-01",
    "P2-06"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P6-03",
   "phase": "P6",
   "title": "Inbox and answer screen with dictation",
   "reqs": [
    "FR-104",
    "FR-107"
   ],
   "views": [
    "A-M3",
    "A-M4"
   ],
   "size": "M",
   "deps": [
    "P6-01",
    "P5-02",
    "P5-04"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P6-04",
   "phase": "P6",
   "title": "Review screen (assessment + verdict)",
   "reqs": [
    "FR-110",
    "FR-112"
   ],
   "views": [
    "A-M5"
   ],
   "size": "S",
   "deps": [
    "P6-01",
    "P5-07"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P6-05",
   "phase": "P6",
   "title": "Rehearsal step and option set screens",
   "reqs": [
    "FR-117",
    "FR-122"
   ],
   "views": [
    "A-M6",
    "A-M7"
   ],
   "size": "M",
   "deps": [
    "P5-09",
    "P5-10"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P6-06",
   "phase": "P6",
   "title": "Sessions and terminal view with key bar",
   "reqs": [
    "FR-66"
   ],
   "views": [
    "A-M8",
    "A-M10"
   ],
   "size": "M",
   "deps": [
    "P3-16"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P6-07",
   "phase": "P6",
   "title": "Full-screen viewer on phone",
   "reqs": [
    "FR-102a",
    "FR-116a"
   ],
   "views": [
    "A-M11"
   ],
   "size": "S",
   "deps": [
    "P5-03"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P6-08",
   "phase": "P6",
   "title": "More: read-only areas and chat-based edits",
   "reqs": [
    "FR-35"
   ],
   "views": [
    "A-M9"
   ],
   "size": "S",
   "deps": [
    "P6-01"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P6-09",
   "phase": "P6",
   "title": "PWA install; spike web push (out-of-app notifications stay out of scope)",
   "reqs": [
    "FR-106"
   ],
   "views": [],
   "size": "S",
   "deps": [
    "P6-01"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P7-01",
   "phase": "P7",
   "title": "History UI: search, filters, metric tiles",
   "reqs": [
    "NFR-10",
    "NFR-11"
   ],
   "views": [
    "A-v12"
   ],
   "size": "M",
   "deps": [
    "P1-10"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P7-02",
   "phase": "P7",
   "title": "Event detail views per type, human actions included",
   "reqs": [
    "NFR-14"
   ],
   "views": [
    "A-v12b"
   ],
   "size": "M",
   "deps": [
    "P7-01"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P7-03",
   "phase": "P7",
   "title": "Metrics pipeline: rework, answer time, time per task, compactions, limits",
   "reqs": [
    "NFR-12"
   ],
   "views": [
    "A-v12"
   ],
   "size": "M",
   "deps": [
    "P1-10"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P7-04",
   "phase": "P7",
   "title": "Agent improvement proposals through normal review",
   "reqs": [
    "NFR-13"
   ],
   "views": [
    "A-v12"
   ],
   "size": "M",
   "deps": [
    "P7-03",
    "P5-07"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P7-05",
   "phase": "P7",
   "title": "Agent-readable history export / analysis API",
   "reqs": [
    "NFR-12"
   ],
   "views": [],
   "size": "S",
   "deps": [
    "P7-03"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P8-01",
   "phase": "P8",
   "title": "Embedded docs: Markdown, search, contextual ? Docs links",
   "reqs": [
    "FR-130"
   ],
   "views": [
    "A-v14"
   ],
   "size": "M",
   "deps": [
    "P1-09"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P8-02",
   "phase": "P8",
   "title": "UAT walkthrough per role as Playwright scripts",
   "reqs": [
    "FR-132",
    "FR-133"
   ],
   "views": [
    "A-v14"
   ],
   "size": "L",
   "deps": [
    "P0-12",
    "P5-09"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P8-03",
   "phase": "P8",
   "title": "Screenshot regeneration into docs",
   "reqs": [
    "FR-131",
    "FR-133"
   ],
   "views": [
    "A-v14"
   ],
   "size": "S",
   "deps": [
    "P8-02",
    "P8-01"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P8-04",
   "phase": "P8",
   "title": "Settings page complete: harnesses, access, forges, experimental, updates",
   "reqs": [
    "FR-63",
    "FR-19",
    "FR-20"
   ],
   "views": [
    "A-v13"
   ],
   "size": "M",
   "deps": [
    "P3-08",
    "P1-07"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P8-05",
   "phase": "P8",
   "title": "Auto-update: verify, install when idle, roll back",
   "reqs": [
    "FR-06"
   ],
   "views": [
    "A-v13"
   ],
   "size": "M",
   "deps": [
    "P1-12"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P8-06",
   "phase": "P8",
   "title": "MCP server over the API",
   "reqs": [
    "FR-33"
   ],
   "views": [],
   "size": "M",
   "deps": [
    "P1-04"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P8-07",
   "phase": "P8",
   "title": "Security posture check: exposure tests; no sandbox by design",
   "reqs": [
    "NFR-20",
    "NFR-21"
   ],
   "views": [],
   "size": "S",
   "deps": [
    "P1-06"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P9-01",
   "phase": "P9",
   "title": "Smart handoffs behind experimental flag: threshold, briefing, Lens check, next session",
   "reqs": [
    "FR-72",
    "FR-73",
    "FR-74"
   ],
   "views": [
    "A-v05"
   ],
   "size": "L",
   "deps": [
    "P3-12",
    "P5-05"
   ],
   "status": "done",
   "done": "",
   "q": [
    "Q3"
   ]
  },
  {
   "id": "P9-02",
   "phase": "P9",
   "title": "Handoff vs compaction evaluation and graduation criteria",
   "reqs": [
    "FR-72",
    "NFR-12"
   ],
   "views": [
    "A-v12"
   ],
   "size": "M",
   "deps": [
    "P9-01",
    "P7-03"
   ],
   "status": "done",
   "done": "",
   "q": [
    "Q3"
   ]
  },
  {
   "id": "P9-03",
   "phase": "P9",
   "title": "Attachable headed sessions: PTY/multiplexer, attach, detach, control handback",
   "reqs": [
    "FR-67"
   ],
   "views": [
    "A-v05b",
    "A-M10"
   ],
   "size": "L",
   "deps": [
    "P3-16"
   ],
   "status": "done",
   "done": "",
   "q": [
    "Q7"
   ]
  },
  {
   "id": "P9-04",
   "phase": "P9",
   "title": "Pi-agent adapter",
   "reqs": [
    "FR-62"
   ],
   "views": [],
   "size": "M",
   "deps": [
    "P3-04"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P9-05",
   "phase": "P9",
   "title": "Linux support (systemd)",
   "reqs": [
    "NFR-01",
    "FR-02"
   ],
   "views": [],
   "size": "M",
   "deps": [
    "P1-11"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P9-06",
   "phase": "P9",
   "title": "Windows support (service, paths)",
   "reqs": [
    "NFR-01",
    "FR-02"
   ],
   "views": [],
   "size": "L",
   "deps": [
    "P1-11"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P9-07",
   "phase": "P9",
   "title": "External interface challenge (if Q1 allows external access)",
   "reqs": [
    "FR-18"
   ],
   "views": [],
   "size": "M",
   "deps": [
    "P1-06"
   ],
   "status": "done",
   "done": "",
   "q": [
    "Q1"
   ]
  },
  {
   "id": "P9-08",
   "phase": "P9",
   "title": "Multi-user roles and review assignment",
   "reqs": [
    "FR-17",
    "FR-117a"
   ],
   "views": [],
   "size": "L",
   "deps": [
    "P5-09"
   ],
   "status": "done",
   "done": "",
   "q": [
    "Q4"
   ]
  },
  {
   "id": "P10-01",
   "phase": "P10",
   "title": "Requirements rev 3: herdr backend, per-project team members, upstream tracking",
   "reqs": [
    "FR-01",
    "FR-07"
   ],
   "views": [],
   "size": "M",
   "deps": [],
   "status": "done",
   "done": "docs/requirements.md rev 3; Q7 answered, Q8–Q10 added.",
   "q": []
  },
  {
   "id": "P10-02",
   "phase": "P10",
   "title": "ADR-009: herdr is the only agent backend; ADR-008 superseded",
   "reqs": [
    "FR-60",
    "FR-07"
   ],
   "views": [],
   "size": "S",
   "deps": [
    "P10-01"
   ],
   "status": "done",
   "done": "docs/decisions/ADR-009-herdr-backend.md",
   "q": []
  },
  {
   "id": "P10-03",
   "phase": "P10",
   "title": "ADR-010: per-project team members from global persona archetypes",
   "reqs": [
    "FR-11",
    "FR-12"
   ],
   "views": [],
   "size": "S",
   "deps": [
    "P10-01"
   ],
   "status": "done",
   "done": "docs/decisions/ADR-010-project-team-members.md",
   "q": []
  },
  {
   "id": "P10-04",
   "phase": "P10",
   "title": "Spike: gbi herdr session, agent start + prompt --wait, agent_session → transcript usage, terminal observe → xterm.js",
   "reqs": [
    "FR-60",
    "FR-61",
    "FR-66",
    "FR-71"
   ],
   "views": [],
   "size": "M",
   "deps": [
    "P10-02"
   ],
   "status": "done",
   "done": "Spike notes appended to ADR-009; throwaway code not merged.",
   "q": []
  },
  {
   "id": "P10-05",
   "phase": "P10",
   "title": "Decide conversation rotation policy from spike cost data",
   "reqs": [
    "FR-76"
   ],
   "views": [],
   "size": "S",
   "deps": [
    "P10-04"
   ],
   "status": "done",
   "done": "",
   "q": [
    "Q8"
   ]
  },
  {
   "id": "P10-06",
   "phase": "P10",
   "title": "Decide how archetype changes reach project members",
   "reqs": [
    "FR-12b"
   ],
   "views": [],
   "size": "S",
   "deps": [
    "P10-03"
   ],
   "status": "done",
   "done": "",
   "q": [
    "Q10"
   ]
  },
  {
   "id": "P10-07",
   "phase": "P10",
   "title": "Mockups rev 3, desktop: live members, live terminal, archetypes, project team, herdr settings and setup, card and overview team panel, queue assignment",
   "reqs": [
    "FR-34",
    "FR-12a",
    "FR-66",
    "FR-67"
   ],
   "views": [
    "A-v01",
    "A-v02",
    "A-v05",
    "A-v05b",
    "A-v06",
    "A-v10",
    "A-v10b",
    "A-v13",
    "A-v15"
   ],
   "size": "L",
   "deps": [
    "P10-02",
    "P10-03"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P10-08",
   "phase": "P10",
   "title": "Mockups rev 3, mobile: members, terminal control and takeover, project team, blocked members in Inbox",
   "reqs": [
    "FR-35",
    "FR-66"
   ],
   "views": [
    "A-M2",
    "A-M3",
    "A-M8",
    "A-M10"
   ],
   "size": "M",
   "deps": [
    "P10-07"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P10-09",
   "phase": "P10",
   "title": "herdr layout spec: what herdr --session gbi shows (workspaces, grouped worktrees, pane labels, tokens, summaries, notifications)",
   "reqs": [
    "FR-67"
   ],
   "views": [],
   "size": "S",
   "deps": [
    "P10-04"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P10-10",
   "phase": "P10",
   "title": "Upstream baseline: docs/upstream/ with herdr and Ovis revisions reviewed and findings",
   "reqs": [
    "NFR-30"
   ],
   "views": [],
   "size": "S",
   "deps": [
    "P10-02"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P10-11",
   "phase": "P10",
   "title": "Docs tooling in the repo: tracker, plan and HTML generators under scripts/docs",
   "reqs": [],
   "views": [],
   "size": "S",
   "deps": [],
   "status": "done",
   "done": "scripts/docs/{add_rev3_phases,genmd,md2html,setstatus}.py",
   "q": []
  },
  {
   "id": "P11-01",
   "phase": "P11",
   "title": "herdr client: socket/named-pipe NDJSON transport, types generated from herdr api schema, ping capability check, supported version range",
   "reqs": [
    "NFR-32",
    "FR-07"
   ],
   "views": [],
   "size": "M",
   "deps": [
    "P10-04"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P11-02",
   "phase": "P11",
   "title": "Supervise herdr server --session gbi: start, health, restart, stop",
   "reqs": [
    "FR-07"
   ],
   "views": [],
   "size": "M",
   "deps": [
    "P11-01"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P11-03",
   "phase": "P11",
   "title": "Doctor and onboarding: herdr install and version, integration status, install or update integrations",
   "reqs": [
    "FR-07"
   ],
   "views": [
    "A-v15",
    "A-v13"
   ],
   "size": "M",
   "deps": [
    "P11-01",
    "P10-07"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P11-04",
   "phase": "P11",
   "title": "Login service brings up go-build-it and the gbi session; go-build-it restarts and updates leave agents running",
   "reqs": [
    "FR-08",
    "FR-02",
    "FR-06"
   ],
   "views": [],
   "size": "S",
   "deps": [
    "P11-02"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P11-05",
   "phase": "P11",
   "title": "Event subscription and snapshot reconciler with events_lost recovery",
   "reqs": [
    "NFR-11",
    "FR-68"
   ],
   "views": [],
   "size": "M",
   "deps": [
    "P11-01"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P11-06",
   "phase": "P11",
   "title": "Fake harness in herdr: reports state with pane.report_agent and writes a transcript",
   "reqs": [
    "FR-61"
   ],
   "views": [],
   "size": "M",
   "deps": [
    "P11-01"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P11-07",
   "phase": "P11",
   "title": "CI installs a pinned herdr on macOS, Linux and Windows; weekly job against latest herdr",
   "reqs": [
    "NFR-32",
    "NFR-01"
   ],
   "views": [],
   "size": "M",
   "deps": [
    "P11-06"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P12-01",
   "phase": "P12",
   "title": "Schema: archetypes and project_members replace global teams and personas",
   "reqs": [
    "FR-11",
    "FR-12",
    "FR-12d",
    "FR-12e"
   ],
   "views": [],
   "size": "M",
   "deps": [
    "P10-03"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P12-02",
   "phase": "P12",
   "title": "Starter archetype per built-in role",
   "reqs": [
    "FR-12",
    "FR-25"
   ],
   "views": [],
   "size": "S",
   "deps": [
    "P12-01"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P12-03",
   "phase": "P12",
   "title": "API, CLI and MCP: archetypes, project members (add, tune, remove), human roles per project",
   "reqs": [
    "FR-30",
    "FR-12a",
    "FR-12e"
   ],
   "views": [],
   "size": "M",
   "deps": [
    "P12-01"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P12-04",
   "phase": "P12",
   "title": "Archetype change review: affected members, per-member apply keeping tuning",
   "reqs": [
    "FR-12b"
   ],
   "views": [
    "A-v10"
   ],
   "size": "M",
   "deps": [
    "P12-03",
    "P10-06"
   ],
   "status": "done",
   "done": "",
   "q": [
    "Q10"
   ]
  },
  {
   "id": "P12-05",
   "phase": "P12",
   "title": "Promote member tuning to its archetype through the artifact editor",
   "reqs": [
    "FR-12c",
    "FR-13"
   ],
   "views": [
    "A-v03b"
   ],
   "size": "S",
   "deps": [
    "P12-03"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P12-06",
   "phase": "P12",
   "title": "Archetypes library and project Team tab with member detail and tuning",
   "reqs": [
    "FR-13",
    "FR-12a",
    "FR-10"
   ],
   "views": [
    "A-v10",
    "A-v10b"
   ],
   "size": "L",
   "deps": [
    "P12-03",
    "P10-07"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P12-07",
   "phase": "P12",
   "title": "Per-member instruction file generated in the member's worktree",
   "reqs": [
    "FR-53"
   ],
   "views": [],
   "size": "S",
   "deps": [
    "P12-01"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P12-08",
   "phase": "P12",
   "title": "Queue assignment to a role or a specific member; dispatcher picks a free member",
   "reqs": [
    "FR-81"
   ],
   "views": [
    "A-v06"
   ],
   "size": "M",
   "deps": [
    "P12-01"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P12-09",
   "phase": "P12",
   "title": "Catalog card and overview show the project team and each member's herdr state",
   "reqs": [
    "FR-41"
   ],
   "views": [
    "A-v01",
    "A-v02",
    "A-M2"
   ],
   "size": "S",
   "deps": [
    "P12-06",
    "P11-05"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P13-01",
   "phase": "P13",
   "title": "Harness profiles: Claude Code, Antigravity, Pi, OpenCode (kind, launch and resume args, transcript reader, limit signals)",
   "reqs": [
    "FR-61",
    "FR-62",
    "FR-63"
   ],
   "views": [],
   "size": "L",
   "deps": [
    "P11-01"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P13-02",
   "phase": "P13",
   "title": "Member pane lifecycle: workspace per project, member worktree opened grouped, agent start, name, release",
   "reqs": [
    "FR-12d",
    "FR-64",
    "FR-67"
   ],
   "views": [],
   "size": "M",
   "deps": [
    "P12-01",
    "P11-02"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P13-03",
   "phase": "P13",
   "title": "Dispatch: write .gbi-task.md, agent prompt --wait, hand completion to Courier and Lens",
   "reqs": [
    "FR-60",
    "FR-70"
   ],
   "views": [],
   "size": "M",
   "deps": [
    "P13-02",
    "P12-08"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P13-04",
   "phase": "P13",
   "title": "Transcript readers: structured events, messages and usage (measured or estimated) per harness",
   "reqs": [
    "FR-66",
    "FR-71",
    "NFR-10"
   ],
   "views": [],
   "size": "L",
   "deps": [
    "P13-01"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P13-05",
   "phase": "P13",
   "title": "Status mapping: herdr state drives session and task state; blocked becomes a needs-you item",
   "reqs": [
    "FR-68"
   ],
   "views": [],
   "size": "M",
   "deps": [
    "P11-05",
    "P13-02"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P13-06",
   "phase": "P13",
   "title": "Rate and usage limit detection with pause and auto-resume",
   "reqs": [
    "FR-65"
   ],
   "views": [],
   "size": "S",
   "deps": [
    "P13-04"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P13-07",
   "phase": "P13",
   "title": "Conversation continuity and rotation per policy; smart handoff starts the new conversation",
   "reqs": [
    "FR-69",
    "FR-76",
    "FR-72",
    "FR-73",
    "FR-74"
   ],
   "views": [],
   "size": "M",
   "deps": [
    "P13-04",
    "P10-05"
   ],
   "status": "done",
   "done": "",
   "q": [
    "Q8"
   ]
  },
  {
   "id": "P13-08",
   "phase": "P13",
   "title": "Reconnect after herdr or machine restart by conversation ID; queue resumes",
   "reqs": [
    "FR-69",
    "FR-82"
   ],
   "views": [],
   "size": "M",
   "deps": [
    "P13-05"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P13-09",
   "phase": "P13",
   "title": "herdr labels: pane metadata (name, role, task, context %), workspace summaries, notifications for gates and questions",
   "reqs": [
    "FR-67"
   ],
   "views": [],
   "size": "S",
   "deps": [
    "P13-02",
    "P10-09"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P13-10",
   "phase": "P13",
   "title": "Permission prompts: permission modes, per-project allowlists, optional Claude permission hook as structured approval",
   "reqs": [
    "FR-68"
   ],
   "views": [],
   "size": "M",
   "deps": [
    "P13-05"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P13-11",
   "phase": "P13",
   "title": "Lens reviews run in a fresh conversation per review",
   "reqs": [
    "FR-54",
    "FR-112"
   ],
   "views": [],
   "size": "S",
   "deps": [
    "P13-03"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P13-12",
   "phase": "P13",
   "title": "Interrupt, cancel and restart a member through herdr",
   "reqs": [
    "FR-61"
   ],
   "views": [],
   "size": "S",
   "deps": [
    "P13-02"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P13-13",
   "phase": "P13",
   "title": "Remove tmux mode, attachable_sessions flag and the headless stream-json path",
   "reqs": [
    "FR-60"
   ],
   "views": [],
   "size": "S",
   "deps": [
    "P13-03",
    "P13-04"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P14-01",
   "phase": "P14",
   "title": "Terminal bridge: herdr terminal session observe/control → WebSocket with ack-based flow control and takeover",
   "reqs": [
    "FR-66"
   ],
   "views": [],
   "size": "L",
   "deps": [
    "P11-01",
    "P10-04"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P14-02",
   "phase": "P14",
   "title": "Desktop terminal view with take control and hand back",
   "reqs": [
    "FR-66"
   ],
   "views": [
    "A-v05b"
   ],
   "size": "M",
   "deps": [
    "P14-01",
    "P10-07"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P14-03",
   "phase": "P14",
   "title": "Mobile terminal with key bar",
   "reqs": [
    "FR-35",
    "FR-66"
   ],
   "views": [
    "A-M10"
   ],
   "size": "M",
   "deps": [
    "P14-01",
    "P10-08"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P14-04",
   "phase": "P14",
   "title": "Live members view: herdr state, task, context %, structured view",
   "reqs": [
    "NFR-11",
    "FR-66"
   ],
   "views": [
    "A-v05",
    "A-M8"
   ],
   "size": "M",
   "deps": [
    "P13-04",
    "P13-05"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P14-05",
   "phase": "P14",
   "title": "Blocked members in the Questions dashboard and mobile Inbox",
   "reqs": [
    "FR-68",
    "FR-104"
   ],
   "views": [
    "A-v04",
    "A-M3"
   ],
   "size": "S",
   "deps": [
    "P13-05"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P14-06",
   "phase": "P14",
   "title": "Open in herdr: copy herdr --session gbi and focus the member's pane",
   "reqs": [
    "FR-67"
   ],
   "views": [
    "A-v05"
   ],
   "size": "S",
   "deps": [
    "P13-02"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P14-07",
   "phase": "P14",
   "title": "Settings: herdr section (version, session, socket, integrations)",
   "reqs": [
    "FR-63",
    "FR-07"
   ],
   "views": [
    "A-v13"
   ],
   "size": "S",
   "deps": [
    "P11-03"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P14-08",
   "phase": "P14",
   "title": "History events for herdr state changes, rotations and takeovers",
   "reqs": [
    "NFR-10",
    "NFR-14"
   ],
   "views": [
    "A-v12",
    "A-v12b"
   ],
   "size": "S",
   "deps": [
    "P13-05",
    "P14-01"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P15-01",
   "phase": "P15",
   "title": "User docs rewrite: install, team, sessions, settings, mobile and CLI for herdr and archetypes",
   "reqs": [
    "FR-130"
   ],
   "views": [
    "A-v14"
   ],
   "size": "M",
   "deps": [
    "P14-04",
    "P12-06"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P15-02",
   "phase": "P15",
   "title": "UAT scripts for the herdr flow per role; regenerate screenshots",
   "reqs": [
    "FR-132",
    "FR-133",
    "FR-131"
   ],
   "views": [
    "A-v14"
   ],
   "size": "L",
   "deps": [
    "P15-01",
    "P11-06"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P15-03",
   "phase": "P15",
   "title": "Weekly upstream review job for herdr and Ovis that opens an issue or PR",
   "reqs": [
    "NFR-31"
   ],
   "views": [],
   "size": "S",
   "deps": [
    "P10-10"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P15-04",
   "phase": "P15",
   "title": "Windows at herdr's support level",
   "reqs": [
    "NFR-01"
   ],
   "views": [],
   "size": "M",
   "deps": [
    "P11-07"
   ],
   "status": "done",
   "done": "",
   "q": [
    "Q9"
   ]
  },
  {
   "id": "P15-05",
   "phase": "P15",
   "title": "Rev 3 close-out: retire obsolete tests and text, mockup change log, coverage check",
   "reqs": [
    "FR-01"
   ],
   "views": [],
   "size": "S",
   "deps": [
    "P15-02"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P16-01",
   "phase": "P16",
   "title": "Requirements rev 4 (FR-06a–e), ADR-011, mockups 16 and M12, plan and tracker",
   "reqs": [
    "FR-06a",
    "FR-06b",
    "FR-06c",
    "FR-06d",
    "FR-06e"
   ],
   "views": [
    "A-v16",
    "A-M12",
    "A-v13",
    "A-v01"
   ],
   "size": "S",
   "deps": [],
   "status": "done",
   "done": "docs/requirements.md rev 4; docs/decisions/ADR-011-changelog-guided-updates.md; desktop view 16, mobile M12",
   "q": []
  },
  {
   "id": "P16-02",
   "phase": "P16",
   "title": "CHANGELOG.md embedded in the binary, parser and validity test; release tooling (gbi dev changelog release|notes) and make release check",
   "reqs": [
    "FR-06a",
    "FR-05"
   ],
   "views": [],
   "size": "S",
   "deps": [
    "P16-01"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P16-03",
   "phase": "P16",
   "title": "Update check lists every newer stable release with its notes and when it ran",
   "reqs": [
    "FR-06c"
   ],
   "views": [
    "A-v16"
   ],
   "size": "S",
   "deps": [
    "P16-01"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P16-04",
   "phase": "P16",
   "title": "Update job: eight named steps, download progress, binary self-test, saved to disk; Try again and Roll back",
   "reqs": [
    "FR-06d",
    "FR-06"
   ],
   "views": [
    "A-v16"
   ],
   "size": "M",
   "deps": [
    "P16-03"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P16-05",
   "phase": "P16",
   "title": "Restart in place (exec on macOS/Linux, spawn on Windows), port retry, restarted server finishes restart and reconnect steps",
   "reqs": [
    "FR-06d",
    "FR-08",
    "NFR-01"
   ],
   "views": [],
   "size": "M",
   "deps": [
    "P16-04"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P16-06",
   "phase": "P16",
   "title": "Automatic updater uses the same job; history events for start, completion, failure and rollback",
   "reqs": [
    "FR-06e",
    "NFR-10"
   ],
   "views": [],
   "size": "S",
   "deps": [
    "P16-04"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P16-07",
   "phase": "P16",
   "title": "API and CLI: changelog, updates check/install/job/rollback; regenerate the TS client",
   "reqs": [
    "FR-30",
    "FR-31",
    "FR-06d"
   ],
   "views": [],
   "size": "S",
   "deps": [
    "P16-04"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P16-08",
   "phase": "P16",
   "title": "Desktop change log page from the sidebar version (g v), check, Update now with live steps through the restart",
   "reqs": [
    "FR-06b",
    "FR-06c",
    "FR-06d"
   ],
   "views": [
    "A-v16",
    "A-v01",
    "A-v13"
   ],
   "size": "M",
   "deps": [
    "P16-07"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P16-09",
   "phase": "P16",
   "title": "Mobile change log screen from the version on More",
   "reqs": [
    "FR-06b",
    "FR-35"
   ],
   "views": [
    "A-M12",
    "A-M9"
   ],
   "size": "S",
   "deps": [
    "P16-08"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P16-10",
   "phase": "P16",
   "title": "End-to-end update test against a fake signed release with a real restart (scripts/update_e2e.sh, web/e2e/update.spec.ts)",
   "reqs": [
    "FR-06d",
    "FR-132"
   ],
   "views": [
    "A-v16"
   ],
   "size": "M",
   "deps": [
    "P16-05",
    "P16-08"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P16-11",
   "phase": "P16",
   "title": "Docs: settings and updates page, keyboard (g v), CLI, README release steps; keyboard test",
   "reqs": [
    "FR-130",
    "FR-06a"
   ],
   "views": [
    "A-v14"
   ],
   "size": "S",
   "deps": [
    "P16-08"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P17-01",
   "phase": "P17",
   "title": "Requirements rev 5 (FR-02a–b, FR-07a–e, FR-134–139), ADR-012, mockups 17–20 and M13, plan and tracker",
   "reqs": [
    "FR-02a",
    "FR-02b",
    "FR-07a",
    "FR-07b",
    "FR-07c",
    "FR-07d",
    "FR-07e",
    "FR-134",
    "FR-135",
    "FR-136",
    "FR-137",
    "FR-138",
    "FR-139"
   ],
   "views": [
    "A-v17",
    "A-v18",
    "A-v19",
    "A-v20",
    "A-M13"
   ],
   "size": "S",
   "deps": [],
   "status": "done",
   "done": "docs/requirements.md rev 5; docs/decisions/ADR-012-doctor-and-learning.md; desktop views 17–20, mobile M13",
   "q": [
    "Q11",
    "Q12"
   ]
  },
  {
   "id": "P17-02",
   "phase": "P17",
   "title": "internal/doctor: result contract (stable ids, evidence, auto/human fixes, docs link) and the static tier, incl. harnesses on the login service PATH",
   "reqs": [
    "FR-07a",
    "FR-07c",
    "FR-07"
   ],
   "views": [
    "A-v17"
   ],
   "size": "M",
   "deps": [
    "P17-01"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P17-03",
   "phase": "P17",
   "title": "Live tier: start the gbi session, open a throwaway doctor tab, echo round trip, harness binaries inside the pane, close",
   "reqs": [
    "FR-07b",
    "FR-08"
   ],
   "views": [
    "A-v17"
   ],
   "size": "M",
   "deps": [
    "P17-02"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P17-04",
   "phase": "P17",
   "title": "Harness tier (start, wait for ready, blocked/exited/timeout with screen evidence) and opt-in prompt tier; tested with the scripted harness in a real herdr",
   "reqs": [
    "FR-07b",
    "FR-60"
   ],
   "views": [
    "A-v17"
   ],
   "size": "M",
   "deps": [
    "P17-03"
   ],
   "status": "done",
   "done": "",
   "q": [
    "Q11"
   ]
  },
  {
   "id": "P17-05",
   "phase": "P17",
   "title": "gbi doctor in-process: --json with exit codes 0/1/2, --fix, --report with secrets removed, --tier, --harness, --prompt",
   "reqs": [
    "FR-07d",
    "FR-32"
   ],
   "views": [],
   "size": "S",
   "deps": [
    "P17-04"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P17-06",
   "phase": "P17",
   "title": "API (GET /api/doctor, POST /api/doctor/fix) and Settings → herdr setup UI: tiers, evidence, human fixes, Test harnesses, test prompt, Copy report",
   "reqs": [
    "FR-07a",
    "FR-07c",
    "FR-30"
   ],
   "views": [
    "A-v17",
    "A-v15"
   ],
   "size": "M",
   "deps": [
    "P17-05"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P17-07",
   "phase": "P17",
   "title": "Troubleshooting page with one section per doctor id, and a test that every id has one",
   "reqs": [
    "FR-07e",
    "FR-130"
   ],
   "views": [
    "A-v14"
   ],
   "size": "S",
   "deps": [
    "P17-02"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P17-08",
   "phase": "P17",
   "title": "scripts/install.sh and install.ps1: version and directory, checksum and Ed25519 signature checks; AGENTS.md; test that the README, scripts and binary carry the same public key",
   "reqs": [
    "FR-02b",
    "FR-06"
   ],
   "views": [],
   "size": "M",
   "deps": [
    "P17-01"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P17-09",
   "phase": "P17",
   "title": "README: Install with an AI agent (numbered steps, rules, build from source while no release exists)",
   "reqs": [
    "FR-02a"
   ],
   "views": [],
   "size": "S",
   "deps": [
    "P17-08",
    "P17-05"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P17-10",
   "phase": "P17",
   "title": "Install e2e: install.sh against a fake signed release (and a tampered one), then the installed gbi passes the doctor against an isolated herdr; in CI",
   "reqs": [
    "FR-02a",
    "FR-02b",
    "FR-07b"
   ],
   "views": [],
   "size": "M",
   "deps": [
    "P17-08",
    "P17-05"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P18-01",
   "phase": "P18",
   "title": "Lesson format in docs/learn (front matter, steps with check/show lines, Pro tips), parser and tests; API and CLI gbi learn list|get|start|done",
   "reqs": [
    "FR-134",
    "FR-135",
    "FR-30"
   ],
   "views": [],
   "size": "M",
   "deps": [
    "P17-01"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P18-02",
   "phase": "P18",
   "title": "Progress per user (learn_progress): steps checked from history events in the practice project, visits and ticks",
   "reqs": [
    "FR-135",
    "NFR-10"
   ],
   "views": [],
   "size": "M",
   "deps": [
    "P18-01"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P18-03",
   "phase": "P18",
   "title": "Practice project: gbi learn practice [--reset|--remove], seeded repo under ~/.go-build-it/practice, starter team on the scripted harness, practice label",
   "reqs": [
    "FR-136"
   ],
   "views": [
    "A-v18"
   ],
   "size": "M",
   "deps": [
    "P18-01"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P18-04",
   "phase": "P18",
   "title": "Learn page (g l): lessons with progress, practice project card, How go-build-it thinks",
   "reqs": [
    "FR-134",
    "FR-138"
   ],
   "views": [
    "A-v18"
   ],
   "size": "M",
   "deps": [
    "P18-02",
    "P18-03"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P18-05",
   "phase": "P18",
   "title": "Coach panel docked in the shell: current step, live check-off, Show me navigation and highlight, Pro tips, Esc to hide",
   "reqs": [
    "FR-134",
    "FR-135"
   ],
   "views": [
    "A-v19"
   ],
   "size": "M",
   "deps": [
    "P18-04"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P18-06",
   "phase": "P18",
   "title": "Mobile Learn screen (M13) and Learn on More",
   "reqs": [
    "FR-134",
    "FR-35"
   ],
   "views": [
    "A-M13",
    "A-M9"
   ],
   "size": "S",
   "deps": [
    "P18-04"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P18-07",
   "phase": "P18",
   "title": "Lessons 0–10 covering every feature, with Pro tips",
   "reqs": [
    "FR-134",
    "FR-132"
   ],
   "views": [
    "A-v18",
    "A-v19"
   ],
   "size": "L",
   "deps": [
    "P18-05"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P18-08",
   "phase": "P18",
   "title": "Drive gbi from your AI harness: lesson, cookbook page (Claude Code first; Antigravity, Pi, OpenCode notes) and gbi agent guide",
   "reqs": [
    "FR-137",
    "FR-33"
   ],
   "views": [
    "A-v20"
   ],
   "size": "M",
   "deps": [
    "P18-01"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P18-09",
   "phase": "P18",
   "title": "How go-build-it thinks: explanation pages linking the ADRs",
   "reqs": [
    "FR-138"
   ],
   "views": [
    "A-v18"
   ],
   "size": "S",
   "deps": [
    "P17-01"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P18-10",
   "phase": "P18",
   "title": "scripts/docs_examples.sh runs every $ gbi example in the lessons and cookbook against a demo instance",
   "reqs": [
    "FR-139"
   ],
   "views": [],
   "size": "S",
   "deps": [
    "P18-07",
    "P18-08"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P18-11",
   "phase": "P18",
   "title": "web/e2e/learn.spec.ts completes every lesson in the practice project and regenerates the lesson screenshots",
   "reqs": [
    "FR-139",
    "FR-133",
    "FR-131"
   ],
   "views": [
    "A-v18",
    "A-v19",
    "A-M13"
   ],
   "size": "M",
   "deps": [
    "P18-07"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P18-12",
   "phase": "P18",
   "title": "Docs and release notes: keyboard (g l), CLI page, README tests, CHANGELOG Unreleased; keyboard test",
   "reqs": [
    "FR-130",
    "FR-06a"
   ],
   "views": [
    "A-v14"
   ],
   "size": "S",
   "deps": [
    "P18-11",
    "P17-10"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P19-01",
   "phase": "P19",
   "title": "Requirements rev 6 (FR-07f, FR-68 amended), ADR-013 (amends ADR-009), plan and tracker",
   "reqs": [
    "FR-07f",
    "FR-68"
   ],
   "views": [],
   "size": "S",
   "deps": [],
   "status": "done",
   "done": "docs/requirements.md rev 6; docs/decisions/ADR-013-folder-trust.md",
   "q": []
  },
  {
   "id": "P19-02",
   "phase": "P19",
   "title": "internal/sessions/trust.go: recognise the trust screen and the keys that choose Yes; only folders inside go-build-it's directory; agent.send_keys with a pane fallback",
   "reqs": [
    "FR-07f"
   ],
   "views": [],
   "size": "M",
   "deps": [
    "P19-01"
   ],
   "status": "done",
   "done": "TrustKeys, TrustAllowed, AnswerTrust; unit tests hold the real Claude Code and Antigravity screens",
   "q": []
  },
  {
   "id": "P19-03",
   "phase": "P19",
   "title": "Answer it when a member starts, while it waits to be ready, and for helpers; agent.trusted history event",
   "reqs": [
    "FR-07f",
    "FR-68"
   ],
   "views": [],
   "size": "M",
   "deps": [
    "P19-02"
   ],
   "status": "done",
   "done": "members.go, run.go, ask.go; internal/app TestMemberTrustScreenAnswered",
   "q": []
  },
  {
   "id": "P19-04",
   "phase": "P19",
   "title": "Doctor harness tier answers it; names it in the human fix when the setting is off; fake member --start-trust",
   "reqs": [
    "FR-07f",
    "FR-07b"
   ],
   "views": [
    "A-v17"
   ],
   "size": "S",
   "deps": [
    "P19-02"
   ],
   "status": "done",
   "done": "internal/doctor TestTrustScreenAnswered",
   "q": []
  },
  {
   "id": "P19-05",
   "phase": "P19",
   "title": "Setting [agents] trust_folders (on by default) and the Settings toggle; docs (sessions, settings, troubleshooting), CHANGELOG",
   "reqs": [
    "FR-07f",
    "FR-07e"
   ],
   "views": [
    "A-v15"
   ],
   "size": "S",
   "deps": [
    "P19-03",
    "P19-04"
   ],
   "status": "done",
   "done": "Settings → Agent harnesses → Answer folder trust prompts",
   "q": []
  },
  {
   "id": "P20-01",
   "phase": "P20",
   "title": "Requirements rev 7 (FR-140–FR-150), ADR-014, mockups 21–26 and M14, plan and tracker",
   "reqs": [
    "FR-140",
    "FR-141",
    "FR-142",
    "FR-143",
    "FR-144",
    "FR-145",
    "FR-146",
    "FR-147",
    "FR-148",
    "FR-149",
    "FR-150"
   ],
   "views": [
    "A-v21",
    "A-v22",
    "A-v23",
    "A-v24",
    "A-v25",
    "A-v26",
    "A-M14"
   ],
   "size": "S",
   "deps": [],
   "status": "done",
   "done": "docs/requirements.md rev 7; docs/decisions/ADR-014-project-documents.md; desktop views 21–26, mobile M14",
   "q": []
  },
  {
   "id": "P20-02",
   "phase": "P20",
   "title": "internal/artifacts: docs/gbi.toml entries and labels (folder labels, fixed label list, validation), scan of docs/, Courier commits; routes and CLI artifacts list/add/label/entry",
   "reqs": [
    "FR-141",
    "FR-142",
    "FR-143",
    "FR-30"
   ],
   "views": [
    "A-v25"
   ],
   "size": "M",
   "deps": [
    "P20-01"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P20-03",
   "phase": "P20",
   "title": "Raw serving for the viewer: sandbox CSP, CORS for the page's own files, gbi-nav.js injected into HTML, Markdown opened rendered; gbi-md.js with requirement anchors",
   "reqs": [
    "FR-144",
    "FR-145"
   ],
   "views": [
    "A-v21",
    "A-v22"
   ],
   "size": "M",
   "deps": [
    "P20-01"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P20-04",
   "phase": "P20",
   "title": "Templates and gbi artifacts init (never overwrites); gbi artifacts check (entries, unlabelled, stale labels, broken links, unknown IDs)",
   "reqs": [
    "FR-149",
    "FR-150"
   ],
   "views": [
    "A-v25",
    "A-v26"
   ],
   "size": "M",
   "deps": [
    "P20-02"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P20-05",
   "phase": "P20",
   "title": "Traceability from IDs: requirements, data-view/data-req/data-route, task reqs and text; gaps; gbi trace list",
   "reqs": [
    "FR-146"
   ],
   "views": [
    "A-v24"
   ],
   "size": "M",
   "deps": [
    "P20-02"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P20-06",
   "phase": "P20",
   "title": "Compare: views × screenshots, states, docs/compare.json with SHA-256, accept and file task; gbi compare list/accept/task",
   "reqs": [
    "FR-147"
   ],
   "views": [
    "A-v23"
   ],
   "size": "M",
   "deps": [
    "P20-05"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P20-07",
   "phase": "P20",
   "title": "Tracker snapshot docs/tracker/tracker.json from milestones and tasks; gbi artifacts snapshot",
   "reqs": [
    "FR-148"
   ],
   "views": [
    "A-v26"
   ],
   "size": "S",
   "deps": [
    "P20-02"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P20-08",
   "phase": "P20",
   "title": "Artifacts UI: six sub-tabs, entry viewer that follows links and keeps the address, Support files with labels and entry points, Compare side by side and overlay, Traceability, Tracker",
   "reqs": [
    "FR-140",
    "FR-141",
    "FR-142",
    "FR-144",
    "FR-146",
    "FR-147",
    "FR-148"
   ],
   "views": [
    "A-v21",
    "A-v22",
    "A-v23",
    "A-v24",
    "A-v25",
    "A-v26"
   ],
   "size": "L",
   "deps": [
    "P20-03",
    "P20-04",
    "P20-06",
    "P20-07"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P20-09",
   "phase": "P20",
   "title": "Mobile: project Documents with the sub-tabs and Compare (M14)",
   "reqs": [
    "FR-140",
    "FR-147",
    "FR-35"
   ],
   "views": [
    "A-M14"
   ],
   "size": "S",
   "deps": [
    "P20-08"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P20-10",
   "phase": "P20",
   "title": "Project documents standard, agent guide, user docs and CLI examples; go-build-it's own docs/gbi.toml",
   "reqs": [
    "FR-150",
    "FR-130",
    "FR-139"
   ],
   "views": [
    "A-v14"
   ],
   "size": "S",
   "deps": [
    "P20-04"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P20-11",
   "phase": "P20",
   "title": "Demo and UAT e2e for the documents tabs (screenshots regenerated); CHANGELOG",
   "reqs": [
    "FR-133",
    "FR-06a"
   ],
   "views": [
    "A-v21",
    "A-v23",
    "A-v25"
   ],
   "size": "M",
   "deps": [
    "P20-08",
    "P20-10"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P20-12",
   "phase": "P20",
   "title": "Release 2026.11.09.2: signed binaries, install check",
   "reqs": [
    "FR-05",
    "FR-06"
   ],
   "views": [],
   "size": "S",
   "deps": [
    "P20-11"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P21-01",
   "phase": "P21",
   "title": "Requirements rev 8 (FR-151; FR-140 amended), ADR-014 amendment, mockup 25",
   "reqs": [
    "FR-151",
    "FR-140"
   ],
   "views": [
    "A-v25"
   ],
   "size": "S",
   "deps": [],
   "status": "done",
   "done": "docs/requirements.md rev 8; ADR-014 amendment",
   "q": []
  },
  {
   "id": "P21-02",
   "phase": "P21",
   "title": "Manifest: any role, [entries] order, tabs, titles; kept on rewrite; check and init follow the file",
   "reqs": [
    "FR-151",
    "FR-141",
    "FR-149",
    "FR-150"
   ],
   "views": [
    "A-v25"
   ],
   "size": "M",
   "deps": [
    "P21-01"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P21-03",
   "phase": "P21",
   "title": "Sub-tabs on desktop and phone from the manifest; docs, standard, changelog",
   "reqs": [
    "FR-151",
    "FR-140",
    "FR-130"
   ],
   "views": [
    "A-v21",
    "A-M14"
   ],
   "size": "S",
   "deps": [
    "P21-02"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P22-01",
   "phase": "P22",
   "title": "Requirements rev 9 (FR-12f, FR-50a); mockup 10 note",
   "reqs": [
    "FR-12f",
    "FR-50a"
   ],
   "views": [
    "A-v10"
   ],
   "size": "S",
   "deps": [],
   "status": "done",
   "done": "docs/requirements.md rev 9",
   "q": []
  },
  {
   "id": "P22-02",
   "phase": "P22",
   "title": "Starter archetype instructions for PM, architect, developer, QA, reviewer and release manager; upgrade unedited starters; role descriptions; release notes follow the release manager",
   "reqs": [
    "FR-12f",
    "FR-12",
    "FR-12b",
    "FR-93"
   ],
   "views": [
    "A-v10"
   ],
   "size": "M",
   "deps": [
    "P22-01"
   ],
   "status": "done",
   "done": "internal/team/starters.go; TestStarterInstructionsUpgrade",
   "q": []
  },
  {
   "id": "P22-03",
   "phase": "P22",
   "title": "New installations start with the starter standards from docs/standards; never reseed",
   "reqs": [
    "FR-50a",
    "FR-50"
   ],
   "views": [],
   "size": "S",
   "deps": [
    "P22-01"
   ],
   "status": "done",
   "done": "SeedStandards; TestNewInstallationDefaults",
   "q": []
  },
  {
   "id": "P22-04",
   "phase": "P22",
   "title": "User docs (starter archetypes table) and CHANGELOG",
   "reqs": [
    "FR-12f",
    "FR-130"
   ],
   "views": [],
   "size": "S",
   "deps": [
    "P22-02",
    "P22-03"
   ],
   "status": "done",
   "done": "docs/user/22-archetypes-and-members.md",
   "q": []
  },
  {
   "id": "P23-01",
   "phase": "P23",
   "title": "Requirements rev 9 (FR-20a-FR-20d), ADR-015, mockup 27",
   "reqs": [
    "FR-20a",
    "FR-20b",
    "FR-20c",
    "FR-20d"
   ],
   "views": [
    "A-v27"
   ],
   "size": "S",
   "deps": [],
   "status": "done",
   "done": "ADR-015; mockup v27",
   "q": []
  },
  {
   "id": "P23-02",
   "phase": "P23",
   "title": "Serve detection: exact rule, round trip to this go-build-it, Funnel, other services and their programs; setup never replaces an address; stop removes only its own rule; owner only; history",
   "reqs": [
    "FR-20",
    "FR-20a",
    "FR-20b"
   ],
   "views": [
    "A-v27"
   ],
   "size": "M",
   "deps": [
    "P23-01"
   ],
   "status": "done",
   "done": "internal/tailscale; tailscale_test.go",
   "q": []
  },
  {
   "id": "P23-03",
   "phase": "P23",
   "title": "Settings: Remote access card with the checklist, other services, proposal and confirm, stop, and the QR code; gbi tailscale qr",
   "reqs": [
    "FR-20a",
    "FR-20b",
    "FR-20c"
   ],
   "views": [
    "A-v27",
    "A-v13"
   ],
   "size": "M",
   "deps": [
    "P23-02"
   ],
   "status": "done",
   "done": "Org.tsx RemoteAccessCard; gbi tailscale qr",
   "q": []
  },
  {
   "id": "P23-04",
   "phase": "P23",
   "title": "Doctor check tailscale.serve and its troubleshooting section",
   "reqs": [
    "FR-20d",
    "FR-07c"
   ],
   "views": [],
   "size": "S",
   "deps": [
    "P23-02"
   ],
   "status": "done",
   "done": "doctor tailscale.serve; troubleshooting",
   "q": []
  },
  {
   "id": "P23-05",
   "phase": "P23",
   "title": "Scripted tailscale in the demo; UAT steps and screenshots; user docs; CHANGELOG",
   "reqs": [
    "FR-133",
    "FR-130",
    "FR-06a"
   ],
   "views": [
    "A-v27"
   ],
   "size": "S",
   "deps": [
    "P23-03",
    "P23-04"
   ],
   "status": "done",
   "done": "demo.sh scripted tailscale; UAT 13; 31+14+3 e2e passed",
   "q": []
  },
  {
   "id": "P23-06",
   "phase": "P23",
   "title": "Release 2026.11.12.1: signed binaries, install check",
   "reqs": [
    "FR-05",
    "FR-06"
   ],
   "views": [],
   "size": "S",
   "deps": [
    "P22-04",
    "P23-05"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P24-01",
   "phase": "P24",
   "title": "Requirements rev 10 (FR-63a, FR-34a); mockup 10",
   "reqs": [
    "FR-63a",
    "FR-34a"
   ],
   "views": [
    "A-v10"
   ],
   "size": "S",
   "deps": [],
   "status": "done",
   "done": "docs/requirements.md rev 10",
   "q": []
  },
  {
   "id": "P24-02",
   "phase": "P24",
   "title": "Model lists per harness profile: agy models, pi --list-models, opencode models, Claude Code built in; cached route gbi harnesses models",
   "reqs": [
    "FR-63a",
    "FR-61",
    "FR-30"
   ],
   "views": [],
   "size": "M",
   "deps": [
    "P24-01"
   ],
   "status": "done",
   "done": "internal/harness/models.go; internal/app/models.go",
   "q": []
  },
  {
   "id": "P24-03",
   "phase": "P24",
   "title": "ModelPicker for archetype default model and member override",
   "reqs": [
    "FR-63a",
    "FR-12",
    "FR-12a"
   ],
   "views": [
    "A-v10",
    "A-v10b"
   ],
   "size": "S",
   "deps": [
    "P24-02"
   ],
   "status": "done",
   "done": "Team.tsx ModelPicker",
   "q": []
  },
  {
   "id": "P24-04",
   "phase": "P24",
   "title": "Logo and title link to the landing page",
   "reqs": [
    "FR-34a",
    "FR-34"
   ],
   "views": [
    "A-v01"
   ],
   "size": "S",
   "deps": [],
   "status": "done",
   "done": "shell.tsx; keyboard e2e",
   "q": []
  },
  {
   "id": "P24-05",
   "phase": "P24",
   "title": "Tests, UAT step, docs and CHANGELOG",
   "reqs": [
    "FR-133",
    "FR-130",
    "FR-06a"
   ],
   "views": [
    "A-v10"
   ],
   "size": "S",
   "deps": [
    "P24-03",
    "P24-04"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P24-06",
   "phase": "P24",
   "title": "Release 2026.11.12.2: signed binaries, install check",
   "reqs": [
    "FR-05",
    "FR-06"
   ],
   "views": [],
   "size": "S",
   "deps": [
    "P24-05"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P25-01",
   "phase": "P25",
   "title": "Requirements rev 11 (FR-35a, FR-20c); mockups M9, M15, 27",
   "reqs": [
    "FR-35a",
    "FR-20c"
   ],
   "views": [
    "A-M9",
    "A-M15",
    "A-v27"
   ],
   "size": "S",
   "deps": [],
   "status": "done",
   "done": "docs/requirements.md rev 11",
   "q": []
  },
  {
   "id": "P25-02",
   "phase": "P25",
   "title": "QR code opens the mobile UI: PhoneURL in the status, written under the code, gbi tailscale qr",
   "reqs": [
    "FR-20c"
   ],
   "views": [
    "A-v27"
   ],
   "size": "S",
   "deps": [
    "P25-01"
   ],
   "status": "done",
   "done": "internal/tailscale; Org.tsx RemoteAccessCard",
   "q": []
  },
  {
   "id": "P25-03",
   "phase": "P25",
   "title": "Phone redirect to the matching mobile screen; Desktop site per device; Mobile UI clears it",
   "reqs": [
    "FR-35a",
    "FR-35"
   ],
   "views": [
    "A-M9",
    "A-M15"
   ],
   "size": "S",
   "deps": [
    "P25-01"
   ],
   "status": "done",
   "done": "web/src/phone.ts; App.tsx; Mobile.tsx More",
   "q": []
  },
  {
   "id": "P25-04",
   "phase": "P25",
   "title": "☰ drawer for the desktop UI on narrow screens; desktop pages fit the width",
   "reqs": [
    "FR-35a",
    "FR-34"
   ],
   "views": [
    "A-M15"
   ],
   "size": "S",
   "deps": [
    "P25-01"
   ],
   "status": "done",
   "done": "shell.tsx; styles.css",
   "q": []
  },
  {
   "id": "P25-05",
   "phase": "P25",
   "title": "Lessons started on the phone tick their visit steps",
   "reqs": [
    "FR-134",
    "FR-35"
   ],
   "views": [
    "A-M13"
   ],
   "size": "S",
   "deps": [
    "P25-03"
   ],
   "status": "done",
   "done": "Mobile.tsx LearnScreen",
   "q": []
  },
  {
   "id": "P25-06",
   "phase": "P25",
   "title": "Tests, UAT and keyboard steps, docs and CHANGELOG",
   "reqs": [
    "FR-133",
    "FR-130",
    "FR-06a"
   ],
   "views": [
    "A-M15"
   ],
   "size": "S",
   "deps": [
    "P25-02",
    "P25-03",
    "P25-04",
    "P25-05"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P25-07",
   "phase": "P25",
   "title": "Release 2026.11.12.3: signed binaries, install check",
   "reqs": [
    "FR-05",
    "FR-06"
   ],
   "views": [],
   "size": "S",
   "deps": [
    "P25-06"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P26-01",
   "phase": "P26",
   "title": "Resend a task a starting harness dropped (members)",
   "reqs": [
    "FR-60",
    "FR-68"
   ],
   "views": [],
   "size": "S",
   "deps": [],
   "status": "done",
   "done": "internal/sessions/run.go",
   "q": []
  },
  {
   "id": "P26-02",
   "phase": "P26",
   "title": "Claude Code members run in auto permission mode; a mode in the harness flags replaces it",
   "reqs": [
    "FR-63"
   ],
   "views": [],
   "size": "S",
   "deps": [],
   "status": "done",
   "done": "internal/harness/profile.go",
   "q": []
  },
  {
   "id": "P26-03",
   "phase": "P26",
   "title": "Answering the last blocking question resumes the task, waiting for a busy member; requested changes start the follow-up",
   "reqs": [
    "FR-105",
    "FR-111"
   ],
   "views": [],
   "size": "S",
   "deps": [],
   "status": "done",
   "done": "internal/questions, internal/app/app.go resumeTask",
   "q": []
  },
  {
   "id": "P26-04",
   "phase": "P26",
   "title": "One-question helpers: folder trust answered before the prompt, dropped prompts resent",
   "reqs": [
    "FR-206",
    "FR-07f"
   ],
   "views": [],
   "size": "S",
   "deps": [],
   "status": "done",
   "done": "internal/sessions/ask.go",
   "q": []
  },
  {
   "id": "P26-05",
   "phase": "P26",
   "title": "Reviewer gets the task, the whole change and the worktree; standards can be marked does not apply; npm and Node tests counted",
   "reqs": [
    "FR-112",
    "FR-112a"
   ],
   "views": [],
   "size": "M",
   "deps": [],
   "status": "done",
   "done": "internal/reviews",
   "q": []
  },
  {
   "id": "P26-06",
   "phase": "P26",
   "title": "Evidence gaps: no verdict preselected; approving with gaps needs a reason (desktop and phone); not run is never pass",
   "reqs": [
    "FR-112a",
    "FR-110"
   ],
   "views": [
    "A-v09",
    "A-M5"
   ],
   "size": "S",
   "deps": [
    "P26-05"
   ],
   "status": "done",
   "done": "Review.tsx, Mobile.tsx, reviews.go",
   "q": []
  },
  {
   "id": "P26-07",
   "phase": "P26",
   "title": "A stopped harness's screen becomes the reason the person sees",
   "reqs": [
    "FR-205",
    "FR-68"
   ],
   "views": [],
   "size": "S",
   "deps": [],
   "status": "done",
   "done": "internal/sessions/trust.go ScreenSummary",
   "q": []
  },
  {
   "id": "P26-08",
   "phase": "P26",
   "title": "Partial settings changes merge at every depth",
   "reqs": [
    "FR-63"
   ],
   "views": [],
   "size": "S",
   "deps": [],
   "status": "done",
   "done": "internal/app/routes.go mergeJSON",
   "q": []
  },
  {
   "id": "P26-09",
   "phase": "P26",
   "title": "One document action is one commit",
   "reqs": [
    "FR-46"
   ],
   "views": [],
   "size": "S",
   "deps": [],
   "status": "done",
   "done": "courier.CommitArtifacts",
   "q": []
  },
  {
   "id": "P26-10",
   "phase": "P26",
   "title": "Harness check script (NFR-23); measured on Claude Code with model opus",
   "reqs": [
    "NFR-23",
    "FR-07b"
   ],
   "views": [],
   "size": "M",
   "deps": [
    "P26-01",
    "P26-03",
    "P26-04",
    "P26-07"
   ],
   "status": "done",
   "done": "scripts/harness_e2e.sh",
   "q": []
  },
  {
   "id": "P26-11",
   "phase": "P26",
   "title": "Screens as built with a review against the vision; design mockups archived",
   "reqs": [
    "FR-141",
    "FR-133"
   ],
   "views": [],
   "size": "M",
   "deps": [],
   "status": "done",
   "done": "docs/mockups/index.html, scripts/e2e/capture_screens.cjs",
   "q": []
  },
  {
   "id": "P26-12",
   "phase": "P26",
   "title": "Requirements rev 12–13, ADR-016, user management mockups (Take 1 chosen, section D)",
   "reqs": [
    "FR-160",
    "FR-190",
    "FR-194",
    "FR-200"
   ],
   "views": [
    "UM-1a",
    "UM-D1",
    "UM-D2",
    "UM-D3",
    "UM-D4"
   ],
   "size": "M",
   "deps": [],
   "status": "done",
   "done": "docs/requirements.md rev 13; docs/decisions/ADR-016",
   "q": []
  },
  {
   "id": "P26-13",
   "phase": "P26",
   "title": "Doctor names a herdr socket path that is too long for the OS",
   "reqs": [
    "FR-07b",
    "FR-07"
   ],
   "views": [],
   "size": "S",
   "deps": [
    "P26-10"
   ],
   "status": "todo",
   "done": "",
   "q": []
  },
  {
   "id": "P26-14",
   "phase": "P26",
   "title": "Release 2026.11.20.1: signed binaries, install check, harness check",
   "reqs": [
    "FR-05",
    "FR-06",
    "NFR-23"
   ],
   "views": [],
   "size": "S",
   "deps": [
    "P26-10",
    "P26-11",
    "P26-12"
   ],
   "status": "done",
   "done": "",
   "q": []
  },
  {
   "id": "P27-01",
   "phase": "P27",
   "title": "Users table and store: ID, name, email, status, created and last seen; history points at user IDs",
   "reqs": [
    "FR-160",
    "FR-169"
   ],
   "views": [
    "UM-1a"
   ],
   "size": "M",
   "deps": [
    "P26-14"
   ],
   "status": "todo",
   "done": "",
   "q": []
  },
  {
   "id": "P27-03",
   "phase": "P27",
   "title": "Every route declares its permission in the route table; one check for UI, CLI and MCP; denials name the missing permission",
   "reqs": [
    "FR-185",
    "FR-30",
    "FR-31"
   ],
   "views": [],
   "size": "L",
   "deps": [],
   "status": "todo",
   "done": "",
   "q": []
  },
  {
   "id": "P27-04",
   "phase": "P27",
   "title": "AI members checked the same way, with their archetype's ceiling; acting for a person gets both their permissions",
   "reqs": [
    "FR-179"
   ],
   "views": [],
   "size": "M",
   "deps": [
    "P27-03"
   ],
   "status": "todo",
   "done": "",
   "q": []
  },
  {
   "id": "P27-05",
   "phase": "P27",
   "title": "Solo and multi-user modes; at least one Owner always",
   "reqs": [
    "FR-163",
    "FR-188"
   ],
   "views": [
    "UM-S2"
   ],
   "size": "S",
   "deps": [
    "P27-01"
   ],
   "status": "todo",
   "done": "",
   "q": []
  },
  {
   "id": "P27-06",
   "phase": "P27",
   "title": "Dev mode: gbi serve --dev, refused while reachable from other machines, shown in doctor and Settings",
   "reqs": [
    "FR-190"
   ],
   "views": [
    "UM-D1"
   ],
   "size": "S",
   "deps": [
    "P27-05"
   ],
   "status": "todo",
   "done": "",
   "q": []
  },
  {
   "id": "P27-07",
   "phase": "P27",
   "title": "Dev bar on every desktop and phone screen; switch user in one click and gbi dev as USER",
   "reqs": [
    "FR-191"
   ],
   "views": [
    "UM-D1"
   ],
   "size": "M",
   "deps": [
    "P27-06",
    "P27-03"
   ],
   "status": "todo",
   "done": "",
   "q": []
  },
  {
   "id": "P27-08",
   "phase": "P27",
   "title": "Two dev users on first start; add more from the bar",
   "reqs": [
    "FR-192"
   ],
   "views": [
    "UM-D1"
   ],
   "size": "S",
   "deps": [
    "P27-07"
   ],
   "status": "todo",
   "done": "",
   "q": []
  },
  {
   "id": "P27-09",
   "phase": "P27",
   "title": "Dev actions recorded as the user, marked dev with who switched; the bar explains the last allow or deny (whose request, and whether an AI member may)",
   "reqs": [
    "FR-193",
    "FR-186"
   ],
   "views": [
    "UM-D1"
   ],
   "size": "M",
   "deps": [
    "P27-07"
   ],
   "status": "todo",
   "done": "",
   "q": []
  },
  {
   "id": "P27-10",
   "phase": "P27",
   "title": "Per-user inbox, projects and pins follow the acting user; nothing of another user's shown",
   "reqs": [
    "FR-170"
   ],
   "views": [
    "UM-1d"
   ],
   "size": "M",
   "deps": [
    "P27-07"
   ],
   "status": "todo",
   "done": "",
   "q": []
  },
  {
   "id": "P27-12",
   "phase": "P27",
   "title": "Use GLOSSARY.md's words in code, UI, CLI and docs: AI member (not persona), Archetype, Review assessment (not Lens review; Lens is only a name), Team role, User space and Workspace",
   "reqs": [
    "FR-26",
    "FR-179"
   ],
   "views": [],
   "size": "M",
   "deps": [
    "P26-14"
   ],
   "status": "todo",
   "done": "",
   "q": []
  },
  {
   "id": "P27-11",
   "phase": "P27",
   "title": "Tests (route permission table, dev bar UAT for two users), docs, CHANGELOG, release",
   "reqs": [
    "FR-133",
    "FR-130",
    "NFR-23"
   ],
   "views": [
    "UM-D1"
   ],
   "size": "M",
   "deps": [
    "P27-04",
    "P27-08",
    "P27-09",
    "P27-10",
    "P27-12"
   ],
   "status": "todo",
   "done": "",
   "q": []
  },
  {
   "id": "P28-01",
   "phase": "P28",
   "title": "Assistant archetype (system-wide); each user's Assistant made from it; tuning and harness/model choice in the profile",
   "reqs": [
    "FR-195",
    "FR-12b"
   ],
   "views": [
    "UM-D3"
   ],
   "size": "M",
   "deps": [
    "P27-11"
   ],
   "status": "todo",
   "done": "",
   "q": []
  },
  {
   "id": "P28-02",
   "phase": "P28",
   "title": "Assistant always running while its user is signed in or switched to; own herdr pane in the user's User space; idle stop; conversation resumed",
   "reqs": [
    "FR-196"
   ],
   "views": [
    "UM-D3"
   ],
   "size": "M",
   "deps": [
    "P28-01"
   ],
   "status": "todo",
   "done": "",
   "q": []
  },
  {
   "id": "P28-03",
   "phase": "P28",
   "title": "Assistant status chip on every desktop and phone screen; the Assistant panel",
   "reqs": [
    "FR-197"
   ],
   "views": [
    "UM-D2"
   ],
   "size": "M",
   "deps": [
    "P28-02"
   ],
   "status": "todo",
   "done": "",
   "q": []
  },
  {
   "id": "P28-04",
   "phase": "P28",
   "title": "Every side chat talks to your Assistant (artifacts, archetypes, standards, persona coach, Learn)",
   "reqs": [
    "FR-194"
   ],
   "views": [
    "UM-D2"
   ],
   "size": "L",
   "deps": [
    "P28-03"
   ],
   "status": "todo",
   "done": "",
   "q": []
  },
  {
   "id": "P28-05",
   "phase": "P28",
   "title": "Assistant acts with its user's permissions and a token bound to both; drafts decisions for the user to confirm",
   "reqs": [
    "FR-198",
    "FR-199",
    "FR-167"
   ],
   "views": [
    "UM-D2"
   ],
   "size": "M",
   "deps": [
    "P28-02",
    "P27-04"
   ],
   "status": "todo",
   "done": "",
   "q": []
  },
  {
   "id": "P28-06",
   "phase": "P28",
   "title": "Warm harnesses: each signed-in user's Assistant and the Teams that are spun up, within count and memory limits",
   "reqs": [
    "FR-204"
   ],
   "views": [
    "UM-D4"
   ],
   "size": "L",
   "deps": [
    "P28-02"
   ],
   "status": "todo",
   "done": "",
   "q": [
    "Q17"
   ]
  },
  {
   "id": "P28-07",
   "phase": "P28",
   "title": "Measure start and reply times and memory per harness; set the defaults; NFR-24 in the harness check",
   "reqs": [
    "NFR-24",
    "NFR-23"
   ],
   "views": [
    "UM-D4"
   ],
   "size": "S",
   "deps": [
    "P28-06"
   ],
   "status": "todo",
   "done": "",
   "q": [
    "Q17"
   ]
  },
  {
   "id": "P28-09",
   "phase": "P28",
   "title": "Spike: sign Claude Code, Antigravity and Pi in through a web terminal on a server; record which need an API key",
   "reqs": [
    "FR-220",
    "FR-221"
   ],
   "views": [
    "UM-W2"
   ],
   "size": "S",
   "deps": [
    "P27-11"
   ],
   "status": "todo",
   "done": "",
   "q": []
  },
  {
   "id": "P28-10",
   "phase": "P28",
   "title": "Setup wizard: choose a harness, sign it in in a terminal on the page (link as a button, paste box), detect success by checking the harness; only its owner sees the terminal",
   "reqs": [
    "FR-219",
    "FR-220",
    "FR-224"
   ],
   "views": [
    "UM-W1",
    "UM-W2"
   ],
   "size": "L",
   "deps": [
    "P28-09",
    "P28-02"
   ],
   "status": "todo",
   "done": "",
   "q": []
  },
  {
   "id": "P28-11",
   "phase": "P28",
   "title": "Check step: a test prompt, a model that works on the person's plan; API key fallback",
   "reqs": [
    "FR-219",
    "FR-221",
    "FR-205"
   ],
   "views": [
    "UM-W3"
   ],
   "size": "M",
   "deps": [
    "P28-10"
   ],
   "status": "todo",
   "done": "",
   "q": []
  },
  {
   "id": "P28-12",
   "phase": "P28",
   "title": "Skip, the Set up chip and the Finish setting up checklist (home, profile, phone); Fix when a sign-in expires, with an inbox item",
   "reqs": [
    "FR-222",
    "FR-223"
   ],
   "views": [
    "UM-W4"
   ],
   "size": "M",
   "deps": [
    "P28-10",
    "P28-03"
   ],
   "status": "todo",
   "done": "",
   "q": []
  },
  {
   "id": "P28-15",
   "phase": "P28",
   "title": "Spin up a Project's Team: open its herdr workspace, start every AI member resuming its Conversation, PM first when limits bind; gbi team up and MCP",
   "reqs": [
    "FR-247",
    "FR-204"
   ],
   "views": [],
   "size": "M",
   "deps": [
    "P28-06"
   ],
   "status": "todo",
   "done": "",
   "q": []
  },
  {
   "id": "P28-16",
   "phase": "P28",
   "title": "Spin down: wait for running work (default) or stop now, sessions marked interrupted; Conversations kept",
   "reqs": [
    "FR-248"
   ],
   "views": [],
   "size": "S",
   "deps": [
    "P28-15"
   ],
   "status": "todo",
   "done": "",
   "q": []
  },
  {
   "id": "P28-17",
   "phase": "P28",
   "title": "Idle spin-down (My settings, default 30 minutes, capped by Server settings); the PM may spin its Team down with gbi team down; queued work spins members up; all recorded",
   "reqs": [
    "FR-249",
    "FR-250"
   ],
   "views": [],
   "size": "M",
   "deps": [
    "P28-16"
   ],
   "status": "todo",
   "done": "",
   "q": []
  },
  {
   "id": "P28-18",
   "phase": "P28",
   "title": "A Project's first tab: chat with the Project Manager (chat view of its pane) with a switch to its terminal view; Spin up and Spin down; Open team terminal (the whole herdr workspace in xterm); Copy command (gbi workspace attach)",
   "reqs": [
    "FR-251",
    "FR-227"
   ],
   "views": [],
   "size": "L",
   "deps": [
    "P28-15"
   ],
   "status": "todo",
   "done": "",
   "q": []
  },
  {
   "id": "P28-13",
   "phase": "P28",
   "title": "Findable everywhere: first sign-in, top bar, home card, profile, Settings, phone home and More, ⌘K, Learn lesson 0, docs",
   "reqs": [
    "FR-228"
   ],
   "views": [
    "UM-W4"
   ],
   "size": "S",
   "deps": [
    "P28-12"
   ],
   "status": "todo",
   "done": "",
   "q": []
  },
  {
   "id": "P28-08",
   "phase": "P28",
   "title": "Tests, docs, CHANGELOG, release",
   "reqs": [
    "FR-133",
    "FR-130"
   ],
   "views": [
    "UM-D2"
   ],
   "size": "M",
   "deps": [
    "P28-04",
    "P28-05",
    "P28-07",
    "P28-11",
    "P28-12",
    "P28-13"
   ],
   "status": "todo",
   "done": "",
   "q": []
  },
  {
   "id": "P29-01",
   "phase": "P29",
   "title": "Local accounts: Argon2id passwords, leaked-password check, admin reset",
   "reqs": [
    "FR-161",
    "NFR-22"
   ],
   "views": [
    "UM-S1"
   ],
   "size": "M",
   "deps": [
    "P27-11"
   ],
   "status": "todo",
   "done": "",
   "q": []
  },
  {
   "id": "P29-02",
   "phase": "P29",
   "title": "Second step: passkeys (WebAuthn) and one-time codes (TOTP); required per setting",
   "reqs": [
    "FR-161"
   ],
   "views": [
    "UM-S1",
    "UM-S2"
   ],
   "size": "L",
   "deps": [
    "P29-01"
   ],
   "status": "todo",
   "done": "",
   "q": [
    "Q15"
   ]
  },
  {
   "id": "P29-03",
   "phase": "P29",
   "title": "Web sessions: expiry, idle timeout, secure cookies, CSRF, lockout after failed tries",
   "reqs": [
    "FR-168",
    "FR-186"
   ],
   "views": [
    "UM-S2"
   ],
   "size": "M",
   "deps": [
    "P29-01"
   ],
   "status": "todo",
   "done": "",
   "q": []
  },
  {
   "id": "P29-04",
   "phase": "P29",
   "title": "Loopback untrusted in multi-user mode; trust as a named service account, with the warning",
   "reqs": [
    "FR-164",
    "NFR-21"
   ],
   "views": [
    "UM-S2"
   ],
   "size": "S",
   "deps": [
    "P29-03"
   ],
   "status": "todo",
   "done": "",
   "q": []
  },
  {
   "id": "P29-05",
   "phase": "P29",
   "title": "Tailscale identity only for linked users",
   "reqs": [
    "FR-165",
    "FR-17"
   ],
   "views": [
    "UM-S1"
   ],
   "size": "S",
   "deps": [
    "P29-03"
   ],
   "status": "todo",
   "done": "",
   "q": []
  },
  {
   "id": "P29-06",
   "phase": "P29",
   "title": "gbi login (device code), expiring revocable tokens for CLI and MCP",
   "reqs": [
    "FR-166"
   ],
   "views": [],
   "size": "M",
   "deps": [
    "P29-03"
   ],
   "status": "todo",
   "done": "",
   "q": []
  },
  {
   "id": "P29-07",
   "phase": "P29",
   "title": "Agent sessions get short-lived tokens; X-GBI-Persona ignored in multi-user mode; gbi users recover",
   "reqs": [
    "FR-167"
   ],
   "views": [],
   "size": "M",
   "deps": [
    "P29-06"
   ],
   "status": "todo",
   "done": "",
   "q": []
  },
  {
   "id": "P29-09",
   "phase": "P29",
   "title": "CLI contexts: gbi context add/use, gbi login per server; every changing command names its server; gbi mcp uses the context",
   "reqs": [
    "FR-226",
    "FR-166"
   ],
   "views": [],
   "size": "M",
   "deps": [
    "P29-06"
   ],
   "status": "todo",
   "done": "",
   "q": []
  },
  {
   "id": "P29-10",
   "phase": "P29",
   "title": "gbi sessions attach: watch and take over your agents' terminals from the CLI",
   "reqs": [
    "FR-227",
    "FR-66"
   ],
   "views": [],
   "size": "M",
   "deps": [
    "P29-09"
   ],
   "status": "todo",
   "done": "",
   "q": []
  },
  {
   "id": "P29-11",
   "phase": "P29",
   "title": "A shared-server install starts in multi-user mode; gbi serve on a workstation stays solo",
   "reqs": [
    "FR-163"
   ],
   "views": [],
   "size": "S",
   "deps": [
    "P29-08"
   ],
   "status": "todo",
   "done": "",
   "q": []
  },
  {
   "id": "P29-12",
   "phase": "P29",
   "title": "Server setup: one-time link printed by a shared-server install, the Admin's password and second step set there; every step also a gbi server setup command and MCP operation",
   "reqs": [
    "FR-229",
    "FR-230"
   ],
   "views": [
    "UM-V1"
   ],
   "size": "L",
   "deps": [
    "P29-11"
   ],
   "status": "todo",
   "done": "",
   "q": []
  },
  {
   "id": "P29-13",
   "phase": "P29",
   "title": "Required steps (the Admin account, explicit isolation level) block invites; defaults for the rest; Server setup incomplete in the admin console; doctor check server.setup",
   "reqs": [
    "FR-231",
    "FR-234"
   ],
   "views": [
    "UM-V1",
    "UM-V3"
   ],
   "size": "M",
   "deps": [
    "P29-12"
   ],
   "status": "todo",
   "done": "",
   "q": []
  },
  {
   "id": "P29-14",
   "phase": "P29",
   "title": "Switching solo to multi-user starts Server setup and creates the Admin; the solo person becomes the first User and keeps their setup as their User space; solo has no Server setup and no Admin",
   "reqs": [
    "FR-233",
    "FR-163"
   ],
   "views": [
    "UM-V1"
   ],
   "size": "M",
   "deps": [
    "P29-12"
   ],
   "status": "todo",
   "done": "",
   "q": []
  },
  {
   "id": "P29-15",
   "phase": "P29",
   "title": "Second step always required for the Admin, optional for Users; invite links for people without an account, expiring after 7 days",
   "reqs": [
    "FR-161",
    "FR-169"
   ],
   "views": [],
   "size": "M",
   "deps": [
    "P29-12"
   ],
   "status": "todo",
   "done": "",
   "q": []
  },
  {
   "id": "P29-17",
   "phase": "P29",
   "title": "The reserved Admin account: no Projects, Assistant or credentials; cannot be removed; each Admin sign-in recorded with where it came from",
   "reqs": [
    "FR-241",
    "FR-188",
    "FR-186"
   ],
   "views": [],
   "size": "M",
   "deps": [
    "P29-12"
   ],
   "status": "todo",
   "done": "",
   "q": []
  },
  {
   "id": "P29-08",
   "phase": "P29",
   "title": "Tests, docs, CHANGELOG, release",
   "reqs": [
    "FR-133",
    "FR-130"
   ],
   "views": [
    "UM-S1"
   ],
   "size": "M",
   "deps": [
    "P29-02",
    "P29-04",
    "P29-05",
    "P29-07",
    "P29-09",
    "P29-10",
    "P29-13",
    "P29-14",
    "P29-15",
    "P29-17"
   ],
   "status": "todo",
   "done": "",
   "q": []
  },
  {
   "id": "P30-01",
   "phase": "P30",
   "title": "Admin console → Users: statuses and filters, invitations by email, bulk actions; gbi users",
   "reqs": [
    "FR-169",
    "FR-170"
   ],
   "views": [
    "UM-1a"
   ],
   "size": "L",
   "deps": [
    "P29-08"
   ],
   "status": "todo",
   "done": "",
   "q": [
    "Q15"
   ]
  },
  {
   "id": "P30-02",
   "phase": "P30",
   "title": "A User's page: status, sign-in methods, setup and credential health (never keys), User space use and limits, sessions and tokens, history; View as opens the rest",
   "reqs": [
    "FR-170"
   ],
   "views": [
    "UM-1d"
   ],
   "size": "M",
   "deps": [
    "P30-01"
   ],
   "status": "todo",
   "done": "",
   "q": []
  },
  {
   "id": "P30-08",
   "phase": "P30",
   "title": "Private per User: every route checks the request is its own User's (or the Admin's, read-only); Projects, Conversations, queues, gates and history never shown to another User; no access roles, grants or groups",
   "reqs": [
    "FR-239",
    "FR-243",
    "FR-185",
    "FR-179",
    "FR-183"
   ],
   "views": [],
   "size": "L",
   "deps": [
    "P30-01"
   ],
   "status": "todo",
   "done": "",
   "q": []
  },
  {
   "id": "P30-09",
   "phase": "P30",
   "title": "Admin's yellow bar with View as: everything as the chosen User sees it, read-only; each use in that User's own history; shares its component with the dev bar",
   "reqs": [
    "FR-242",
    "FR-186"
   ],
   "views": [],
   "size": "M",
   "deps": [
    "P30-08",
    "P29-17"
   ],
   "status": "todo",
   "done": "",
   "q": []
  },
  {
   "id": "P30-10",
   "phase": "P30",
   "title": "Server settings (Admin) and My settings (each User): defaults a User may override, limits nobody exceeds, each screen says its level; shared Archetypes and standards edited only by the Admin; personal Archetypes",
   "reqs": [
    "FR-245",
    "FR-240"
   ],
   "views": [],
   "size": "M",
   "deps": [
    "P30-08"
   ],
   "status": "todo",
   "done": "",
   "q": []
  },
  {
   "id": "P31-01",
   "phase": "P31",
   "title": "Credentials always belong to one User (no Shared mode); My settings shows each harness's credential and tests it",
   "reqs": [
    "FR-200",
    "FR-202"
   ],
   "views": [
    "UM-D4"
   ],
   "size": "M",
   "deps": [
    "P28-08"
   ],
   "status": "todo",
   "done": "",
   "q": []
  },
  {
   "id": "P31-02",
   "phase": "P31",
   "title": "Harness signed in inside a user's own config folder, guided in a herdr pane",
   "reqs": [
    "FR-201"
   ],
   "views": [
    "UM-D3",
    "UM-D4"
   ],
   "size": "M",
   "deps": [
    "P31-01"
   ],
   "status": "todo",
   "done": "",
   "q": []
  },
  {
   "id": "P31-03",
   "phase": "P31",
   "title": "API keys per harness and model, encrypted, never shown again or logged",
   "reqs": [
    "FR-201",
    "NFR-22"
   ],
   "views": [
    "UM-D4"
   ],
   "size": "M",
   "deps": [
    "P31-01"
   ],
   "status": "todo",
   "done": "",
   "q": []
  },
  {
   "id": "P31-06",
   "phase": "P31",
   "title": "Tests (harness check in Per user mode), docs, CHANGELOG, release",
   "reqs": [
    "FR-133",
    "NFR-23"
   ],
   "views": [],
   "size": "M",
   "deps": [
    "P31-05"
   ],
   "status": "todo",
   "done": "",
   "q": []
  },
  {
   "id": "P31-05",
   "phase": "P31",
   "title": "Credential vault per User: API keys encrypted, never shown again; signed-in harnesses recorded; set once in Personal setup, managed in My settings, used by every Workspace; work runs on the Project's User's credentials",
   "reqs": [
    "FR-244",
    "FR-203",
    "FR-200",
    "FR-202"
   ],
   "views": [],
   "size": "M",
   "deps": [
    "P31-02"
   ],
   "status": "todo",
   "done": "",
   "q": []
  },
  {
   "id": "P32-02",
   "phase": "P32",
   "title": "Sign-offs tied to versions; changing what was signed withdraws the sign-off",
   "reqs": [
    "FR-183"
   ],
   "views": [
    "UM-3c"
   ],
   "size": "M",
   "deps": [],
   "status": "todo",
   "done": "",
   "q": []
  },
  {
   "id": "P32-06",
   "phase": "P32",
   "title": "Tests, docs, CHANGELOG, release",
   "reqs": [
    "FR-133",
    "FR-130"
   ],
   "views": [],
   "size": "M",
   "deps": [
    "P32-02"
   ],
   "status": "todo",
   "done": "",
   "q": []
  },
  {
   "id": "P33-01",
   "phase": "P33",
   "title": "OIDC settings: issuer, client, secret, connection test, redirect URL",
   "reqs": [
    "FR-162"
   ],
   "views": [
    "UM-S2"
   ],
   "size": "M",
   "deps": [
    "P29-08"
   ],
   "status": "todo",
   "done": "",
   "q": [
    "Q14"
   ]
  },
  {
   "id": "P33-02",
   "phase": "P33",
   "title": "Sign in with SSO; match by verified email; local accounts off with break-glass for the Admin",
   "reqs": [
    "FR-162"
   ],
   "views": [
    "UM-S1"
   ],
   "size": "L",
   "deps": [
    "P33-01"
   ],
   "status": "todo",
   "done": "",
   "q": [
    "Q14"
   ]
  },
  {
   "id": "P33-03",
   "phase": "P33",
   "title": "Tests, docs, CHANGELOG, release",
   "reqs": [
    "FR-133",
    "FR-130"
   ],
   "views": [],
   "size": "S",
   "deps": [
    "P33-02"
   ],
   "status": "todo",
   "done": "",
   "q": []
  },
  {
   "id": "P34-01",
   "phase": "P34",
   "title": "Spike on a plain cloud VM without KVM: gVisor runs a workspace image from go-containerregistry, rootless under the server account; herdr and harnesses inside; start time and a real task measured (KVM mode later, where a KVM machine is to hand)",
   "reqs": [
    "FR-208",
    "FR-209",
    "NFR-25"
   ],
   "views": [],
   "size": "M",
   "deps": [
    "P28-08"
   ],
   "status": "todo",
   "done": "",
   "q": [
    "Q18",
    "Q20"
   ]
  },
  {
   "id": "P34-02",
   "phase": "P34",
   "title": "Decide ADR-017 from the spike (accept, or fall back to Container as the recommended level, or containerd)",
   "reqs": [
    "FR-208"
   ],
   "views": [],
   "size": "S",
   "deps": [
    "P34-01"
   ],
   "status": "todo",
   "done": "",
   "q": [
    "Q18",
    "Q19",
    "Q20"
   ]
  },
  {
   "id": "P34-03",
   "phase": "P34",
   "title": "Runtime interface (create, start, run, attach, stop, remove, use) with None, runc and gVisor implementations",
   "reqs": [
    "FR-208"
   ],
   "views": [],
   "size": "L",
   "deps": [
    "P34-02"
   ],
   "status": "todo",
   "done": "",
   "q": []
  },
  {
   "id": "P34-04",
   "phase": "P34",
   "title": "Images: pull by digest with go-containerregistry, unpack per user, persistent home; default workspace image (git, toolchains, herdr, harnesses); project images from a registry",
   "reqs": [
    "FR-209"
   ],
   "views": [],
   "size": "L",
   "deps": [
    "P34-03"
   ],
   "status": "todo",
   "done": "",
   "q": [
    "Q19"
   ]
  },
  {
   "id": "P34-05",
   "phase": "P34",
   "title": "Limits (CPU, memory, disk, processes) as a server default with per-User overrides; use shown in Settings, profile and the dev bar",
   "reqs": [
    "FR-210"
   ],
   "views": [],
   "size": "M",
   "deps": [
    "P34-03"
   ],
   "status": "todo",
   "done": "",
   "q": []
  },
  {
   "id": "P34-06",
   "phase": "P34",
   "title": "Network allow-list per workspace; go-build-it's API reachable only through the user's token",
   "reqs": [
    "FR-211"
   ],
   "views": [],
   "size": "M",
   "deps": [
    "P34-03"
   ],
   "status": "todo",
   "done": "",
   "q": []
  },
  {
   "id": "P34-07",
   "phase": "P34",
   "title": "herdr inside each User space; terminal view, output and blocked detection across the boundary; people watch only their own agents, the Admin through View as",
   "reqs": [
    "FR-214",
    "FR-66",
    "FR-68"
   ],
   "views": [],
   "size": "L",
   "deps": [
    "P34-03"
   ],
   "status": "todo",
   "done": "",
   "q": []
  },
  {
   "id": "P34-08",
   "phase": "P34",
   "title": "Worktrees and clones inside workspaces; code leaves only as commits through Courier and review; agent work runs in its starter's workspace",
   "reqs": [
    "FR-207",
    "FR-212",
    "FR-213"
   ],
   "views": [],
   "size": "L",
   "deps": [
    "P34-07"
   ],
   "status": "todo",
   "done": "",
   "q": []
  },
  {
   "id": "P34-09",
   "phase": "P34",
   "title": "User space lifecycle: create, start, stop when nothing runs, keep, reset or remove by the Admin, all recorded where the User sees it; image updates staged",
   "reqs": [
    "FR-215",
    "FR-218"
   ],
   "views": [],
   "size": "M",
   "deps": [
    "P34-04",
    "P34-08"
   ],
   "status": "todo",
   "done": "",
   "q": []
  },
  {
   "id": "P34-10",
   "phase": "P34",
   "title": "Workspace shell from the UI (desktop and phone) and gbi workspace shell; image, limits, use and network on the profile",
   "reqs": [
    "FR-217"
   ],
   "views": [],
   "size": "M",
   "deps": [
    "P34-07"
   ],
   "status": "todo",
   "done": "",
   "q": []
  },
  {
   "id": "P34-11",
   "phase": "P34",
   "title": "Doctor: which levels the host supports (subordinate IDs for the server account, cgroups v2 delegation, runsc, KVM for gVisor's KVM mode), each gap explained",
   "reqs": [
    "FR-216",
    "NFR-20"
   ],
   "views": [],
   "size": "M",
   "deps": [
    "P34-03"
   ],
   "status": "todo",
   "done": "",
   "q": []
  },
  {
   "id": "P34-13",
   "phase": "P34",
   "title": "Isolation level setting (None, Container, Strong), per server only, with the None warning everywhere it applies; the None runtime behind the same interface",
   "reqs": [
    "FR-235",
    "FR-208",
    "FR-207"
   ],
   "views": [
    "UM-V2"
   ],
   "size": "M",
   "deps": [
    "P34-03"
   ],
   "status": "todo",
   "done": "",
   "q": []
  },
  {
   "id": "P34-14",
   "phase": "P34",
   "title": "Host preparation in Server setup: sudo commands shown and checked, never root; only levels whose checks pass are offered; rootless under the server account, one container per User space",
   "reqs": [
    "FR-232",
    "FR-238",
    "FR-216"
   ],
   "views": [
    "UM-V2"
   ],
   "size": "M",
   "deps": [
    "P34-13",
    "P29-13"
   ],
   "status": "todo",
   "done": "",
   "q": []
  },
  {
   "id": "P34-15",
   "phase": "P34",
   "title": "Change the level later: each User space moves at its next start, keeping files and sign-ins; restart to apply in the admin console; recorded",
   "reqs": [
    "FR-236"
   ],
   "views": [
    "UM-V3"
   ],
   "size": "M",
   "deps": [
    "P34-13",
    "P34-09"
   ],
   "status": "todo",
   "done": "",
   "q": []
  },
  {
   "id": "P34-16",
   "phase": "P34",
   "title": "Solo mode on Linux may opt in to Container or Strong; macOS and Windows stay None",
   "reqs": [
    "FR-237",
    "FR-216"
   ],
   "views": [],
   "size": "S",
   "deps": [
    "P34-13"
   ],
   "status": "todo",
   "done": "",
   "q": []
  },
  {
   "id": "P34-17",
   "phase": "P34",
   "title": "A User space holds a Workspace per Project (clone and herdr workspace); harness sign-ins once for all of them; members may read their User's other Projects and are told to change only their own",
   "reqs": [
    "FR-246",
    "FR-207",
    "FR-213",
    "FR-212"
   ],
   "views": [],
   "size": "M",
   "deps": [
    "P34-13"
   ],
   "status": "todo",
   "done": "",
   "q": []
  },
  {
   "id": "P34-12",
   "phase": "P34",
   "title": "Tests (isolation checks between two users, harness check inside a workspace), docs, CHANGELOG, release",
   "reqs": [
    "FR-133",
    "NFR-23",
    "NFR-25"
   ],
   "views": [],
   "size": "M",
   "deps": [
    "P34-09",
    "P34-10",
    "P34-11",
    "P34-14",
    "P34-15",
    "P34-16",
    "P34-17"
   ],
   "status": "todo",
   "done": "",
   "q": []
  }
 ],
 "requirements": {
  "FR-01": {
   "text": "The application SHALL be a single Go binary with the React frontend embedded.",
   "section": "3. Platform, installation and runtime"
  },
  "FR-07": {
   "text": "go-build-it SHALL require herdr and SHALL use it as its only agent backend:",
   "section": "3. Platform, installation and runtime"
  },
  "FR-07a": {
   "text": "go-build-it SHALL provide a doctor (gbi doctor, and Settings → herdr setup in the UI) that runs inside the gbi binary itself.",
   "section": "3. Platform, installation and runtime"
  },
  "FR-07b": {
   "text": "The doctor SHALL run its checks in tiers.",
   "section": "3. Platform, installation and runtime"
  },
  "FR-07c": {
   "text": "Every doctor result SHALL serve both a person and an AI agent.",
   "section": "3. Platform, installation and runtime"
  },
  "FR-07d": {
   "text": "gbi doctor --json SHALL print the results as JSON.",
   "section": "3. Platform, installation and runtime"
  },
  "FR-07e": {
   "text": "The user docs SHALL have a troubleshooting page with one section per doctor id:",
   "section": "3. Platform, installation and runtime"
  },
  "FR-07f": {
   "text": "When a harness stops at its folder trust prompt (\"Do you trust this folder?\") in a folder inside go-build-it's own directory (member worktrees, helpers, the practice project), go-b",
   "section": "3. Platform, installation and runtime"
  },
  "FR-08": {
   "text": "The background service (FR-02) SHALL ensure both go-build-it and its herdr session are running at login.",
   "section": "3. Platform, installation and runtime"
  },
  "FR-02": {
   "text": "The application SHALL be installable globally on a machine and SHOULD run as a background service (launchd on macOS, systemd on Linux, a Windows service on Windows).",
   "section": "3. Platform, installation and runtime"
  },
  "FR-02a": {
   "text": "An AI coding agent SHALL be able to install go-build-it given only the GitHub repository URL.",
   "section": "3. Platform, installation and runtime"
  },
  "FR-02b": {
   "text": "The repository SHALL include scripts/install.sh (macOS and Linux) and scripts/install.ps1 (Windows) that perform steps 3–4 of FR-02a in one command.",
   "section": "3. Platform, installation and runtime"
  },
  "NFR-01": {
   "text": "macOS SHALL be the initial target platform.",
   "section": "3. Platform, installation and runtime"
  },
  "FR-03": {
   "text": "All application state SHALL live under ~/.go-build-it/ (%USERPROFILE%\\.go-build-it\\ on Windows).",
   "section": "3. Platform, installation and runtime"
  },
  "FR-04": {
   "text": "Persistence SHALL use SQLite.",
   "section": "3. Platform, installation and runtime"
  },
  "FR-05": {
   "text": "The application SHALL use calendar versioning in the format YYYY.MM.DD.N, where N is the release number for that day, starting at 1.",
   "section": "3. Platform, installation and runtime"
  },
  "FR-06": {
   "text": "The application SHALL be able to install new releases automatically:",
   "section": "3. Platform, installation and runtime"
  },
  "FR-06a": {
   "text": "go-build-it SHALL keep a change log of its own releases in CHANGELOG.md at the root of its repository.",
   "section": "3. Platform, installation and runtime"
  },
  "FR-06b": {
   "text": "Clicking the version number SHALL open the change log, in the desktop sidebar and on the mobile More screen.",
   "section": "3. Platform, installation and runtime"
  },
  "FR-06c": {
   "text": "The change log SHALL offer Check for updates.",
   "section": "3. Platform, installation and runtime"
  },
  "FR-06d": {
   "text": "When a newer release is available, the change log SHALL offer Update now.",
   "section": "3. Platform, installation and runtime"
  },
  "FR-06e": {
   "text": "Updates installed by the automatic updater (FR-06) SHALL run the same steps and SHALL be visible in the change log in the same way.",
   "section": "3. Platform, installation and runtime"
  },
  "FR-10": {
   "text": "A team member SHALL be either an AI team member or a human user.",
   "section": "4.1 Team members"
  },
  "FR-11": {
   "text": "Each project SHALL have its own team.",
   "section": "4.1 Team members"
  },
  "FR-12": {
   "text": "The application SHALL maintain global persona archetypes.",
   "section": "4.1 Team members"
  },
  "FR-12a": {
   "text": "An AI team member SHALL be created in a project from an archetype.",
   "section": "4.1 Team members"
  },
  "FR-12b": {
   "text": "When an archetype changes, the application SHALL show which project members it affects and SHALL let the user apply the change to each of them, keeping their project tuning.",
   "section": "4.1 Team members"
  },
  "FR-12c": {
   "text": "Tuning made in a project MAY be promoted back to the archetype, through the artifact editor's normal accept or reject flow.",
   "section": "4.1 Team members"
  },
  "FR-12d": {
   "text": "Each AI team member SHALL be bound to exactly one harness and model, one current harness conversation, one long-lived git worktree, and one herdr pane in the gbi herdr session (§8.",
   "section": "4.1 Team members"
  },
  "FR-12e": {
   "text": "Human users SHALL remain global identities (§4.2).",
   "section": "4.1 Team members"
  },
  "FR-12f": {
   "text": "(rev 9) Each starter archetype SHALL carry complete role instructions:",
   "section": "4.1 Team members"
  },
  "FR-13": {
   "text": "Archetypes and project members' tuning SHALL be edited in the artifact editor (FR-45a).",
   "section": "4.1 Team members"
  },
  "FR-15": {
   "text": "The application SHALL detect how each request reaches it and classify it as one of:",
   "section": "4.2 Access and identity"
  },
  "FR-16": {
   "text": "Local requests SHALL NOT be challenged.",
   "section": "4.2 Access and identity"
  },
  "FR-17": {
   "text": "Tailscale Serve requests SHALL be treated as trusted, the same as local requests, because the user has already authenticated with Tailscale.",
   "section": "4.2 Access and identity"
  },
  "FR-18": {
   "text": "External interface requests SHALL be challenged before access is granted.",
   "section": "4.2 Access and identity"
  },
  "FR-19": {
   "text": "By default the application SHALL listen only on loopback.",
   "section": "4.2 Access and identity"
  },
  "FR-20": {
   "text": "The application SHALL help the user set up Tailscale Serve, for example by detecting whether Tailscale is installed and logged in and then offering to configure tailscale serve.",
   "section": "4.2 Access and identity"
  },
  "FR-20a": {
   "text": "(rev 9) Settings → Remote access and gbi tailscale status SHALL show a checklist, each line with its evidence and, when it fails, the fix:",
   "section": "4.2 Access and identity"
  },
  "FR-20b": {
   "text": "(rev 9) Setting up Serve SHALL NEVER replace another service's address.",
   "section": "4.2 Access and identity"
  },
  "FR-20c": {
   "text": "(rev 9; rev 11) When go-build-it is reachable and private, Remote access SHALL show its tailnet URL as a QR code that opens the mobile UI (<tailnet URL>/m/), with that address writ",
   "section": "4.2 Access and identity"
  },
  "FR-20d": {
   "text": "(rev 9) The doctor SHALL check remote access (tailscale.serve):",
   "section": "4.2 Access and identity"
  },
  "FR-25": {
   "text": "The application SHALL provide these built-in roles.",
   "section": "4.3 Roles"
  },
  "FR-26": {
   "text": "Users SHOULD be able to define additional custom roles.",
   "section": "4.3 Roles"
  },
  "FR-160": {
   "text": "Every person SHALL be a user:",
   "section": "4.4 Users, sign-in and access control (rev 12)"
  },
  "FR-161": {
   "text": "go-build-it SHALL support local accounts first:",
   "section": "4.4 Users, sign-in and access control (rev 12)"
  },
  "FR-162": {
   "text": "go-build-it SHALL support single sign-on with OIDC (for example Entra ID, Okta, Google Workspace or Keycloak) as the next sign-in method; it is required, though the provider is not",
   "section": "4.4 Users, sign-in and access control (rev 12)"
  },
  "FR-163": {
   "text": "An installation SHALL run in solo mode (one owner, today's behaviour, no sign-in from this machine) or multi-user mode.",
   "section": "4.4 Users, sign-in and access control (rev 12)"
  },
  "FR-164": {
   "text": "In multi-user mode, loopback requests SHALL NOT be trusted by default.",
   "section": "4.4 Users, sign-in and access control (rev 12)"
  },
  "FR-165": {
   "text": "In multi-user mode, a Tailscale identity SHALL only identify a user that is linked to it (by an admin, or by the user after signing in).",
   "section": "4.4 Users, sign-in and access control (rev 12)"
  },
  "FR-166": {
   "text": "The CLI SHALL sign in with gbi login (a device-code flow in the browser) and keep a token that expires (default 30 days) and can be revoked.",
   "section": "4.4 Users, sign-in and access control (rev 12)"
  },
  "FR-167": {
   "text": "Agent sessions SHALL get their own short-lived token, bound to the session and its task and ending with it, in place of the X-GBI-Persona header that any local process can send.",
   "section": "4.4 Users, sign-in and access control (rev 12)"
  },
  "FR-168": {
   "text": "Web sessions SHALL expire (default 12 hours, 30 minutes idle; both settings), use secure, HTTP-only, same-site cookies, and be protected against cross-site request forgery.",
   "section": "4.4 Users, sign-in and access control (rev 12)"
  },
  "FR-169": {
   "text": "A user SHALL have one status:",
   "section": "4.4 Users, sign-in and access control (rev 12)"
  },
  "FR-170": {
   "text": "The Admin SHALL invite Users by email.",
   "section": "4.4 Users, sign-in and access control (rev 12)"
  },
  "FR-171": {
   "text": "~~go-build-it SHALL support groups (for example the stakeholder kinds:",
   "section": "4.4 Users, sign-in and access control (rev 12)"
  },
  "FR-172": {
   "text": "~~Access SHALL be built from permissions.",
   "section": "4.4 Users, sign-in and access control (rev 12)"
  },
  "FR-173": {
   "text": "~~An access role SHALL be a named set of permissions with a scope (project or system).",
   "section": "4.4 Users, sign-in and access control (rev 12)"
  },
  "FR-174": {
   "text": "~~Admins SHALL be able to create custom access roles from the start, as flexible as custom artifact tabs (FR-151):",
   "section": "4.4 Users, sign-in and access control (rev 12)"
  },
  "FR-175": {
   "text": "~~Permissions that spend money (start agent work) or can't be undone (merge and release) SHALL be marked wherever roles are edited or granted.~~ Withdrawn in rev 16:",
   "section": "4.4 Users, sign-in and access control (rev 12)"
  },
  "FR-176": {
   "text": "~~Projects MAY define their own roles in the repository (for example [roles] in docs/gbi.toml), within a ceiling the server admin sets:",
   "section": "4.4 Users, sign-in and access control (rev 12)"
  },
  "FR-177": {
   "text": "~~A grant SHALL give a user, a group or an AI member an access role on one project, or on all projects.",
   "section": "4.4 Users, sign-in and access control (rev 12)"
  },
  "FR-178": {
   "text": "~~A project's access list SHALL show every grant with where it came from (direct, a group, the project default, an archetype) and SHALL answer \"can this person do this, and why?\" f",
   "section": "4.4 Users, sign-in and access control (rev 12)"
  },
  "FR-179": {
   "text": "AI members SHALL be able to do only what their User may do in that User's own Projects, and SHALL never approve a review gate or answer a question for a person; this is not a setti",
   "section": "4.4 Users, sign-in and access control (rev 12)"
  },
  "FR-180": {
   "text": "~~Nobody signs off their own work:",
   "section": "4.4 Users, sign-in and access control (rev 12)"
  },
  "FR-181": {
   "text": "~~Someone who opens a link to a project they can't see SHALL be offered Request access with a reason.",
   "section": "4.4 Users, sign-in and access control (rev 12)"
  },
  "FR-182": {
   "text": "~~A gate type MAY name the groups or roles that must sign it off, in order or side by side, with how many from each (a sign-off route).",
   "section": "4.4 Users, sign-in and access control (rev 12)"
  },
  "FR-183": {
   "text": "A sign-off SHALL record who, when, which version of the artifact or release, and the comment.",
   "section": "4.4 Users, sign-in and access control (rev 12)"
  },
  "FR-184": {
   "text": "~~A signer MAY delegate a step for a period (for example during leave); the delegation SHALL be recorded and shown on the route.~~ Withdrawn in rev 16:",
   "section": "4.4 Users, sign-in and access control (rev 12)"
  },
  "FR-185": {
   "text": "Every API route SHALL declare the permission it needs, in the route table (FR-31), so the web UIs, CLI and MCP server are all checked in the same place.",
   "section": "4.4 Users, sign-in and access control (rev 12)"
  },
  "FR-186": {
   "text": "The history SHALL record sign-ins, failed sign-ins and sign-outs; status changes; grants added, changed, expired and removed; role changes; token creation and revocation; loopback-",
   "section": "4.4 Users, sign-in and access control (rev 12)"
  },
  "FR-187": {
   "text": "~~An admin or auditor SHALL be able to run an access review:",
   "section": "4.4 Users, sign-in and access control (rev 12)"
  },
  "FR-188": {
   "text": "The reserved Admin account (FR-241) SHALL NOT be suspended, deactivated or removed.",
   "section": "4.4 Users, sign-in and access control (rev 12)"
  },
  "FR-189": {
   "text": "~~Temporary elevation MAY be requested (a role on a project for a set time, with a reason) and approved by someone who manages that project's access; it SHALL end by itself and be ",
   "section": "4.4 Users, sign-in and access control (rev 12)"
  },
  "FR-190": {
   "text": "go-build-it SHALL have a dev mode, turned on by starting the server with gbi serve --dev (or dev = true in config.toml).",
   "section": "4.5 Dev mode (rev 13)"
  },
  "FR-191": {
   "text": "In dev mode a dev bar SHALL be fixed at the top of every desktop and phone screen, in a warning colour that no other part of the UI uses.",
   "section": "4.5 Dev mode (rev 13)"
  },
  "FR-192": {
   "text": "On the first start in dev mode go-build-it SHALL offer to create two dev users (an owner and a second person, for example david and maria) with their Assistants (§4.6), so multi-us",
   "section": "4.5 Dev mode (rev 13)"
  },
  "FR-193": {
   "text": "Every action taken in dev mode SHALL be recorded as the user acted as, marked dev with the person who switched; and the dev bar SHALL show why the last request was allowed or denie",
   "section": "4.5 Dev mode (rev 13)"
  },
  "FR-194": {
   "text": "Every user SHALL have a personal Assistant:",
   "section": "4.6 The personal Assistant (rev 13)"
  },
  "FR-195": {
   "text": "An Assistant archetype SHALL be defined system-wide (instructions, harness, model), like the other archetypes (FR-12).",
   "section": "4.6 The personal Assistant (rev 13)"
  },
  "FR-196": {
   "text": "A user's Assistant SHALL be always running while the user is signed in:",
   "section": "4.6 The personal Assistant (rev 13)"
  },
  "FR-197": {
   "text": "The Assistant's status SHALL be shown on every screen (desktop top bar and phone header):",
   "section": "4.6 The personal Assistant (rev 13)"
  },
  "FR-198": {
   "text": "The Assistant SHALL act with its user's permissions and never more (FR-179).",
   "section": "4.6 The personal Assistant (rev 13)"
  },
  "FR-199": {
   "text": "The Assistant SHALL use go-build-it through the CLI and MCP server with a token bound to its user and to itself (FR-167), so its access can be checked and ended like any token.",
   "section": "4.6 The personal Assistant (rev 13)"
  },
  "FR-219": {
   "text": "On first sign-in (and on first start in solo mode), go-build-it SHALL offer a setup wizard, \"Set up your Assistant\":",
   "section": "4.7 Setting up in the browser (rev 15)"
  },
  "FR-220": {
   "text": "To sign a harness in, the server SHALL start it for that person (in their own harness configuration folder, in their User space, FR-246) in a herdr pane, and show its terminal in t",
   "section": "4.7 Setting up in the browser (rev 15)"
  },
  "FR-221": {
   "text": "Where a harness's sign-in can't complete through a web terminal (for example one that returns to a local address on the machine running it), the wizard SHALL say so and offer that ",
   "section": "4.7 Setting up in the browser (rev 15)"
  },
  "FR-222": {
   "text": "The wizard SHALL be skippable:",
   "section": "4.7 Setting up in the browser (rev 15)"
  },
  "FR-223": {
   "text": "When a harness's sign-in expires or stops working, the person SHALL see it on the Assistant chip and in their inbox, with Fix, which reopens the wizard at the sign-in step.",
   "section": "4.7 Setting up in the browser (rev 15)"
  },
  "FR-224": {
   "text": "Only the person themself SHALL be able to open the terminal of their own harness during setup.",
   "section": "4.7 Setting up in the browser (rev 15)"
  },
  "FR-225": {
   "text": "~~In Shared mode, an admin SHALL set up the server's harnesses through the same wizard in Settings → Harnesses, and users skip the harness steps.~~ Withdrawn in rev 16:",
   "section": "4.7 Setting up in the browser (rev 15)"
  },
  "FR-226": {
   "text": "The CLI MAY be pointed at a server:",
   "section": "4.7 Setting up in the browser (rev 15)"
  },
  "FR-227": {
   "text": "From the CLI, a person SHALL be able to watch and take over their agents' terminals on the server (gbi sessions attach), with the same rules as the web terminal (FR-66, FR-214).",
   "section": "4.7 Setting up in the browser (rev 15)"
  },
  "FR-228": {
   "text": "Setting up and fixing the Assistant SHALL be easy to find wherever someone looks:",
   "section": "4.7 Setting up in the browser (rev 15)"
  },
  "FR-229": {
   "text": "Server setup SHALL cover the server's mode (FR-163), the Admin account's password and second step (FR-241), the isolation level (FR-235), remote access (§4.2), the sign-in policy (",
   "section": "4.8 Server setup (rev 16)"
  },
  "FR-230": {
   "text": "Installing go-build-it as a shared server SHALL end by printing a one-time Server setup link (single use, expiring after 24 hours by default) that opens Server setup and sets the A",
   "section": "4.8 Server setup (rev 16)"
  },
  "FR-231": {
   "text": "Two steps SHALL be required before anyone else can be invited:",
   "section": "4.8 Server setup (rev 16)"
  },
  "FR-232": {
   "text": "go-build-it SHALL never run as root or ask for a root password.",
   "section": "4.8 Server setup (rev 16)"
  },
  "FR-233": {
   "text": "Solo mode has no Server setup:",
   "section": "4.8 Server setup (rev 16)"
  },
  "FR-234": {
   "text": "Server setup SHALL be easy to find:",
   "section": "4.8 Server setup (rev 16)"
  },
  "FR-239": {
   "text": "Everything in go-build-it SHALL be private to one User except what FR-240 shares:",
   "section": "4.9 Private per User, the Admin and settings (rev 16)"
  },
  "FR-240": {
   "text": "Only organisational things SHALL be shared:",
   "section": "4.9 Private per User, the Admin and settings (rev 16)"
  },
  "FR-241": {
   "text": "A multi-user server SHALL have exactly one reserved Admin account, created in Server setup (FR-229).",
   "section": "4.9 Private per User, the Admin and settings (rev 16)"
  },
  "FR-242": {
   "text": "While signed in as the Admin, a yellow bar SHALL be fixed at the top of every screen saying so, with a View as list of Users.",
   "section": "4.9 Private per User, the Admin and settings (rev 16)"
  },
  "FR-243": {
   "text": "There SHALL be two kinds of account:",
   "section": "4.9 Private per User, the Admin and settings (rev 16)"
  },
  "FR-244": {
   "text": "Each User SHALL have a Credential vault:",
   "section": "4.9 Private per User, the Admin and settings (rev 16)"
  },
  "FR-245": {
   "text": "Settings SHALL have two levels:",
   "section": "4.9 Private per User, the Admin and settings (rev 16)"
  },
  "FR-30": {
   "text": "Everything that can be done in the web UI SHALL also be possible through the CLI, so AI agents can operate the application.",
   "section": "5. User interfaces"
  },
  "FR-31": {
   "text": "The application SHALL be API-first.",
   "section": "5. User interfaces"
  },
  "FR-32": {
   "text": "CLI commands SHALL support machine-readable output (--json).",
   "section": "5. User interfaces"
  },
  "FR-33": {
   "text": "The application SHOULD expose an MCP server so external agents can drive it.",
   "section": "5. User interfaces"
  },
  "FR-34": {
   "text": "The application SHALL provide a desktop web UI designed for laptop and desktop screens.",
   "section": "5. User interfaces"
  },
  "FR-34a": {
   "text": "(rev 10) In the desktop UI, the logo and the application title SHALL link to the landing page (the project catalog), by mouse and by keyboard.",
   "section": "5. User interfaces"
  },
  "FR-35": {
   "text": "The application SHALL provide a separate mobile web UI designed for phones.",
   "section": "5. User interfaces"
  },
  "FR-35a": {
   "text": "(rev 11) A phone (a narrow touch screen) that opens a desktop address SHALL be taken to the matching mobile screen (for example /questions/Q-1 to /m/q/Q-1, a project to its mobile ",
   "section": "5. User interfaces"
  },
  "FR-36": {
   "text": "User interactions SHALL feel interactive and dynamic, like working with a team.",
   "section": "5. User interfaces"
  },
  "FR-40": {
   "text": "The landing view SHALL be the project catalog, showing all managed projects as quick-view cards.",
   "section": "6.1 Project catalog"
  },
  "FR-41": {
   "text": "At a glance, each card SHALL show:",
   "section": "6.1 Project catalog"
  },
  "FR-41a": {
   "text": "Clicking a card's release or website link SHALL open the target directly.",
   "section": "6.1 Project catalog"
  },
  "FR-42": {
   "text": "The catalog SHALL support search, filtering (by state, team, or needs-attention) and sorting, because many projects will be managed at once.",
   "section": "6.1 Project catalog"
  },
  "FR-43": {
   "text": "Projects SHALL have a defined lifecycle.",
   "section": "6.1 Project catalog"
  },
  "FR-44": {
   "text": "Each project SHALL have a website hosted on GitHub Pages.",
   "section": "6.1 Project catalog"
  },
  "FR-45": {
   "text": "The team SHALL be able to develop the following with the user for each project:",
   "section": "6.2 Project artifacts"
  },
  "FR-45a": {
   "text": "Each artifact SHALL have an Edit action that opens the artifact editor.",
   "section": "6.2 Project artifacts"
  },
  "FR-45b": {
   "text": "Roadmap items (milestones and review gates) SHALL open a detail page showing:",
   "section": "6.2 Project artifacts"
  },
  "FR-46": {
   "text": "Project artifacts SHOULD be stored in the project's git repository (e.g.",
   "section": "6.2 Project artifacts"
  },
  "FR-140": {
   "text": "A project's Artifacts tab SHALL have sub-tabs for its documents.",
   "section": "6.3 Project documents (rev 7)"
  },
  "FR-141": {
   "text": "Requirements, Mockups, Plan and Tracker SHALL each open one entry point:",
   "section": "6.3 Project documents (rev 7)"
  },
  "FR-142": {
   "text": "Every file under docs/ SHALL be reachable from Support files, with its labels.",
   "section": "6.3 Project documents (rev 7)"
  },
  "FR-143": {
   "text": "Entry points and labels SHALL be stored in the repository in docs/gbi.toml, and every change SHALL be committed by Courier and recorded in the history.",
   "section": "6.3 Project documents (rev 7)"
  },
  "FR-144": {
   "text": "HTML artifacts SHALL be shown inside go-build-it in a sandbox:",
   "section": "6.3 Project documents (rev 7)"
  },
  "FR-145": {
   "text": "go-build-it SHALL serve a helper that lets an HTML page include Markdown (<gbi-md src=\"requirements.md\">), so prose can be written in Markdown while the entry point stays HTML.",
   "section": "6.3 Project documents (rev 7)"
  },
  "FR-146": {
   "text": "Documents SHALL use stable IDs:",
   "section": "6.3 Project documents (rev 7)"
  },
  "FR-147": {
   "text": "Compare SHALL pair each mockup view with the screenshot labelled screenshot and named after the view (v03.png), side by side or as an overlay with a slider.",
   "section": "6.3 Project documents (rev 7)"
  },
  "FR-148": {
   "text": "The tracker entry point SHALL read a snapshot of the project's milestones and tasks (docs/tracker/tracker.json), which Courier writes from go-build-it's database on request (gbi ar",
   "section": "6.3 Project documents (rev 7)"
  },
  "FR-149": {
   "text": "gbi artifacts init <project> SHALL create the standard set from templates without overwriting existing files:",
   "section": "6.3 Project documents (rev 7)"
  },
  "FR-151": {
   "text": "(rev 8) docs/gbi.toml SHALL control the sub-tabs completely:",
   "section": "6.3 Project documents (rev 7)"
  },
  "FR-150": {
   "text": "gbi artifacts check SHALL report missing or invalid entry points, unlabelled files, labels on missing files, broken links in labelled HTML, and IDs that point to nothing.",
   "section": "6.3 Project documents (rev 7)"
  },
  "FR-50": {
   "text": "The application SHALL maintain a set of global standards that apply to every project.",
   "section": "7. Global standards"
  },
  "FR-50a": {
   "text": "(rev 9) A new installation SHALL start with go-build-it's starter standards, shipped in the binary from docs/standards/ (access control, AI layer security, code design, development",
   "section": "7. Global standards"
  },
  "FR-51": {
   "text": "Standards SHALL be authored as Markdown and managed in the UI and the CLI.",
   "section": "7. Global standards"
  },
  "FR-52": {
   "text": "A project MAY override or extend a global standard.",
   "section": "7. Global standards"
  },
  "FR-53": {
   "text": "Standards SHALL be supplied to every agent session automatically, for example by generating the harness's instruction file (CLAUDE.md, AGENTS.md or equivalent), or by injecting the",
   "section": "7. Global standards"
  },
  "FR-54": {
   "text": "The Reviewer role SHALL check completed work against the applicable standards.",
   "section": "7. Global standards"
  },
  "FR-60": {
   "text": "The application SHALL run every agent harness interactively in a herdr pane of the gbi herdr session (FR-07), at the direction of the development team.",
   "section": "8.1 Harness integration"
  },
  "FR-61": {
   "text": "Harness support SHALL be implemented through a harness profile that describes, for each harness:",
   "section": "8.1 Harness integration"
  },
  "FR-62": {
   "text": "Initial adapters:",
   "section": "8.1 Harness integration"
  },
  "FR-63": {
   "text": "Harnesses and their settings (binary path, model, flags, permission mode) SHALL be configurable in the UI and the CLI.",
   "section": "8.1 Harness integration"
  },
  "FR-63a": {
   "text": "(rev 10) go-build-it SHALL discover the models each harness offers and offer them wherever a model is chosen:",
   "section": "8.1 Harness integration"
  },
  "FR-66": {
   "text": "The live view of an AI team member SHALL offer two modes:",
   "section": "8.1 Harness integration"
  },
  "FR-67": {
   "text": "The gbi herdr session SHALL be organized so that opening it shows everything go-build-it is doing:",
   "section": "8.1 Harness integration"
  },
  "FR-64": {
   "text": "Each AI team member SHALL work in its own long-lived git worktree, so concurrent members don't interfere.",
   "section": "8.1 Harness integration"
  },
  "FR-68": {
   "text": "The application SHALL treat herdr's agent state as the source of truth for whether a member is working, blocked, done or idle.",
   "section": "8.1 Harness integration"
  },
  "FR-69": {
   "text": "Each AI team member's conversation SHALL continue across tasks until it is rotated (§8.2).",
   "section": "8.1 Harness integration"
  },
  "FR-65": {
   "text": "Cost is limited by the user's AI subscriptions, so no budget controls are needed.",
   "section": "8.1 Harness integration"
  },
  "FR-70": {
   "text": "The application SHALL prepare each session's starting context deliberately:",
   "section": "8.2 Context management and smart handoffs"
  },
  "FR-71": {
   "text": "The application SHALL monitor each AI team member's context-window usage, read from its harness transcript, and SHALL show whether the value is measured or estimated.",
   "section": "8.2 Context management and smart handoffs"
  },
  "FR-72": {
   "text": "(Experimental.) When smart handoffs are enabled and usage reaches a configurable threshold (e.g.",
   "section": "8.2 Context management and smart handoffs"
  },
  "FR-73": {
   "text": "A handoff SHALL be a curated briefing, written as if handing responsibility to another person.",
   "section": "8.2 Context management and smart handoffs"
  },
  "FR-74": {
   "text": "The next session SHALL start from the handoff and FR-70's prepared context.",
   "section": "8.2 Context management and smart handoffs"
  },
  "FR-76": {
   "text": "A member's lasting knowledge SHALL live in go-build-it (persona, project values, decisions, notes from finished tasks), not only in its conversation.",
   "section": "8.2 Context management and smart handoffs"
  },
  "FR-75": {
   "text": "Tasks SHOULD be sized so most of them fit in one session.",
   "section": "8.2 Context management and smart handoffs"
  },
  "FR-80": {
   "text": "Each project SHALL have a persistent task queue that can manage large numbers of tasks.",
   "section": "8.3 Task queues"
  },
  "FR-81": {
   "text": "Queues SHALL support:",
   "section": "8.3 Task queues"
  },
  "FR-82": {
   "text": "Queue state SHALL survive application and machine restarts.",
   "section": "8.3 Task queues"
  },
  "NFR-30": {
   "text": "Because go-build-it depends on herdr, it SHALL keep a record of the herdr and Ovis (a herdr web client) source revisions last reviewed, what changed, and what go-build-it did about",
   "section": "8.4 Upstream tracking"
  },
  "NFR-31": {
   "text": "A scheduled review SHOULD run at least weekly.",
   "section": "8.4 Upstream tracking"
  },
  "NFR-32": {
   "text": "go-build-it's herdr client types SHALL be generated from herdr's published API schema, so an incompatible change fails the build.",
   "section": "8.4 Upstream tracking"
  },
  "FR-200": {
   "text": "Every harness credential SHALL belong to exactly one User and SHALL never be shared:",
   "section": "8.5 Harness credentials and warm harnesses (rev 13)"
  },
  "FR-201": {
   "text": "A harness credential SHALL be one of:",
   "section": "8.5 Harness credentials and warm harnesses (rev 13)"
  },
  "FR-202": {
   "text": "My settings (FR-245) SHALL show which credential each harness and model uses, and SHALL test it with the doctor (FR-07b) without starting project work.",
   "section": "8.5 Harness credentials and warm harnesses (rev 13)"
  },
  "FR-203": {
   "text": "Agent work SHALL run on the credentials of the User whose Project it is, including work started by automatic dispatch, the review assessment and a resume after a question.",
   "section": "8.5 Harness credentials and warm harnesses (rev 13)"
  },
  "FR-204": {
   "text": "go-build-it SHALL keep warm harnesses started ahead of need:",
   "section": "8.5 Harness credentials and warm harnesses (rev 13)"
  },
  "FR-205": {
   "text": "When a harness stops at a screen go-build-it does not answer (a model or plan menu, a sign-in, a permission), the reason the person sees SHALL be that screen's text, and the doctor",
   "section": "8.5 Harness credentials and warm harnesses (rev 13)"
  },
  "FR-206": {
   "text": "A short-lived harness used for one question (a reviewer's assessment, release notes) SHALL get the same care as a member:",
   "section": "8.5 Harness credentials and warm harnesses (rev 13)"
  },
  "FR-207": {
   "text": "Each User SHALL have their own User space (FR-246):",
   "section": "8.6 Per-user workspaces on a Linux server (rev 14)"
  },
  "FR-208": {
   "text": "User spaces SHALL run behind one runtime interface in go-build-it (create, start, run a command, attach a terminal, stop, remove, report use), so the runtime can be chosen per inst",
   "section": "8.6 Per-user workspaces on a Linux server (rev 14)"
  },
  "FR-209": {
   "text": "go-build-it SHALL NOT require the Docker Engine.",
   "section": "8.6 Per-user workspaces on a Linux server (rev 14)"
  },
  "FR-210": {
   "text": "Each workspace SHALL have limits (CPU, memory, disk, processes) set by the Admin as a server default with per-User overrides, and its use SHALL be shown in Settings, on the user's ",
   "section": "8.6 Per-user workspaces on a Linux server (rev 14)"
  },
  "FR-211": {
   "text": "A workspace's network SHALL by default reach only what the admin allows (the git forges, package registries and the harness providers' APIs).",
   "section": "8.6 Per-user workspaces on a Linux server (rev 14)"
  },
  "FR-212": {
   "text": "Code leaves a User space only through the Forge.",
   "section": "8.6 Per-user workspaces on a Linux server (rev 14)"
  },
  "FR-213": {
   "text": "Agent work SHALL run in the Workspace of the Project it belongs to, inside that Project's User's User space, on that User's credentials (FR-203), at every isolation level.",
   "section": "8.6 Per-user workspaces on a Linux server (rev 14)"
  },
  "FR-214": {
   "text": "Watching and taking over SHALL work across the boundary:",
   "section": "8.6 Per-user workspaces on a Linux server (rev 14)"
  },
  "FR-215": {
   "text": "A User space SHALL be created when its User first signs in (or is switched to in dev mode), started when they sign in or a Team of theirs spins up (FR-247), stopped when nothing in",
   "section": "8.6 Per-user workspaces on a Linux server (rev 14)"
  },
  "FR-216": {
   "text": "(Rev 16:) On macOS and Windows the isolation level SHALL always be None, as today.",
   "section": "8.6 Per-user workspaces on a Linux server (rev 14)"
  },
  "FR-217": {
   "text": "A User space SHALL be inspectable by its User:",
   "section": "8.6 Per-user workspaces on a Linux server (rev 14)"
  },
  "FR-218": {
   "text": "Updating the workspace image SHALL be done like a go-build-it update (FR-06c):",
   "section": "8.6 Per-user workspaces on a Linux server (rev 14)"
  },
  "FR-235": {
   "text": "(Rev 16) The isolation level SHALL be a server setting chosen in Server setup (FR-231):",
   "section": "8.6 Per-user workspaces on a Linux server (rev 14)"
  },
  "FR-236": {
   "text": "An admin SHALL be able to change the isolation level at any time.",
   "section": "8.6 Per-user workspaces on a Linux server (rev 14)"
  },
  "FR-237": {
   "text": "In solo mode on Linux, the owner MAY choose Container or Strong in Settings, to protect their machine from code their agents build.",
   "section": "8.6 Per-user workspaces on a Linux server (rev 14)"
  },
  "FR-238": {
   "text": "Users are never operating-system accounts.",
   "section": "8.6 Per-user workspaces on a Linux server (rev 14)"
  },
  "FR-246": {
   "text": "A User's User space SHALL hold one Workspace per Project:",
   "section": "8.6 Per-user workspaces on a Linux server (rev 14)"
  },
  "FR-247": {
   "text": "A User SHALL be able to spin up a Project's Team from the project's first tab, the CLI (gbi team up PROJECT) and MCP:",
   "section": "8.6 Per-user workspaces on a Linux server (rev 14)"
  },
  "FR-248": {
   "text": "A User SHALL be able to spin down a Team.",
   "section": "8.6 Per-user workspaces on a Linux server (rev 14)"
  },
  "FR-249": {
   "text": "A Team SHALL spin down by itself when it has no running session and nobody has viewed it for a set time (My settings, default 30 minutes, capped by a Server settings maximum).",
   "section": "8.6 Per-user workspaces on a Linux server (rev 14)"
  },
  "FR-250": {
   "text": "Work queued while a Team is down (by the User, the Assistant or automatic dispatch) SHALL spin up the members it needs, under the same limits.",
   "section": "8.6 Per-user workspaces on a Linux server (rev 14)"
  },
  "FR-251": {
   "text": "A Project's first tab SHALL be a full chat with the Project Manager AI member:",
   "section": "8.6 Per-user workspaces on a Linux server (rev 14)"
  },
  "FR-90": {
   "text": "The application SHALL work with both GitHub (gh) and GitLab (glab), and SHALL detect which one each project uses and whether its CLI is authenticated.",
   "section": "9. Git, GitHub and GitLab workflow"
  },
  "FR-91": {
   "text": "The application SHALL enforce a defined development workflow.",
   "section": "9. Git, GitHub and GitLab workflow"
  },
  "FR-92": {
   "text": "All git and forge operations SHALL be carried out by the Git / Release Manager role, including:",
   "section": "9. Git, GitHub and GitLab workflow"
  },
  "FR-93": {
   "text": "Deterministic git operations (e.g.",
   "section": "9. Git, GitHub and GitLab workflow"
  },
  "FR-94": {
   "text": "The application SHALL make sure completed work is pushed to the remote.",
   "section": "9. Git, GitHub and GitLab workflow"
  },
  "FR-100": {
   "text": "Team members SHALL be able to send questions to human team members through a dedicated channel.",
   "section": "10.1 Questions"
  },
  "FR-101": {
   "text": "Each question SHALL be marked blocking (the asking work pauses until it is answered) or non-blocking (work continues on a stated assumption, which the human can later confirm or co",
   "section": "10.1 Questions"
  },
  "FR-102": {
   "text": "Each question SHALL carry everything needed to answer it without digging:",
   "section": "10.1 Questions"
  },
  "FR-102a": {
   "text": "Attachments SHALL open in an in-app viewer suited to their type:",
   "section": "10.1 Questions"
  },
  "FR-103": {
   "text": "Questions MAY offer structured answers (choices, yes/no, pick-an-option) as well as free text.",
   "section": "10.1 Questions"
  },
  "FR-104": {
   "text": "A Questions dashboard (on desktop and mobile) SHALL list open questions across all projects.",
   "section": "10.1 Questions"
  },
  "FR-105": {
   "text": "Answers SHALL be sent back to the asking session or task automatically.",
   "section": "10.1 Questions"
  },
  "FR-106": {
   "text": "Email and other out-of-app notifications are out of scope for now.",
   "section": "10.1 Questions"
  },
  "FR-107": {
   "text": "Wherever the user writes an answer, feedback or chat message, they SHALL be able to dictate it by voice (speech-to-text) as well as type it.",
   "section": "10.1 Questions"
  },
  "FR-110": {
   "text": "The application SHALL provide an easy way to give feedback on completed work.",
   "section": "10.2 Feedback on completed work"
  },
  "FR-111": {
   "text": "Feedback SHALL go into the context of the follow-up task automatically, and SHALL be recorded in the history.",
   "section": "10.2 Feedback on completed work"
  },
  "FR-112": {
   "text": "The review of completed work SHALL be an assessment, not primarily a code diff.",
   "section": "10.2 Feedback on completed work"
  },
  "FR-112a": {
   "text": "(rev 13) The reviewer SHALL be given the whole change (the task, the diff since the branch left the main line, the worktree to read) and the tests go-build-it ran.",
   "section": "10.2 Feedback on completed work"
  },
  "FR-115": {
   "text": "Roadmaps SHALL support review gates:",
   "section": "10.3 Review gates and dress rehearsals"
  },
  "FR-116": {
   "text": "A review gate MAY be a dress rehearsal.",
   "section": "10.3 Review gates and dress rehearsals"
  },
  "FR-116a": {
   "text": "Mockups and screens shown in option sets, rehearsals and reviews SHALL open in a large viewer (full screen, with desktop and mobile viewport sizes), because a desktop-sized mockup ",
   "section": "10.3 Review gates and dress rehearsals"
  },
  "FR-117": {
   "text": "During a dress rehearsal, the human SHALL be able to give feedback on each step, and SHALL be able to talk with the agents live to request changes or improvements as the rehearsal ",
   "section": "10.3 Review gates and dress rehearsals"
  },
  "FR-117a": {
   "text": "More than one reviewer, human or AI persona, SHALL be able to record findings on the same rehearsal.",
   "section": "10.3 Review gates and dress rehearsals"
  },
  "FR-118": {
   "text": "Rehearsal outcomes (feedback per step, changes requested, approval) SHALL be recorded.",
   "section": "10.3 Review gates and dress rehearsals"
  },
  "FR-120": {
   "text": "For significant design or implementation decisions, the team SHALL present an option set of 2–3 alternative approaches, not a single answer.",
   "section": "10.4 Exploratory design and values"
  },
  "FR-121": {
   "text": "Each option SHALL include a summary and tradeoffs, and SHALL include a visual artifact where relevant (an HTML mockup or an image).",
   "section": "10.4 Exploratory design and values"
  },
  "FR-122": {
   "text": "The human SHALL be able to choose one option, or combine parts of several options and explain why.",
   "section": "10.4 Exploratory design and values"
  },
  "FR-123": {
   "text": "The application SHALL keep a living problem definition and a set of values (guiding principles) for each project.",
   "section": "10.4 Exploratory design and values"
  },
  "FR-124": {
   "text": "Future option sets SHALL be generated with the recorded values in mind, so options get closer to what the human wants as understanding grows.",
   "section": "10.4 Exploratory design and values"
  },
  "NFR-10": {
   "text": "The application SHALL keep a complete, searchable history of what happened, when, why, and who or which persona did it.",
   "section": "11. Observability and self-improvement"
  },
  "NFR-11": {
   "text": "It SHALL always be possible to determine what the system is currently doing and why.",
   "section": "11. Observability and self-improvement"
  },
  "NFR-12": {
   "text": "Records SHALL be structured so AI agents can analyze the application's own performance.",
   "section": "11. Observability and self-improvement"
  },
  "NFR-14": {
   "text": "Every history event SHALL open a detail view suited to its type:",
   "section": "11. Observability and self-improvement"
  },
  "NFR-13": {
   "text": "Agents SHALL be able to use that analysis to propose and make improvements to go-build-it itself, such as prompts, persona definitions, handoff templates or code.",
   "section": "11. Observability and self-improvement"
  },
  "FR-130": {
   "text": "Documentation SHALL be embedded in the application, searchable, and linked from the relevant places in the UI.",
   "section": "12. Built-in documentation"
  },
  "FR-131": {
   "text": "Documentation SHALL be fully illustrated with screenshots.",
   "section": "12. Built-in documentation"
  },
  "FR-132": {
   "text": "Documentation SHALL include a dress-rehearsal / UAT walkthrough that covers every feature, step by step, for every role.",
   "section": "12. Built-in documentation"
  },
  "FR-133": {
   "text": "The UAT walkthrough SHOULD be written as automated end-to-end scripts (e.g.",
   "section": "12. Built-in documentation"
  },
  "FR-134": {
   "text": "go-build-it SHALL have a Learn area (desktop g l, and on the phone under More) with a series of short lessons that together cover every feature.",
   "section": "12.1 Learning go-build-it"
  },
  "FR-135": {
   "text": "Lessons SHALL know when a step is done.",
   "section": "12.1 Learning go-build-it"
  },
  "FR-136": {
   "text": "Lessons SHALL run in a practice project by default.",
   "section": "12.1 Learning go-build-it"
  },
  "FR-137": {
   "text": "A lesson and a cookbook page SHALL teach controlling go-build-it from the user's AI harness, with Claude Code as the main example and notes for Antigravity, Pi and OpenCode:",
   "section": "12.1 Learning go-build-it"
  },
  "FR-138": {
   "text": "The docs SHALL include How go-build-it thinks, short explanation pages on why it is designed the way it is:",
   "section": "12.1 Learning go-build-it"
  },
  "FR-139": {
   "text": "The lessons SHALL be tested so they stay current:",
   "section": "12.1 Learning go-build-it"
  },
  "NFR-20": {
   "text": "In solo mode, agents MAY run arbitrary code on the development machine, and container or VM sandboxing is not required.",
   "section": "13. Security posture"
  },
  "NFR-21": {
   "text": "Access control relies on network exposure and Tailscale (§4.2) in solo mode, and on sign-in and per-project permissions (§4.4) in multi-user mode.",
   "section": "13. Security posture"
  },
  "NFR-23": {
   "text": "(rev 13) Before every release, the harness check (scripts/harness_e2e.sh) SHALL pass for each harness marked verified.",
   "section": "13. Security posture"
  },
  "NFR-24": {
   "text": "(rev 13) With warm harnesses (FR-204), a user's Assistant SHALL begin replying within 5 seconds, and a member SHALL begin a task within 10 seconds of it being started.",
   "section": "13. Security posture"
  },
  "NFR-25": {
   "text": "(rev 14) A stopped workspace SHOULD start in under 3 seconds as a container and under 5 seconds as a microVM, and a running workspace SHOULD add no more than 10% to a task's time c",
   "section": "13. Security posture"
  },
  "NFR-22": {
   "text": "(rev 12) Passwords, tokens and OIDC secrets SHALL never be written to logs, the history or the repository.",
   "section": "13. Security posture"
  }
 },
 "questions": {
  "Q1": "For access through an external network interface (FR-18), what should the challenge be? Answered 2026-11-12: sign-in (§4.4): local accounts with a second step first, OIDC required next (provider not chosen yet).",
  "Q2": "Check that each target harness supports headless operation and reports context-window usage. Claude Code reports usage in its streaming JSON output. OpenCode offers a non-interactive mode (opencode run) and a server mode; how it reports context usage needs to be confirmed. Antigravity's headless and CLI support needs to be confirmed.",
  "Q3": "When smart handoffs graduate from experimental, what is the default context threshold, and should it be configurable per harness or model? What evidence (rework rate, handoff quality vs. compaction) decides that they are ready?",
  "Q4": "Can multiple humans collaborate on the same projects? Answered 2026-11-11/12: yes, on one shared server, with their own accounts, statuses and per-project access roles (§4.4).",
  "Q5": "What is the exact default git workflow (branch naming, PR/MR requirements, merge strategy)?",
  "Q6": "What is the mechanism and channel for auto-updates? Answered: GitHub Releases with signed checksums (ADR-004). Rev 4 adds the in-app change log and guided updates with step progress (ADR-011).",
  "Q7": "How should attachable (headed) sessions work? Answered (rev 3): every session runs in herdr; see ADR-009.",
  "Q8": "Conversation rotation policy (FR-76)? Answered 2026-11-08: keep one conversation per member across tasks until context reaches the handoff threshold (75%), then rotate, starting from a handoff plus the member's notes. Lens starts a fresh conversation for every review. See ADR-010.",
  "Q9": "Windows support level? Answered 2026-11-08: ship Windows at herdr's beta level, with herdr in the Windows CI job. A herdr capability missing on Windows is shown as unavailable there. See ADR-009.",
  "Q10": "Archetype change propagation (FR-12b)? Answered 2026-11-08: a proposal per affected member, plus one action to apply the change to every member that has not overridden the changed fields. See ADR-010.",
  "Q11": "Should the doctor's prompt tier (FR-07b) ever run on its own? Answered 2026-11-09: no. It runs only when asked for, because it uses tokens. See ADR-012.",
  "Q12": "Should lessons use a sandbox or a real project? Answered 2026-11-09: a practice project with the scripted fake harness by default (FR-136); the last lesson moves to a real project. Claude Code is the main harness example (FR-137). See ADR-012.",
  "Q13": "Which user management take? Answered 2026-11-20: Take 1, the admin console. Dev mode first (§4.5), then the personal Assistant (§4.6). Project-defined roles (FR-176) are not planned.",
  "Q14": "Which OIDC provider will be used first (FR-162)? Answered 2026-11-30: chosen when P33 starts; built to standard OIDC discovery, with no provider-specific code.",
  "Q15": "Is the second sign-in step required for everyone? Answered 2026-11-30: required for the Admin, optional for Users; the Admin invites people by a link that expires after 7 days (FR-161, FR-241).",
  "Q16": "May an AI member ever approve a gate? Answered 2026-11-30: never. AI members and Assistants may recommend; only a person approves (FR-179, FR-198).",
  "Q17": "How much memory may warm harnesses use by default (FR-204)? To be set from measurements in dev mode.",
  "Q18": "Will agents build untrusted code? Answered 2026-11-30: assume so. Strong (gVisor) is recommended, chosen for the whole server; there is no per-project level (FR-208, FR-235).",
  "Q19": "Dockerfiles or registry images? Answered 2026-11-30: registry images pinned by digest, plus a per-project setup script; Dockerfile builds later (FR-209).",
  "Q20": "Bare metal or cloud VM? Answered 2026-11-30: plan for an ordinary cloud VM without KVM; gVisor works there, and its KVM mode is used where the host offers KVM. Firecracker is dropped (§15). The spike runs on a plain cloud VM; the KVM half waits for a KVM machine."
 }
};
