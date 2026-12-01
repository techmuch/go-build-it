# ADR-018: Everything is private to one User; people collaborate on the Forge

Status: **Accepted** · owner's decision 2026-11-30 (rev 16, from a design review) · Requirements: FR-239–FR-251, amends §4.4, §4.7, §4.8, §8.5, §8.6 · Supersedes parts of [ADR-006](ADR-006-multi-user.md) and [ADR-016](ADR-016-users-dev-mode-assistant.md) · Amends [ADR-017](ADR-017-per-user-workspaces.md) · Words: [GLOSSARY.md](../../GLOSSARY.md)

## Context

Revs 12 to 15 designed go-build-it as a team server where people share Projects: a project had an access list, Approvers signed off work that others' AI members made, groups and custom access roles decided who could do what, an AI member kept one Conversation for the whole team, and a server could run every User's work on one shared subscription. Working through how isolation and Workspaces should be laid out showed that this sharing was the source of most of the complexity: whose Workspace holds a shared AI member's Conversation, who pays when one person's task triggers another's review, how one person can watch another's agents across a wall, and what a "Default payer" or a Service account is.

## Decision

**Everything in go-build-it belongs to one User, and people collaborate only on the Forge (GitHub or GitLab).**

- A **Project** belongs to one User: their own clone, their own AI team, Conversations, queue, Questions, Review gates and history. Alice and Bob working on `acme/shop` have two Projects; Alice pushes, Bob pulls and integrates. Review between people is the Forge's merge or pull request review.
- Each person is the **Review gate** for their own AI team. "Nobody signs off their own work" now means only that no AI decides for a person.
- **Credentials always belong to one User** (a **Credential vault** per User). There is no Shared credentials mode, no Payer and no Default payer: work runs on the Credentials of the User whose Project it is.
- Only **organisational** things are shared, and only the **Admin** edits them: Archetypes, Global standards and **Server settings** (defaults and limits). Each User has **My settings** and may keep personal Archetypes.
- **Admin** is one reserved account with no Projects, Assistant or Credentials. It may **View as** any User, read-only, and each use is recorded where that User can see it. Solo mode has no Admin.
- Access roles, project grants, groups, sign-off routes, access reviews and Service accounts are dropped. There are two kinds of account: the Admin and Users.
- Isolation walls off each **User space** (ADR-017, amended): one wall per User, holding their sign-ins once, their Assistant and a **Workspace** per Project, with no walls inside it.

## Considered options

- **Shared Projects with per-User Workspaces** (the rev 14–15 direction). Rejected: an AI member shared by several people needs either a shared Conversation, which leaks one person's context to another, or a per-person Conversation, which makes the "shared" member a fiction; and every cross-person action needs a payer, a permission check and a way across the isolation wall.
- **Shared Projects with collaboration inside go-build-it** (comments, sign-off routes, delegation). Rejected: the Forge already does review, branch protection and merge well, and teams already use it.

## Consequences

- Much of §4.4 (rev 12) is withdrawn: FR-171–FR-178, FR-180–FR-182, FR-184, FR-187 and FR-189. FR-164, FR-170, FR-179, FR-183, FR-186 and FR-188 are amended.
- Two people on one repository can make conflicting changes that only meet at merge time on the Forge. That is the Forge's job, as it is for any two developers.
- Admin transparency is complete but visible: a User can always see when the Admin viewed their work.
- If go-build-it later needs shared Projects, it would be a new decision, not a setting.
