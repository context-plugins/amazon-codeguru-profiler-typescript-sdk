import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AggregatedProfileTime = {
  /**
   * The time that aggregation of posted agent profiles for a profiling group starts. The
   * aggregation profile contains profiles posted by the agent starting at this time for an
   * aggregation period specified by the period property of the AggregatedProfileTime object.
   * Specify start using the ISO 8601 format. For example, 2020-06-01T13:15:02.001Z represents 1
   * millisecond past June 1, 2020 1:15:02 PM UTC.
   */
  start?: Date;
  /**
   * The aggregation period. This indicates the period during which an aggregation profile collects
   * posted agent profiles for a profiling group. Use one of three valid durations that are
   * specified using the ISO 8601 format. P1D — 1 day PT1H — 1 hour PT5M — 5 minutes
   */
  period?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const aggregatedProfileTimeSchema: Schema<AggregatedProfileTime> = s.object<AggregatedProfileTime>(
  {
    start: s.optional(s.dateTime()),
    period: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
