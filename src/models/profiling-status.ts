import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { aggregatedProfileTimeSchema, type AggregatedProfileTime } from "./aggregated-profile-time.js";

export type ProfilingStatus = {
  /**
   * The date and time when the most recent profile was received. Specify using the ISO 8601 format.
   * For example, 2020-06-01T13:15:02.001Z represents 1 millisecond past June 1, 2020 1:15:02 PM
   * UTC.
   */
  latestAgentProfileReportedAt?: Date;
  latestAggregatedProfile?: AggregatedProfileTime;
  /**
   * The date and time when the profiling agent most recently pinged back. Specify using the ISO
   * 8601 format. For example, 2020-06-01T13:15:02.001Z represents 1 millisecond past June 1, 2020
   * 1:15:02 PM UTC.
   */
  latestAgentOrchestratedAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const profilingStatusSchema: Schema<ProfilingStatus> = s.object<ProfilingStatus>(
  {
    latestAgentProfileReportedAt: s.optional(s.dateTime()),
    latestAggregatedProfile: s.optional(s.lazy(() => aggregatedProfileTimeSchema)),
    latestAgentOrchestratedAt: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
