import { getAdapterSessionManagement } from "@paperclipai/adapter-utils";
import { execute as executeClaude, listClaudeSkills, syncClaudeSkills, sessionCodec, testEnvironment as testClaudeEnvironment } from "@paperclipai/adapter-claude-local/server";
import { agentConfigurationDoc, label, models, type } from "../index.js";
import { configSchema, normalizeZaiClaudeConfig } from "./config.js";
export function createServerAdapter() {
    return {
        type,
        label,
        execute: (ctx) => executeClaude({
            ...ctx,
            config: normalizeZaiClaudeConfig(ctx.config)
        }),
        testEnvironment: (ctx) => testClaudeEnvironment({
            ...ctx,
            config: normalizeZaiClaudeConfig(ctx.config)
        }),
        listSkills: listClaudeSkills,
        syncSkills: syncClaudeSkills,
        sessionCodec,
        sessionManagement: getAdapterSessionManagement("claude_local") ?? undefined,
        models,
        listModels: async () => models,
        supportsLocalAgentJwt: true,
        supportsInstructionsBundle: true,
        instructionsPathKey: "instructionsFilePath",
        requiresMaterializedRuntimeSkills: false,
        agentConfigurationDoc,
        getConfigSchema: () => configSchema
    };
}
