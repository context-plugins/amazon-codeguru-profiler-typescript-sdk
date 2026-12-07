import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  agentOrchestrationConfigSchema,
  type AgentOrchestrationConfig,
} from "./agent-orchestration-config.js";

export type ProfilingGroupsRequest = {
  /** The name of the profiling group to create. */
  profilingGroupName: string;
  /**
   * The compute platform of the profiling group. Use AWSLambda if your application runs on AWS
   * Lambda. Use Default if your application runs on a compute platform that is not AWS Lambda, such
   * an Amazon EC2 instance, an on-premises server, or a different platform. If not specified,
   * Default is used.
   */
  computePlatform?: string;
  agentOrchestrationConfig?: AgentOrchestrationConfig;
  /** A list of tags to add to the created profiling group. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const profilingGroupsRequestSchema: Schema<ProfilingGroupsRequest> = s.object<ProfilingGroupsRequest>(
  {
    profilingGroupName: s.string(),
    computePlatform: s.optional(s.string()),
    agentOrchestrationConfig: s.optional(s.lazy(() => agentOrchestrationConfigSchema)),
    tags: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);
