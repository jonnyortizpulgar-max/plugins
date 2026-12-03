# CLAUDE.md

Cursor plugin marketplace: ~160 standalone plugins, each a directory listed in `.cursor-plugin/marketplace.json`. Most are thin MCP wrappers under `third_party/`; first-party plugins with skills, agents, hooks, or rules sit at the repo root.

## Commands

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

`node scripts/check-pstack-docs.mjs` checks that `pstack/README.md` and `pstack/docs/guide` match the skills tree. CI does not run it, so run it by hand after editing pstack.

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

## Adding or changing a plugin

1. Copy the closest existing plugin. For an MCP integration, `third_party/todoist` (OAuth) or `third_party/github` (token header) is a good starting point.
2. Make `plugin.json` `name` match the marketplace entry `name`; the validator fails otherwise.
3. If a plugin has several manifests (`.cursor-plugin/plugin.json`, `.claude-plugin/plugin.json`, `plugin.json`), keep their `version` the same; the validator compares them.
4. Use the same `description` in `plugin.json`, the marketplace entry, and the root `README.md` table row. Add a new plugin to the end of `.cursor-plugin/marketplace.json` and add its row to the README table.
5. Bump `version` and add a `CHANGELOG.md` entry for any user-visible change.
6. Commit messages follow `feat(third_party): add the <Name> plugin`, with a body naming the MCP URL and the auth model.

## mcp.json conventions

- Remote servers: `"type": "http"` plus `url`. Auth is OAuth (nothing else to configure), `headers` with `${ENV_VAR}`, or an `auth` block (`third_party/databricks-genie`).
- `${VAR:-default}` works in URLs: `third_party/omniroute` uses it for a self-hosted base URL.
- `"placement": "server"` makes Grok Bot connect through the hosted MCP path. Use it only for public hosted servers, never for a `localhost` server.
- Local servers: `command`/`args`, for example `npx -y <package>@latest` (`third_party/playwright`).
- Never put real keys in `mcp.json`; reference env vars and list them in the plugin README.

## Gotchas

- `harness/pstack/**` is generated (`linguist-generated` in `.gitattributes`). Edit `pstack/` sources, then run `node scripts/generate-pstack-harness-trees.mjs` (without `--check`) and commit both.
- CI (`.github/workflows/validate-plugins.yml`) only runs on pull requests that touch manifests, `schemas/`, `pstack/`, `harness/`, or `scripts/`.
- `*.local.md` and `*.local.json` are gitignored for personal settings.
