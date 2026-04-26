export const ZAI_BASE_URL = "https://api.z.ai/api/anthropic";
export const ZAI_DEFAULT_TIMEOUT_MS = "3000000";
export const ZAI_DEFAULT_MODEL = "glm-5.1";
export const ZAI_DEFAULT_FAST_MODEL = "glm-4.5-air";
const REQUIRED_ZAI_ENV = {
    ANTHROPIC_BASE_URL: ZAI_BASE_URL,
    API_TIMEOUT_MS: ZAI_DEFAULT_TIMEOUT_MS,
    ANTHROPIC_DEFAULT_OPUS_MODEL: ZAI_DEFAULT_MODEL,
    ANTHROPIC_DEFAULT_SONNET_MODEL: ZAI_DEFAULT_MODEL,
    ANTHROPIC_DEFAULT_HAIKU_MODEL: ZAI_DEFAULT_FAST_MODEL
};
function isRecord(value) {
    return typeof value === "object" && value !== null && !Array.isArray(value);
}
function normalizeEnv(raw) {
    return isRecord(raw) ? { ...raw } : {};
}
function firstNonEmptyString(...values) {
    for (const value of values) {
        if (typeof value === "string" && value.trim())
            return value;
    }
    return undefined;
}
export function normalizeZaiClaudeConfig(config) {
    const rawEnv = normalizeEnv(config.env);
    const authToken = firstNonEmptyString(rawEnv.ANTHROPIC_AUTH_TOKEN, process.env.ZAI_API_KEY, process.env.GLM_API_KEY);
    const env = {
        ...rawEnv,
        ...REQUIRED_ZAI_ENV,
        ...(authToken ? { ANTHROPIC_AUTH_TOKEN: authToken } : {})
    };
    return {
        ...config,
        command: typeof config.command === "string" && config.command.trim() ? config.command : "claude",
        model: typeof config.model === "string" && config.model.trim() ? config.model : ZAI_DEFAULT_MODEL,
        timeoutSec: typeof config.timeoutSec === "number" && config.timeoutSec > 0 ? config.timeoutSec : 2400,
        graceSec: typeof config.graceSec === "number" && config.graceSec > 0 ? config.graceSec : 30,
        maxTurnsPerRun: typeof config.maxTurnsPerRun === "number" && config.maxTurnsPerRun > 0 ? config.maxTurnsPerRun : 120,
        dangerouslySkipPermissions: typeof config.dangerouslySkipPermissions === "boolean" ? config.dangerouslySkipPermissions : true,
        env
    };
}
export const configSchema = {
    fields: [
        {
            key: "model",
            label: "GLM model",
            type: "combobox",
            default: ZAI_DEFAULT_MODEL,
            options: [
                { value: "glm-5.1", label: "GLM-5.1", group: "Z.ai" },
                { value: "glm-5-turbo", label: "GLM-5 Turbo", group: "Z.ai" },
                { value: "glm-4.7", label: "GLM-4.7", group: "Z.ai" },
                { value: "glm-4.5-air", label: "GLM-4.5 Air", group: "Z.ai" }
            ],
            hint: "Default model passed to Claude Code. Z.ai maps Claude Code model slots to GLM models."
        },
        {
            key: "timeoutSec",
            label: "Timeout seconds",
            type: "number",
            default: 2400,
            hint: "Adapter-level process timeout. Use 2400 for longer GLM coding runs."
        },
        {
            key: "maxTurnsPerRun",
            label: "Max turns per run",
            type: "number",
            default: 120,
            hint: "Claude Code --max-turns. Keep high enough for Paperclip tasks."
        },
        {
            key: "command",
            label: "Claude command",
            type: "text",
            default: "claude",
            hint: "Claude Code executable."
        }
    ]
};
