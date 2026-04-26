export const type = "zai_claude_local";
export const label = "Z.ai GLM via Claude Code";
export const models = [
    { id: "glm-5.1", label: "GLM-5.1" },
    { id: "glm-5-turbo", label: "GLM-5 Turbo" },
    { id: "glm-4.7", label: "GLM-4.7" },
    { id: "glm-4.5-air", label: "GLM-4.5 Air" }
];
export const agentConfigurationDoc = `# zai_claude_local agent configuration

Adapter: zai_claude_local

Runs Claude Code against Z.ai's Anthropic-compatible Claude Code endpoint.

Required fields:
- env.ANTHROPIC_AUTH_TOKEN: Z.ai API key. Prefer a Paperclip secret reference.

Defaulted fields:
- command: claude
- timeoutSec: 2400
- graceSec: 30
- maxTurnsPerRun: 120
- dangerouslySkipPermissions: true
- env.ANTHROPIC_BASE_URL: https://api.z.ai/api/anthropic
- env.API_TIMEOUT_MS: 3000000
- env.ANTHROPIC_DEFAULT_OPUS_MODEL: glm-5.1
- env.ANTHROPIC_DEFAULT_SONNET_MODEL: glm-5.1
- env.ANTHROPIC_DEFAULT_HAIKU_MODEL: glm-4.5-air

Notes:
- The adapter delegates execution to Paperclip's Claude Code adapter, preserving
  Paperclip prompt bundles, skills, local-agent JWTs, sessions, and stream parsing.
- Keep runtimeConfig.heartbeat.maxConcurrentRuns at 1 for Z.ai rate-limit safety.
`;
export { createServerAdapter } from "./server/index.js";
