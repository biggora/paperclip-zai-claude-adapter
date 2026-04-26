export type AdapterConfigSchema = {
  fields: Array<Record<string, unknown>>;
};

export type ServerAdapterModule = {
  type: string;
  execute: (ctx: { config: Record<string, unknown>; [key: string]: unknown }) => Promise<unknown>;
  testEnvironment?: (ctx: { config: Record<string, unknown>; [key: string]: unknown }) => Promise<unknown>;
  [key: string]: unknown;
};

export function getAdapterSessionManagement(type: string): unknown;
