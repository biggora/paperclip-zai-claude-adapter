import type { AdapterConfigSchema } from "@paperclipai/adapter-utils";
export declare const ZAI_BASE_URL = "https://api.z.ai/api/anthropic";
export declare const ZAI_DEFAULT_TIMEOUT_MS = "3000000";
export declare const ZAI_DEFAULT_MODEL = "glm-5.1";
export declare const ZAI_DEFAULT_FAST_MODEL = "glm-4.5-air";
export declare function normalizeZaiClaudeConfig(config: Record<string, unknown>): Record<string, unknown>;
export declare const configSchema: AdapterConfigSchema;
