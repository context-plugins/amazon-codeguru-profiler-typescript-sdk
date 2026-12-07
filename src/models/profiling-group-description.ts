import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  agentOrchestrationConfigSchema,
  type AgentOrchestrationConfig,
} from "./agent-orchestration-config.js";
import { profilingStatusSchema, type ProfilingStatus } from "./profiling-status.js";

export type ProfilingGroupDescription = {
  /** The name of the profiling group. */
  name?: string;
  agentOrchestrationConfig?: AgentOrchestrationConfig;
  /** The Amazon Resource Name (ARN) identifying the profiling group resource. */
  arn?: string;
  /**
   * The time when the profiling group was created. Specify using the ISO 8601 format. For example,
   * 2020-06-01T13:15:02.001Z represents 1 millisecond past June 1, 2020 1:15:02 PM UTC.
   */
  createdAt?: Date;
  /**
   * The date and time when the profiling group was last updated. Specify using the ISO 8601 format.
   * For example, 2020-06-01T13:15:02.001Z represents 1 millisecond past June 1, 2020 1:15:02 PM
   * UTC.
   */
  updatedAt?: Date;
  profilingStatus?: ProfilingStatus;
  /**
   * The compute platform of the profiling group. If it is set to AWSLambda, then the profiled
   * application runs on AWS Lambda. If it is set to Default, then the profiled application runs on
   * a compute platform that is not AWS Lambda, such an Amazon EC2 instance, an on-premises server,
   * or a different platform. The default is Default.
   */
  computePlatform?: string;
  /** A list of the tags that belong to this profiling group. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const profilingGroupDescriptionSchema: Schema<ProfilingGroupDescription> =
  s.object<ProfilingGroupDescription>(
    {
      name: s.optional(s.string()),
      agentOrchestrationConfig: s.optional(s.lazy(() => agentOrchestrationConfigSchema)),
      arn: s.optional(s.string()),
      createdAt: s.optional(s.dateTime()),
      updatedAt: s.optional(s.dateTime()),
      profilingStatus: s.optional(s.lazy(() => profilingStatusSchema)),
      computePlatform: s.optional(s.string()),
      tags: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
