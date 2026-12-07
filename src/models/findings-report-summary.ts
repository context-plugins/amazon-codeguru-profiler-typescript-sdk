import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FindingsReportSummary = {
  /** The universally unique identifier (UUID) of the recommendation report. */
  id?: string;
  /** The name of the profiling group that is associated with the analysis data. */
  profilingGroupName?: string;
  /**
   * The start time of the profile the analysis data is about. This is specified using the ISO 8601
   * format. For example, 2020-06-01T13:15:02.001Z represents 1 millisecond past June 1, 2020
   * 1:15:02 PM UTC.
   */
  profileStartTime?: Date;
  /**
   * The end time of the period during which the metric is flagged as anomalous. This is specified
   * using the ISO 8601 format. For example, 2020-06-01T13:15:02.001Z represents 1 millisecond past
   * June 1, 2020 1:15:02 PM UTC.
   */
  profileEndTime?: Date;
  /** The total number of different recommendations that were found by the analysis. */
  totalNumberOfFindings?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const findingsReportSummarySchema: Schema<FindingsReportSummary> = s.object<FindingsReportSummary>(
  {
    id: s.optional(s.string()),
    profilingGroupName: s.optional(s.string()),
    profileStartTime: s.optional(s.dateTime()),
    profileEndTime: s.optional(s.dateTime()),
    totalNumberOfFindings: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
