import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InternalProfilingGroupsAnomaliesFeedbackRequest = {
  /** The feedback tpye. Thee are two valid values, Positive and Negative. */
  type: string;
  /** Optional feedback about this anomaly. */
  comment?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const internalProfilingGroupsAnomaliesFeedbackRequestSchema: Schema<InternalProfilingGroupsAnomaliesFeedbackRequest> =
  s.object<InternalProfilingGroupsAnomaliesFeedbackRequest>(
    {
      type: s.string(),
      comment: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
