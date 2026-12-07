import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ProfilingGroupsConfigureAgentRequest = {
  /**
   * A universally unique identifier (UUID) for a profiling instance. For example, if the profiling
   * instance is an Amazon EC2 instance, it is the instance ID. If it is an AWS Fargate container,
   * it is the container's task ID.
   */
  fleetInstanceId?: string;
  /**
   * Metadata captured about the compute platform the agent is running on. It includes information
   * about sampling and reporting. The valid fields are: COMPUTE_PLATFORM - The compute platform on
   * which the agent is running AGENT_ID - The ID for an agent instance. AWS_REQUEST_ID - The AWS
   * request ID of a Lambda invocation. EXECUTION_ENVIRONMENT - The execution environment a Lambda
   * function is running on. LAMBDA_FUNCTION_ARN - The Amazon Resource Name (ARN) that is used to
   * invoke a Lambda function. LAMBDA_MEMORY_LIMIT_IN_MB - The memory allocated to a Lambda
   * function. LAMBDA_REMAINING_TIME_IN_MILLISECO
   */
  metadata?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const profilingGroupsConfigureAgentRequestSchema: Schema<ProfilingGroupsConfigureAgentRequest> =
  s.object<ProfilingGroupsConfigureAgentRequest>(
    {
      fleetInstanceId: s.optional(s.string()),
      metadata: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
