# OmniRoute

Cursor plugin that connects agents to [OmniRoute](https://github.com/cheaper-inference/OmniRoute), the self-hosted AI gateway, through its built-in [Model Context Protocol](https://modelcontextprotocol.io/) server.

Manage combos, routing strategies, cache, compression, memory, cost, quotas, and health on your own OmniRoute instance.

## Prerequisites

OmniRoute runs on your machine or server; this plugin does not host it.

```bash
npm install -g omniroute
omniroute
omniroute mcp enable --transport streamable-http
```

Then create an API key in the OmniRoute dashboard (`http://localhost:20128`). Give it the `manage` scope if you want agents to change configuration, not only read it.

## Install

1. Set the environment variables Cursor starts with:
   - `OMNIROUTE_API_KEY` — the OmniRoute API key (required).
   - `OMNIROUTE_URL` — base URL of the instance, without a trailing slash (optional, defaults to `http://localhost:20128`).
2. Open **Cursor Settings → Plugins**, search for **OmniRoute**, and click **Install**.

Or run `/add-plugin omniroute` in chat.

## MCP

```json
{
  "mcpServers": {
    "omniroute": {
      "type": "http",
      "url": "${OMNIROUTE_URL:-http://localhost:20128}/api/mcp/stream",
      "headers": {
        "Authorization": "Bearer ${OMNIROUTE_API_KEY}"
      }
    }
  }
}
```

## What agents can do

| Category | Capabilities |
| --- | --- |
| Routing | List, create, test, and switch combos; set routing strategy and resilience profile; explain or simulate a route (`omniroute_list_combos`, `omniroute_switch_combo`, `omniroute_explain_route`) |
| Models | Browse the model catalog, pick the fastest model, find the best combo for a task, and send a routed request (`omniroute_route_request`) |
| Cost and health | Health, provider and combo metrics, quota checks, cost reports, budget guard (`omniroute_get_health`, `omniroute_cost_report`) |
| Optimization | Cache stats and flush, compression engines and RTK learning |
| Extras | Memory, skills, web search and fetch, and the browser pool |

The running OmniRoute instance is the source of truth for tool names and schemas (OmniRoute 3.8 advertises about 110).

## Notes

- Tool calls act with the permissions of the API key. Scope enforcement is opt-in on the OmniRoute side (`OMNIROUTE_MCP_SCOPES`).
- To use OmniRoute as a model provider instead (its OpenAI-compatible `/v1` API), point Cursor's OpenAI base URL override at `http://localhost:20128/v1` with the same key. That is separate from this plugin.
- For an MCP client without HTTP transport support, OmniRoute also runs over stdio: `omniroute --mcp`.

## Docs

- Repository: https://github.com/cheaper-inference/OmniRoute
- MCP server guide: https://github.com/cheaper-inference/OmniRoute/blob/main/docs/frameworks/MCP-SERVER.md
- Website: https://omniroute.online

Logo is OmniRoute's own icon, from the `omniroute` npm package.

## License

MIT
