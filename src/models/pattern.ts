import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Pattern = {
  /** The universally unique identifier (UUID) of this pattern. */
  id?: string;
  /** The name for this pattern. */
  name?: string;
  /**
   * The description of the recommendation. This explains a potential inefficiency in a profiled
   * application.
   */
  description?: string;
  /** A string that contains the steps recommended to address the potential inefficiency. */
  resolutionSteps?: string;
  /**
   * A list of frame names that were searched during the analysis that generated a recommendation.
   */
  targetFrames?: string[][];
  /**
   * The percentage of time an application spends in one method that triggers a recommendation. The
   * percentage of time is the same as the percentage of the total gathered sample counts during
   * analysis.
   */
  thresholdPercent?: number;
  /** A list of the different counters used to determine if there is a match. */
  countersToAggregate?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const patternSchema: Schema<Pattern> = s.object<Pattern>(
  {
    id: s.optional(s.string()),
    name: s.optional(s.string()),
    description: s.optional(s.string()),
    resolutionSteps: s.optional(s.string()),
    targetFrames: s.optional(s.array(s.array(s.string()))),
    thresholdPercent: s.optional(s.float64()),
    countersToAggregate: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
