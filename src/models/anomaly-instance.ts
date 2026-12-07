import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { userFeedbackSchema, type UserFeedback } from "./user-feedback.js";

export type AnomalyInstance = {
  /** The universally unique identifier (UUID) of an instance of an anomaly in a metric. */
  id: string;
  /**
   * The start time of the period during which the metric is flagged as anomalous. This is specified
   * using the ISO 8601 format. For example, 2020-06-01T13:15:02.001Z represents 1 millisecond past
   * June 1, 2020 1:15:02 PM UTC.
   */
  startTime: Date;
  /**
   * The end time of the period during which the metric is flagged as anomalous. This is specified
   * using the ISO 8601 format. For example, 2020-06-01T13:15:02.001Z represents 1 millisecond past
   * June 1, 2020 1:15:02 PM UTC.
   */
  endTime?: Date;
  userFeedback?: UserFeedback;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const anomalyInstanceSchema: Schema<AnomalyInstance> = s.object<AnomalyInstance>(
  {
    id: s.string(),
    startTime: s.dateTime(),
    endTime: s.optional(s.dateTime()),
    userFeedback: s.optional(s.lazy(() => userFeedbackSchema)),
  },
  { additionalProperties: s.json() },
);
