# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 — initial release

- Added the `omniroute` MCP server pointing at OmniRoute's streamable HTTP endpoint, `${OMNIROUTE_URL:-http://localhost:20128}/api/mcp/stream`.
- Auth is a bearer OmniRoute API key read from `OMNIROUTE_API_KEY`.
- Logo: OmniRoute's own icon (`icon-192.svg`), from the `omniroute` npm package.
