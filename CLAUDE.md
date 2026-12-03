# CLAUDE.md

<!-- Repo-wide context only. Plugin and pstack details live in .claude/rules/ and load when Claude touches matching files. -->
<!-- If removing a line wouldn't cause a mistake, cut it. -->

Cursor plugin marketplace: ~160 standalone plugins, each a directory listed in `.cursor-plugin/marketplace.json`. Most are thin MCP wrappers under `third_party/`; first-party plugins with skills, agents, hooks, or rules sit at the repo root.

## Build, test & verify

Install the validator deps once (CI installs them the same way, without a package.json):

```bash
npm install --no-save ajv ajv-formats fast-check@4.5.3
```

Run all three CI checks before pushing:

```bash
node scripts/validate-plugins.mjs
```

```bash
node scripts/generate-pstack-harness-trees.mjs --check
```

```bash
node --disable-warning=ExperimentalWarning --test pstack/skills/*/scripts/test/*.test.ts
```

Before declaring a change done, run the checks above that cover the files you touched and say which ones you ran. CI (`.github/workflows/validate-plugins.yml`) only runs on pull requests that touch manifests, `schemas/`, `pstack/`, `harness/`, or `scripts/`, so a direct push gets no check.

## Layout

| Path | What lives there |
|------|------------------|
| `.cursor-plugin/marketplace.json` | Cursor marketplace: `name`, `source`, `description` per plugin |
| `.claude-plugin/marketplace.json` | Claude Code marketplace, only `origin-apps` and `pstack` |
| `schemas/` | JSON Schemas for both manifest kinds; the validator uses them |
| `<plugin>/.cursor-plugin/plugin.json` | Per-plugin manifest |
| `third_party/<name>/` | Vendor integrations: `mcp.json`, `README.md`, `CHANGELOG.md`, `LICENSE`, `assets/logo.*` |
| `pstack/` | Source of the pstack plugin; Cursor installs it directly |
| `harness/pstack/claude-code/` | Generated Claude Code copy of pstack; do not edit |
| `README.md` | Plugin table: one row per marketplace entry, same order and `description` |

## Context layers

| Rule file | Loads when you touch |
|-----------|----------------------|
| `.claude/rules/plugins.md` | Manifests, `mcp.json`, `third_party/`, marketplace files |
| `.claude/rules/pstack.md` | `pstack/`, `harness/` |

`*.local.md` and `*.local.json` are gitignored, so put personal notes in `CLAUDE.local.md`. For questions about the Claude Code plugin format itself (hooks, skills, manifests), ask the `claude-code-guide` subagent instead of guessing.
