import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Match = {
  /** The target frame that triggered a match. */
  targetFramesIndex?: number;
  /** The location in the profiling graph that contains a recommendation found during analysis. */
  frameAddress?: string;
  /** The value in the profile data that exceeded the recommendation threshold. */
  thresholdBreachValue?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const matchSchema: Schema<Match> = s.object<Match>(
  {
    targetFramesIndex: s.optional(s.int()),
    frameAddress: s.optional(s.string()),
    thresholdBreachValue: s.optional(s.float64()),
  },
  { additionalProperties: s.json() },
);
