---
paths:
  - ".cursor-plugin/**"
  - ".claude-plugin/**"
  - "**/plugin.json"
  - "**/mcp.json"
  - "third_party/**"
  - "schemas/**"
---

# Adding or changing a plugin

1. Copy the closest existing plugin. For an MCP integration, `third_party/todoist` (OAuth) or `third_party/github` (token header) is a good starting point.
2. Make `plugin.json` `name` match the marketplace entry `name`; the validator fails otherwise.
3. If a plugin has several manifests (`.cursor-plugin/plugin.json`, `.claude-plugin/plugin.json`, `plugin.json`), keep their `version` the same; the validator compares them.
4. Use the same `description` in `plugin.json`, the marketplace entry, and the root `README.md` table row. The validator does not check this, and 12 plugins have already drifted, so compare by hand.
5. Add a new plugin to the end of `.cursor-plugin/marketplace.json`, and add its README row right after the row of the marketplace entry before it. The Category column comes from `plugin.json` `category` (`integrations` → Integrations, `finance-and-legal` → Finance and Legal).
6. Bump `version` and add a `CHANGELOG.md` entry for any user-visible change.
7. Commit messages follow `feat(third_party): add the <Name> plugin`, with a body naming the MCP URL and the auth model.

# mcp.json conventions

- Remote servers: `"type": "http"` plus `url`. Auth is OAuth (nothing else to configure), `headers` with `${ENV_VAR}`, or an `auth` block (`third_party/databricks-genie`).
- `${VAR:-default}` works in URLs: `third_party/omniroute` uses it for a self-hosted base URL.
- `"placement": "server"` makes Grok Bot connect through the hosted MCP path. Use it only for public hosted servers, never for a `localhost` server.
- Local servers: `command`/`args`, for example `npx -y <package>@latest` (`third_party/playwright`).
- Never put real keys in `mcp.json`; reference env vars and list them in the plugin README.
