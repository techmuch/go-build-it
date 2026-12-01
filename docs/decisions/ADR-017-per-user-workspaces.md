# ADR-017: Per-user workspaces with an isolation level (None, Container, Strong): OCI images with go-containerregistry, run by gVisor or runc, no daemon

Status: **Proposed** · 2026-11-20, amended 2026-11-30 (rev 16) · owner's direction: gVisor + go-containerregistry, and running without containers must stay an option · Tracker: P29 (Server setup), P34 · Requirements: FR-207–FR-218, FR-229–FR-238, FR-246–FR-251, NFR-20, NFR-25 · Q18–Q20 answered · Builds on [ADR-016](ADR-016-users-dev-mode-assistant.md) · Amended by [ADR-018](ADR-018-private-per-user.md)

## Context

go-build-it is becoming one shared server for a team (ADR-016). On that server, each person's Assistant and the AI members they direct run whatever a project brings: dependency installs, build scripts, test suites, code from external repositories. Today every agent runs on the host as the server's user (NFR-20 allowed this for one person on their own machine). On a shared server that means one person's agent can read another person's worktrees, harness credentials and tokens, and the server's own data.

The owner asked for each user to have their own container workspace on Linux, and does not want to depend on the Docker Engine.

The options looked at:

| Option | Daemon | Isolation | How go-build-it uses it | Cost |
|---|---|---|---|---|
| **containerd** Go client | containerd (lighter than Docker, still a system service) | container (shared kernel) | official Go client over gRPC; pulls images, snapshots, runs tasks | another service to install and keep running; rootless containerd is extra setup |
| **runc / libcontainer** embedded | none: go-build-it is the supervisor | container (shared kernel) | build an OCI bundle, start it with runc or libcontainer | go-build-it must unpack images and prepare root filesystems; needs root or rootless user namespaces |
| **gVisor** (`runsc`) | none | strong: a user-space kernel written in Go sits between the workload and the host kernel | an OCI runtime: given a bundle, `runsc run` starts it | slower on system-call-heavy work (builds, git, package installs), to be measured; some system calls unsupported |
| **Firecracker** microVM (Go SDK) | none (one VMM process per VM) | strongest: hardware virtualisation | the Go SDK drives the Firecracker process (Firecracker itself is written in Rust) | needs KVM (bare metal, or cloud VMs with nested virtualisation); needs a kernel and root-filesystem images, and tap networking |
| Rootless Podman | none | container | shell out to the `podman` CLI | an external tool and its versions to track |

For images, **go-containerregistry** (a pure-Go library) pulls standard OCI and Docker images from any registry and flattens their layers into a root filesystem, with no daemon. It works with any of the runtimes above.

## Amendment, 2026-11-30 (rev 16)

The owner answered Q18–Q20 and added that go-build-it must be able to run **without containers** as an option. This changes the decision below in these ways (the words are in [GLOSSARY.md](../../GLOSSARY.md)):

- **An isolation level, chosen per server: None, Container or Strong.** None runs agents on the host, as before rev 14. It is allowed even in multi-user mode, as an explicit choice for a small team that trusts itself and its code, with a warning that stays in Settings, the admin console and the doctor for as long as it is set (FR-235). Strong (gVisor) is recommended because agents build code nobody on the team has read (Q18).
- **The wall goes around each User, not each project: a User space per User, a Workspace per Project inside it.** Every User has one **User space** at every level: their harness sign-ins (kept once and used by every project), their Assistant, and a **Workspace** for each of their Projects (the clone and a herdr workspace with a pane per AI member). The level decides how strongly User spaces are walled off from each other; nothing inside one User space is walled off, so an AI member may read its User's other Projects, for example to check compatibility, but by convention writes only to its own (FR-246). At Container and Strong there is one container per User space, not per project. Projects belong to one User (ADR-018), so there is no shared Conversation or cross-person work to carry across a wall. Changing the level moves each User space at its next start (FR-236).
- **Users are never operating-system accounts.** go-build-it runs as one *server account*; at Container and Strong the User spaces are rootless containers started by that account with the subordinate IDs given to it once (FR-238). Per-person Linux accounts were rejected: go-build-it manages its users itself, and mapping them onto the OS would need root and account management for a level that Container already covers better.
- **Firecracker is dropped** (item 5 below no longer applies). gVisor runs without KVM, on an ordinary cloud VM; where the host has KVM, gVisor's KVM mode may be used. Firecracker would have been a second runtime with its own kernels, disk images and networking, for hardware isolation nobody has asked for yet (§15).
- **Server setup** (FR-229–FR-234), done once by an admin in the browser, chooses the level. go-build-it never runs as root: Server setup shows the sudo commands to prepare the host, checks them, and offers only the levels whose checks pass; None is always available.

Images are pinned by digest, with an optional per-project setup script that runs in the project's Workspace; Dockerfile builds are later (Q19).

## Decision (proposed)

1. **One runtime interface** in go-build-it: create, start, run, attach a terminal, stop, remove, report use (FR-208). Everything else in go-build-it (herdr, sessions, Courier) talks to workspaces through it.
2. **Images with go-containerregistry.** go-build-it pulls OCI images itself, verifies them by digest, and unpacks them into a per-user root filesystem with the user's persistent home folder mounted in. No Docker Engine and no containerd (FR-209).
3. **gVisor (`runsc`) is the default runtime.** go-build-it writes the OCI bundle and runs `runsc` directly, so there is no daemon. It gives strong isolation without KVM, which matters because agents run code nobody has read. gVisor is written in Go, like go-build-it.
4. **runc as the faster level** (Container), chosen for the whole server, through the same interface and the same bundle. *(Amended 2026-11-30: no per-project level.)*
5. ~~**Firecracker later**, as a third level where KVM is available.~~ *Dropped 2026-11-30; see the amendment.* A third implementation of the interface, **None**, runs workspaces as host processes.
6. **herdr runs inside each workspace.** Each user's herdr session lives in their workspace; its socket is exposed only to go-build-it on the host, so watching, taking control and blocked detection keep working (FR-214).
7. **Network allow-list per workspace**: the forges, registries and harness providers the admin allows; nothing else on the host except go-build-it's API through the user's token (FR-211).
8. **macOS and Windows are always None; solo mode on Linux defaults to None** and may opt in to Container or Strong (FR-216, FR-237).

## To prove before accepting (spike, P34-01)

- `runsc` runs a go-build-it workspace image rootless (or with the least privilege the host allows) on a stock Ubuntu and Debian **cloud VM without KVM**; what needs root, subordinate IDs or cgroup delegation, written as the commands Server setup will show.
- Where a KVM machine is to hand (this half may wait): whether gVisor's KVM mode is fast enough to recommend.
- herdr, Claude Code and the other harnesses start and work inside gVisor; their terminals and transcripts are readable from the host.
- The cost of gVisor on a real task: `npm ci`, a test suite, `git` operations, compared with runc and with the host (NFR-25: within 10%, or a reasoned exception).
- Networking: the allow-list, DNS, and reaching go-build-it's API from inside.
- Start time of a stopped workspace (NFR-25: under 3 seconds).

If gVisor fails a check that matters, the fallback is runc as the default with gVisor per project, then containerd if go-build-it can't manage images and root filesystems reliably on its own.

## Consequences

- One person's agents can't read another person's code, credentials or tokens, or the server's data. Agents can run untrusted code with less risk to the server.
- No Docker Engine or containerd to install; the doctor checks what the host needs (FR-216).
- go-build-it takes on image handling and root-filesystem preparation, which is security-sensitive code: it uses the maintained libraries (go-containerregistry, runsc) rather than writing its own, and gets its own tests and review.
- At None, one person's agents can read another's work and credentials; this is the admin's explicit choice and is shown for as long as it lasts.
- Each workspace uses memory and disk even when idle; limits (FR-210) and stopping idle workspaces (FR-215) keep this bounded.
- A user's harness credentials live in their workspace's home folder, which fits Per user credentials (FR-200); in Shared mode the server's credentials must be made available to each workspace, read-only.
