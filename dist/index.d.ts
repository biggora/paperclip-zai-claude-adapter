export declare const type = "zai_claude_local";
export declare const label = "Z.ai GLM via Claude Code";
export declare const models: {
    id: string;
    label: string;
}[];
export declare const agentConfigurationDoc = "# zai_claude_local agent configuration\n\nAdapter: zai_claude_local\n\nRuns Claude Code against Z.ai's Anthropic-compatible Claude Code endpoint.\n\nRequired fields:\n- env.ANTHROPIC_AUTH_TOKEN: Z.ai API key. Prefer a Paperclip secret reference.\n\nDefaulted fields:\n- command: claude\n- timeoutSec: 2400\n- graceSec: 30\n- maxTurnsPerRun: 120\n- dangerouslySkipPermissions: true\n- env.ANTHROPIC_BASE_URL: https://api.z.ai/api/anthropic\n- env.API_TIMEOUT_MS: 3000000\n- env.ANTHROPIC_DEFAULT_OPUS_MODEL: glm-5.1\n- env.ANTHROPIC_DEFAULT_SONNET_MODEL: glm-5.1\n- env.ANTHROPIC_DEFAULT_HAIKU_MODEL: glm-4.5-air\n\nNotes:\n- The adapter delegates execution to Paperclip's Claude Code adapter, preserving\n  Paperclip prompt bundles, skills, local-agent JWTs, sessions, and stream parsing.\n- Keep runtimeConfig.heartbeat.maxConcurrentRuns at 1 for Z.ai rate-limit safety.\n";
export { createServerAdapter } from "./server/index.js";
