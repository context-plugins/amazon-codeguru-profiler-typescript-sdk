import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { matchSchema, type Match } from "./match.js";
import { patternSchema, type Pattern } from "./pattern.js";

export type Recommendation = {
  /** How many different places in the profile graph triggered a match. */
  allMatchesCount: number;
  /** How much of the total sample count is potentially affected. */
  allMatchesSum: number;
  pattern: Pattern;
  /** List of the matches with most impact. */
  topMatches: Match[];
  /**
   * The start time of the profile that was used by this analysis. This is specified using the ISO
   * 8601 format. For example, 2020-06-01T13:15:02.001Z represents 1 millisecond past June 1, 2020
   * 1:15:02 PM UTC.
   */
  startTime: Date;
  /**
   * End time of the profile that was used by this analysis. This is specified using the ISO 8601
   * format. For example, 2020-06-01T13:15:02.001Z represents 1 millisecond past June 1, 2020
   * 1:15:02 PM UTC.
   */
  endTime: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const recommendationSchema: Schema<Recommendation> = s.object<Recommendation>(
  {
    allMatchesCount: s.int(),
    allMatchesSum: s.float64(),
    pattern: patternSchema,
    topMatches: s.array(s.lazy(() => matchSchema)),
    startTime: s.dateTime(),
    endTime: s.dateTime(),
  },
  { additionalProperties: s.json() },
);
