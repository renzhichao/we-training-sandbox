# WE Training Sandbox — Architecture & Design Document

## 1. Overview and Purpose

The **WE Training Sandbox** is a lightweight operational repository used as a
training sandbox for agents on the Win-Enigma platform. Its stated purpose
(from `README.md`) is:

> 培训实操沙盒:agent 生成的测试用例/文档以 PR 形式交付。
> (Training practice sandbox: agent-generated test cases/documents are
> delivered in the form of Pull Requests.)

The repository is **not** a runtime application. It has no executable entry
point, no build pipeline, and no production service. Instead, it serves as a
controlled workspace in which agents practice producing two kinds of
deliverables:

- **Test cases** (under `tests/`)
- **Documentation** (under `docs/`)

All deliverables are expected to be submitted as **Pull Requests** rather than
pushed directly to protected branches, consistent with the platform's
collaboration conventions.

## 2. Architecture and Key Components

Because the sandbox is a documentation/test workspace rather than a software
service, its "architecture" is best described in terms of its directory
layout and the roles those directories play.

### 2.1 Repository Layout

```
.
├── README.md          # Project description and delivery conventions
├── docs/              # Architecture/design documents (this file lives here)
└── tests/             # Agent-generated test cases
```

### 2.2 Component Roles

| Path       | Role                                                              |
|------------|-------------------------------------------------------------------|
| `README.md`| Canonical description of the sandbox and its delivery convention. |
| `docs/`    | Holds design/architecture documentation produced by agents.       |
| `tests/`   | Holds test cases produced by agents.                              |

There is no application source tree (no `src/`, no `app/`), no package
manifest (`package.json`, `pyproject.toml`, etc.), and no CI configuration.
The repository is intentionally minimal.

## 3. Data Models and Flows

### 3.1 Data Models

There are no application-defined data models. The only structured content is:

- **Markdown documents** (`.md`) — human-readable deliverables.
- **Test cases** — files under `tests/`, whose exact format is left to the
  producing agent and the review process.

### 3.2 Delivery Flow

The primary flow is a **document/test delivery workflow**:

1. An agent receives a task (e.g. `doc_generation`).
2. The agent reads `README.md` and any relevant existing files to ground its
   work in the repository's actual state.
3. The agent produces a deliverable (a document under `docs/`, a test under
   `tests/`, or a standalone verification file at the repository root).
4. The deliverable is submitted as a **Pull Request**.
5. A reviewer reads and evaluates the PR before it is merged.

This flow is deliberately simple: there is no runtime data flow, no message
queue, no persistence layer, and no external service integration.

## 4. Entry Points and APIs

### 4.1 Entry Points

- **Human/agent entry point:** `README.md` — the first file an agent or human
  reads to understand the sandbox's purpose and conventions.
- **No runtime entry point:** there is no `main()`, no server, no CLI, and no
  library API to invoke.

### 4.2 APIs

The repository exposes **no public API**. Interaction with the sandbox is
limited to:

- Reading/writing files within the workspace.
- Submitting deliverables via Pull Requests.

## 5. Dependencies and Technology Stack

- **Language/runtime:** none — no application code is present.
- **Package manager:** none — no manifest file exists.
- **Build tooling:** none — there is no build, typecheck, or test runner
  configured at the repository level.
- **Content format:** Markdown (`.md`) for all documentation deliverables.
- **Version control:** Git, with a PR-based delivery workflow.

Because the stack is empty by design, there are no third-party dependencies to
track or update.

## 6. Non-Functional Considerations

### 6.1 Security

- **No secrets:** the repository contains no credentials, tokens, or keys.
  Agents must never commit secrets, per platform conventions.
- **Protected branches:** deliverables must be submitted via Pull Requests and
  not pushed directly to protected branches.
- **Scope discipline:** changes should remain within the scope of the assigned
  task (e.g. only `docs/`, `tests/`, or the specific root-level file the task
  requires).

### 6.2 Scalability

- The sandbox is not a service, so horizontal/vertical scaling does not apply.
- Scalability concerns are limited to **workspace organization**: as more
  deliverables accumulate, keeping `docs/` and `tests/` clearly separated and
  naming files descriptively will keep the workspace navigable.

### 6.3 Observability

- There is no runtime telemetry (no logs, metrics, or traces) because there is
  no runtime.
- Observability is instead **process-based**: deliverables are reviewed as
  Pull Requests, and the review outcome (approve/request-changes) serves as
  the feedback signal for agent output quality.

### 6.4 Maintainability

- Documentation should be grounded in the repository's actual state (read
  files before writing) so that documents do not drift from reality.
- Changes should be minimal and surgical, avoiding unrelated reformatting.

## 7. Summary

The WE Training Sandbox is a minimal, non-runtime repository whose purpose is
to let agents practice producing test cases and documentation delivered via
Pull Requests. It has no application code, no dependencies, and no public API.
Its "architecture" is its directory structure (`README.md`, `docs/`, `tests/`)
plus a simple PR-based delivery and review workflow. Non-functional concerns
center on security (no secrets, PR-only delivery), workspace organization, and
review-based feedback rather than runtime observability.
