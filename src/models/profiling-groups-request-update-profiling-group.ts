import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  agentOrchestrationConfigSchema,
  type AgentOrchestrationConfig,
} from "./agent-orchestration-config.js";

export type ProfilingGroupsRequestUpdateProfilingGroup = {
  agentOrchestrationConfig: AgentOrchestrationConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const profilingGroupsRequestUpdateProfilingGroupSchema: Schema<ProfilingGroupsRequestUpdateProfilingGroup> =
  s.object<ProfilingGroupsRequestUpdateProfilingGroup>(
    {
      agentOrchestrationConfig: agentOrchestrationConfigSchema,
    },
    { additionalProperties: s.json() },
  );
