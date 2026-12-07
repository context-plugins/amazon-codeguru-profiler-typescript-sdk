import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Metric = {
  /** The name of the method that appears as a frame in any stack in a profile. */
  frameName: string;
  /**
   * A type that specifies how a metric for a frame is analyzed. The supported value
   * AggregatedRelativeTotalTime is an aggregation of the metric value for one frame that is
   * calculated across the occurences of all frames in a profile.
   */
  type: string;
  /**
   * The list of application runtime thread states that is used to calculate the metric value for
   * the frame.
   */
  threadStates: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const metricSchema: Schema<Metric> = s.object<Metric>(
  {
    frameName: s.string(),
    type: s.string(),
    threadStates: s.array(s.string()),
  },
  { additionalProperties: s.json() },
);
