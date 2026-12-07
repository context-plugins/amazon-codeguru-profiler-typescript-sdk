import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AgentOrchestrationConfig = {
  /**
   * A Boolean that specifies whether the profiling agent collects profiling data or not. Set to
   * true to enable profiling.
   */
  profilingEnabled: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const agentOrchestrationConfigSchema: Schema<AgentOrchestrationConfig> =
  s.object<AgentOrchestrationConfig>(
    {
      profilingEnabled: s.boolean(),
    },
    { additionalProperties: s.json() },
  );
