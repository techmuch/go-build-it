"""Add rev 16 (Server setup, isolation levels None/Container/Strong, the glossary's words in the
code, and ADR-018: everything private to one User, the Admin and View as, the Credential vault,
Server settings and My settings, User spaces with a Workspace per Project, Teams that spin up and
down, the Project Manager chat tab) to the tracker. Tasks for withdrawn requirements are removed.

Idempotent: re-running replaces these tasks but keeps any status already set on them. Re-parses
docs/requirements.md and fails if a requirement is uncovered or a dependency is unknown.
Run after add_rev16_phases.py.

Usage: python3 scripts/docs/add_rev16_phases.py
"""
import datetime, json, os, re, sys

ROOT = os.path.join(os.path.dirname(__file__), "..", "..")
REQ_MD = os.path.join(ROOT, "docs", "requirements.md")
DATA = os.path.join(ROOT, "docs", "tracker", "tracker-data.js")

src = open(DATA).read()
head = src[: src.index("window.TRACKER")]
D = json.loads(src[src.index("{"): src.rindex("}") + 1])

md = open(REQ_MD).read()
reqs, questions, section = {}, {}, ""
withdrawn = set()
for line in md.splitlines():
    h = re.match(r"^#{2,3} (.+)", line)
    if h:
        section = h.group(1)
    m = re.match(r"^- \*\*((?:FR|NFR)-\d+[a-z]?)\*\*: (.*)", line)
    if m:
        text = re.sub(r"\*\*|\*|`", "", m.group(2))
        first = re.split(r"(?<=[.:])\s", text, maxsplit=1)[0]
        reqs[m.group(1)] = {"text": first[:180], "section": section}
        if m.group(2).startswith("~~"):
            withdrawn.add(m.group(1))
    q = re.match(r"^\| (Q\d+) \| (.*) \|$", line)
    if q:
        questions[q.group(1)] = re.sub(r"\*\*|`|~~", "", q.group(2))

T = []
def t(id, title, reqs_, views, size, deps, q=None, done="", status="todo"):
    T.append(dict(id=id, phase=id.split("-")[0], title=title, reqs=reqs_, views=views, size=size,
                  deps=deps, status=status, done=done, q=q or []))

# P27: the glossary's words in the code and UI, before users arrive.
t("P27-12", "Use GLOSSARY.md's words in code, UI, CLI and docs: AI member (not persona), Archetype, Review assessment (not Lens review; Lens is only a name), Team role, User space and Workspace", ["FR-26", "FR-179"], [], "M", ["P26-14"])

# P28: Teams that spin up and down, and the Project Manager chat tab (useful at every level, solo too).
t("P28-15", "Spin up a Project's Team: open its herdr workspace, start every AI member resuming its Conversation, PM first when limits bind; gbi team up and MCP", ["FR-247", "FR-204"], [], "M", ["P28-06"])
t("P28-16", "Spin down: wait for running work (default) or stop now, sessions marked interrupted; Conversations kept", ["FR-248"], [], "S", ["P28-15"])
t("P28-17", "Idle spin-down (My settings, default 30 minutes, capped by Server settings); the PM may spin its Team down with gbi team down; queued work spins members up; all recorded", ["FR-249", "FR-250"], [], "M", ["P28-16"])
t("P28-18", "A Project's first tab: chat with the Project Manager (chat view of its pane) with a switch to its terminal view; Spin up and Spin down; Open team terminal (the whole herdr workspace in xterm); Copy command (gbi workspace attach)", ["FR-251", "FR-227"], [], "L", ["P28-15"])

# P29: Server setup (with None as the only level until P34) and the reserved Admin.
t("P29-12", "Server setup: one-time link printed by a shared-server install, the Admin's password and second step set there; every step also a gbi server setup command and MCP operation", ["FR-229", "FR-230"], ["UM-V1"], "L", ["P29-11"])
t("P29-13", "Required steps (the Admin account, explicit isolation level) block invites; defaults for the rest; Server setup incomplete in the admin console; doctor check server.setup", ["FR-231", "FR-234"], ["UM-V1", "UM-V3"], "M", ["P29-12"])
t("P29-14", "Switching solo to multi-user starts Server setup and creates the Admin; the solo person becomes the first User and keeps their setup as their User space; solo has no Server setup and no Admin", ["FR-233", "FR-163"], ["UM-V1"], "M", ["P29-12"])
t("P29-15", "Second step always required for the Admin, optional for Users; invite links for people without an account, expiring after 7 days", ["FR-161", "FR-169"], [], "M", ["P29-12"])
t("P29-17", "The reserved Admin account: no Projects, Assistant or credentials; cannot be removed; each Admin sign-in recorded with where it came from", ["FR-241", "FR-188", "FR-186"], [], "M", ["P29-12"])

# P30: Users in the admin console, private per User, View as, two levels of settings.
t("P30-08", "Private per User: every route checks the request is its own User's (or the Admin's, read-only); Projects, Conversations, queues, gates and history never shown to another User; no access roles, grants or groups", ["FR-239", "FR-243", "FR-185", "FR-179", "FR-183"], [], "L", ["P30-01"])
t("P30-09", "Admin's yellow bar with View as: everything as the chosen User sees it, read-only; each use in that User's own history; shares its component with the dev bar", ["FR-242", "FR-186"], [], "M", ["P30-08", "P29-17"])
t("P30-10", "Server settings (Admin) and My settings (each User): defaults a User may override, limits nobody exceeds, each screen says its level; shared Archetypes and standards edited only by the Admin; personal Archetypes", ["FR-245", "FR-240"], [], "M", ["P30-08"])

# P31: credentials always belong to one User.
t("P31-05", "Credential vault per User: API keys encrypted, never shown again; signed-in harnesses recorded; set once in Personal setup, managed in My settings, used by every Workspace; work runs on the Project's User's credentials", ["FR-244", "FR-203", "FR-200", "FR-202"], [], "M", ["P31-02"])

# P34: isolation levels around User spaces.
t("P34-13", "Isolation level setting (None, Container, Strong), per server only, with the None warning everywhere it applies; the None runtime behind the same interface", ["FR-235", "FR-208", "FR-207"], ["UM-V2"], "M", ["P34-03"])
t("P34-14", "Host preparation in Server setup: sudo commands shown and checked, never root; only levels whose checks pass are offered; rootless under the server account, one container per User space", ["FR-232", "FR-238", "FR-216"], ["UM-V2"], "M", ["P34-13", "P29-13"])
t("P34-15", "Change the level later: each User space moves at its next start, keeping files and sign-ins; restart to apply in the admin console; recorded", ["FR-236"], ["UM-V3"], "M", ["P34-13", "P34-09"])
t("P34-16", "Solo mode on Linux may opt in to Container or Strong; macOS and Windows stay None", ["FR-237", "FR-216"], [], "S", ["P34-13"])
t("P34-17", "A User space holds a Workspace per Project (clone and herdr workspace); harness sign-ins once for all of them; members may read their User's other Projects and are told to change only their own", ["FR-246", "FR-207", "FR-213", "FR-212"], [], "M", ["P34-13"])

ids16 = {x["id"] for x in T}
# Withdrawn by ADR-018 (projects private to one User): drop their tasks and any deps on them.
REMOVED = {"P27-02", "P28-14", "P29-16", "P30-03", "P30-04", "P30-05", "P30-06", "P30-07", "P31-04",
           "P32-01", "P32-03", "P32-04", "P32-05"}
D["tasks"] = [x for x in D["tasks"] if x["id"] not in REMOVED]
for y in D["tasks"]:
    y["deps"] = [d for d in y["deps"] if d not in REMOVED]
    if y["status"] != "done":
        y["reqs"] = [r for r in y["reqs"] if r not in withdrawn]
old = {x["id"]: x for x in D["tasks"]}
for x in T:
    if x["id"] in old:
        x["status"] = old[x["id"]]["status"]
        x["done"] = old[x["id"]].get("done") or x["done"]
D["tasks"] = [x for x in D["tasks"] if x["id"] not in ids16]
pos = {"P27": "P27-11", "P28": "P28-13", "P29": "P29-08", "P30": None, "P31": None, "P34": "P34-12"}
for x in T:
    anchor = pos[x["phase"]]
    if anchor:
        i = next(k for k, y in enumerate(D["tasks"]) if y["id"] == anchor)
    else:  # after the phase's last task
        i = max(k for k, y in enumerate(D["tasks"]) if y["phase"] == x["phase"]) + 1
    D["tasks"].insert(i, x)
for y in D["tasks"]:
    if y["id"] == "P27-11":
        y["deps"] = sorted(set(y["deps"]) | {"P27-12"})
    if y["id"] == "P29-08":
        y["deps"] = sorted(set(y["deps"]) | {"P29-13", "P29-14", "P29-15", "P29-17"})
    if y["id"] == "P34-12":
        y["deps"] = sorted(set(y["deps"]) | {"P34-14", "P34-15", "P34-16", "P34-17"})
    RETITLE = {
        "P27-09": "Dev actions recorded as the user, marked dev with who switched; the bar explains the last allow or deny (whose request, and whether an AI member may)",
        "P27-10": "Per-user inbox, projects and pins follow the acting user; nothing of another user's shown",
        "P28-02": "Assistant always running while its user is signed in or switched to; own herdr pane in the user's User space; idle stop; conversation resumed",
        "P28-06": "Warm harnesses: each signed-in user's Assistant and the Teams that are spun up, within count and memory limits",
        "P30-01": "Admin console → Users: statuses and filters, invitations by email, bulk actions; gbi users",
        "P30-02": "A User's page: status, sign-in methods, setup and credential health (never keys), User space use and limits, sessions and tokens, history; View as opens the rest",
        "P31-01": "Credentials always belong to one User (no Shared mode); My settings shows each harness's credential and tests it",
        "P32-02": "Sign-offs tied to versions; changing what was signed withdraws the sign-off",
        "P33-02": "Sign in with SSO; match by verified email; local accounts off with break-glass for the Admin",
        "P34-05": "Limits (CPU, memory, disk, processes) as a server default with per-User overrides; use shown in Settings, profile and the dev bar",
        "P34-07": "herdr inside each User space; terminal view, output and blocked detection across the boundary; people watch only their own agents, the Admin through View as",
        "P34-09": "User space lifecycle: create, start, stop when nothing runs, keep, reset or remove by the Admin, all recorded where the User sees it; image updates staged",
    }
    if y["id"] in RETITLE:
        y["title"] = RETITLE[y["id"]]
    if y["id"] == "P32-02":
        y["reqs"] = ["FR-183"]
    if y["id"] == "P33-02":
        y["reqs"] = ["FR-162"]
    if y["id"] == "P34-01":
        y["title"] = "Spike on a plain cloud VM without KVM: gVisor runs a workspace image from go-containerregistry, rootless under the server account; herdr and harnesses inside; start time and a real task measured (KVM mode later, where a KVM machine is to hand)"
    if y["id"] == "P34-02":
        y["title"] = "Decide ADR-017 from the spike (accept, or fall back to Container as the recommended level, or containerd)"
    if y["id"] == "P34-03":
        y["title"] = "Runtime interface (create, start, run, attach, stop, remove, use) with None, runc and gVisor implementations"
    if y["id"] == "P34-11":
        y["title"] = "Doctor: which levels the host supports (subordinate IDs for the server account, cgroups v2 delegation, runsc, KVM for gVisor's KVM mode), each gap explained"
for p in D["phases"]:
    if p["id"] == "P29":
        p["gateCriteria"] = [c for c in p["gateCriteria"] if not c.startswith("A fresh shared-server install")] + ["A fresh shared-server install prints a one-time link; the admin finishes Server setup in the browser (or with gbi server setup) and invites maria, who sets up her own Assistant"]
    if p["id"] == "P30":
        p["name"] = "Users, View as and settings (the admin console)"
    if p["id"] == "P32":
        p["name"] = "Sign-off records"
    if p["id"] == "P34":
        p["name"] = "User spaces and isolation levels"
        p["goal"] = "Every User has one User space at every isolation level, with a Workspace per Project inside it; the Admin chooses None, Container (runc) or Strong (gVisor, no KVM needed) in Server setup and can change it later; images pulled with go-containerregistry, no daemon, never root; code leaves only through the Forge."
        p["gateCriteria"] = [c.replace("solo mode, macOS and Windows behave as before", "macOS and Windows stay None and solo mode on Linux defaults to None") for c in p["gateCriteria"] if not c.startswith("Switching the level")] + ["Switching the level from None to Strong moves each User space at its next start with its files and sign-ins; at None the warning shows in Settings, the admin console and the doctor"]
D["requirements"], D["questions"] = reqs, questions
D["updated"] = datetime.date.today().isoformat()
ids = {x["id"] for x in D["tasks"]}
errs = []
for x in D["tasks"]:
    errs += [f"{x['id']} bad dep {d}" for d in x["deps"] if d not in ids]
    errs += [f"{x['id']} unknown req {r}" for r in x["reqs"] if r not in reqs]
    if x["status"] != "done":
        errs += [f"{x['id']} covers withdrawn {r}" for r in x["reqs"] if r in withdrawn]
    errs += [f"{x['id']} unknown question {q}" for q in x["q"] if q not in questions]
missing = sorted(set(reqs) - withdrawn - {r for x in D["tasks"] for r in x["reqs"]})
if missing:
    errs.append("uncovered: " + ", ".join(missing))
if errs:
    print("\n".join(errs)); sys.exit(1)

open(DATA, "w").write(head + "window.TRACKER = " + json.dumps(D, indent=1, ensure_ascii=False) + ";\n")
done = sum(1 for x in D["tasks"] if x["status"] == "done")
print(f"ok: {len(D['tasks'])} tasks ({len(T)} rev 16), {len(reqs)} requirements covered, {len(questions)} questions, {done} done")
