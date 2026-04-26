# Paperclip Z.ai Claude Adapter

External Paperclip adapter that reuses the local Claude Code adapter while
pointing Claude Code at Z.ai's Anthropic-compatible endpoint for GLM models.

## Adapter

- Type: `zai_claude_local`
- Default command: `claude`
- Default model: `glm-5.1`
- Default timeout: `2400` seconds
- Default max turns: `120`
- Default endpoint: `https://api.z.ai/api/anthropic`

The adapter reads `ANTHROPIC_AUTH_TOKEN` from Paperclip adapter env when set.
For this local deployment it also falls back to host `ZAI_API_KEY` or
`GLM_API_KEY`.

## Build

```sh
tsc -p tsconfig.json
```

The runtime expects Paperclip's `@paperclipai/adapter-claude-local` and
`@paperclipai/adapter-utils` packages to be resolvable by Node.
