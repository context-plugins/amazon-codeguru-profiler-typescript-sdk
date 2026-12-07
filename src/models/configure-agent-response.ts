import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { agentConfigurationSchema, type AgentConfiguration } from "./agent-configuration.js";

export type ConfigureAgentResponse = {
  configuration: AgentConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const configureAgentResponseSchema: Schema<ConfigureAgentResponse> = s.object<ConfigureAgentResponse>(
  {
    configuration: agentConfigurationSchema,
  },
  { additionalProperties: s.json() },
);
