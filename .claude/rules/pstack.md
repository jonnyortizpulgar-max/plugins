---
paths:
  - "pstack/**"
  - "harness/**"
---

# pstack

- `harness/pstack/**` is generated (`linguist-generated` in `.gitattributes`). Edit the sources in `pstack/`, then run `node scripts/generate-pstack-harness-trees.mjs` (without `--check`) and commit both trees together.
- After changing skills, agents, `pstack/README.md`, or `pstack/docs/guide`, run `node scripts/check-pstack-docs.mjs`. It checks slash commands, links, README tables, counts, and model names against the tree. CI does not run it.
- Skill script tests live in `pstack/skills/*/scripts/test/*.test.ts` and need `fast-check@4.5.3`.
