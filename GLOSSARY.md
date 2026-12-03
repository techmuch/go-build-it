# go-build-it

go-build-it is a software factory: people direct teams of AI members that build, review and release software projects, and people make every decision that ships.

## Projects and work

**Project**:
A software product one **User** builds with go-build-it, backed by their own clone of a git repository, with its own requirements, values, roadmap, task queue and history. A Project belongs to that **User** alone; two people working on the same repository have two Projects, which meet only on the **Forge**.
_Avoid_: repo (for the product), app

**Forge**:
The git host a **Project**'s repository is pushed to, such as GitHub or GitLab. Collaboration between people happens there, never inside go-build-it.
_Avoid_: remote (for the host), origin

**Task**:
One piece of work in a **Project**'s queue, done by one **Team member**.
_Avoid_: ticket, job

**Session**:
The span of one **AI member** working on one **Task**, from the prompt that starts it to its completion.
_Avoid_: run, login session (see **Sign-in**)

**Conversation**:
A **Harness**'s own resumable conversation; an **AI member** keeps one across **Sessions** until it is rotated.

**Handoff**:
A curated briefing written when a **Conversation** is rotated, so the next one starts from it instead of a raw memory dump.

**Values**:
A **Project**'s guiding principles, discovered as work proceeds and used to judge and generate solutions.

**Global standards**:
Rules and conventions that apply to every **Project**, such as the standard stacks and test requirements.

## Teams and people

**Admin**:
The one reserved account that runs a **Multi-user mode** server. It has no **Projects**, **Assistant** or **Credentials** and does no project work; a person who administers also has their own **User**. **Solo mode** has no Admin.
_Avoid_: administrator role, superuser, root

**View as**:
The **Admin** seeing exactly what one **User** sees, without being able to act for them. Each use is recorded where that **User** can see it.
_Avoid_: impersonate, switch user (see **Dev mode**)

**User**:
A person with an account on a go-build-it server, managed by go-build-it itself. A User is never an operating-system account.
_Avoid_: account (for the person), human user

**Team**:
The **Team members** working on one **Project**: its **User** and their **AI members**.

**Team member**:
A **User** or an **AI member** holding one **Team role** in a **Project**.

**Team role**:
The job a **Team member** does on a **Team**, such as developer, reviewer or architect.
_Avoid_: role (bare), persona, access role

**Archetype**:
A global, reusable template for an **AI member** or an **Assistant**: instructions, default **Harness** and model, and standards. An Archetype does no work itself.
_Avoid_: persona archetype, persona, template

**AI member**:
An **Archetype** made concrete in one **Project**, with optional tuning, holding one **Team role** and keeping one **Conversation**.
_Avoid_: persona, AI persona, agent, bot

**Assistant**:
A **User**'s own AI, made from the system-wide Assistant **Archetype** and tuned by that user. It works only with its user, may do only what its user may do, drafts but never decides, and is never a **Team member**.
_Avoid_: aide, partner, deputy, counterpart, copilot

**Lens**:
Only the default name of the starter reviewer **AI member**; not a function. See **Review assessment**.

## Reviewing and deciding

**Question**:
A request for input from a **Team member** to a **User**, carrying the context needed to answer it.

**Review**:
A request, from the **AI member** holding the Project Manager **Team role**, for a **User**'s attention on one thing they can open: an artifact, a **Build** or **Candidate** (opened as a **Preview**), or a **Task**'s change. It closes as approved, changes requested or dismissed; feedback with changes requested becomes **Tasks**.
_Avoid_: rehearsal, sign-off request

**Review gate**:
A planned point in a **Project**'s roadmap where work pauses until the Project's **User** approves its one **Review**. Review between people happens on the **Forge**, not at a Review gate. Only a person approves a gate; **AI members** and **Assistants** may only recommend.
_Avoid_: checkpoint, milestone (for the gate itself)

**Review assessment**:
The project reviewer's written judgement of a **Task**'s change, with its evidence, prepared for the **User** who gives the verdict.
_Avoid_: Lens review, AI review

## Builds and releases

**Build**:
A runnable binary of a **Project**'s application, made from one commit and kept on the server beside the Project's clone. Builds never go to the **Forge**.
_Avoid_: artifact (for the binary), package

**Candidate**:
A **Build** the **Team** proposes as the Project's next release.
_Avoid_: release candidate (for anything not yet a Build), RC

**Preview**:
A **Build** running in the **Project**'s **Workspace**, at an address only its **User** can reach, for clicking through the application as it stands.
_Avoid_: dev server, staging, demo

## Harnesses, credentials and setup

**Harness**:
An external agent CLI, such as Claude Code, Antigravity, OpenCode or Pi, that go-build-it runs to do the work of an **AI member** or **Assistant**.
_Avoid_: agent, model, CLI

**Credential**:
What lets a **Harness** spend on a provider: a harness already signed in, or an API key. Every Credential belongs to exactly one **User** and is never shared; work always runs on the Credentials of the **User** whose **Workspace** it runs in.
_Avoid_: login, token, subscription (for the thing itself)

**Working credential**:
A **Credential** whose **Harness** has passed its check.

**Personal setup**:
The steps that give a **User** a **Working credential**. It is complete when they have one; their **Assistant** then starts.
_Avoid_: setup (bare), onboarding

**Server setup**:
The steps an admin takes once to get a server running for a team: its mode, **Isolation level**, remote access and the first admin.
_Avoid_: setup (bare), install, provisioning

**Credential vault**:
Where a **User** keeps their **Credentials**, set once and used by every **Workspace** in their **User space**: harness sign-ins, API keys, and the config files of harnesses set up by files (Pi, OpenCode), whose keys stay in the vault and are named from the files.
_Avoid_: keychain, secrets store

**Sign-in**:
A **User** proving who they are to the server, by password, a second step, or the organisation's identity provider.
_Avoid_: login session, session (see **Session**)

## Where work runs

**User space**:
Each **User**'s one walled-off area on a server: their harness sign-ins, their **Assistant** and all their **Workspaces**. The **Isolation level** sets how strongly User spaces are walled off from each other; nothing inside one is walled off from the rest of it.
_Avoid_: home, container, sandbox, herdr session (see **Session**)

**Workspace**:
Where one **Project** runs, inside its **User**'s **User space**: the clone and the running **Harnesses** of the Project's **AI members**. Named after the matching level in herdr.
_Avoid_: project space, sandbox, container

**Isolation level**:
The server-wide choice of how **User spaces** are walled off: **None** (no walls; everyone's agents can read each other's work), **Container**, or **Strong**.
_Avoid_: sandbox mode, security level

**Server account**:
The one operating-system account a go-build-it server runs as, whatever the number of **Users**.
_Avoid_: service account, OS user

**herdr**:
The terminal manager that owns every **Harness** process and reports whether each is working, blocked, done or idle.

**herdr session**:
A named group of herdr terminals that go-build-it supervises. Always written in full, never "session".

**herdr workspace**:
herdr's own grouping of terminals inside a **herdr session**. Always written in full, never "workspace" (see **Workspace**).

**Spin up**:
Starting a **Project**'s **Team** in its **Workspace**, so every **AI member** is running and ready. **Spin down** stops them and keeps their **Conversations**.
_Avoid_: launch, boot, wake

**Server settings**:
Settings an admin makes for the whole server; they hold defaults a **User** may override and limits no one may exceed.

**My settings**:
Settings each **User** makes for themselves, within the **Server settings**.

**Solo mode**:
A server with exactly one **User**, with no **Sign-in**. A machine several people use, even a laptop, is in **Multi-user mode**.

**Multi-user mode**:
A server with more than one **User**, where every **User** signs in and has their own **Credentials**.

**Dev mode**:
A way of running a server for trying multi-user workflows, with a bar that switches the acting **User** in one click. Never reachable from other machines.
