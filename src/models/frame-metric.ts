import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FrameMetric = {
  /**
   * Name of the method common across the multiple occurrences of a frame in an application profile.
   */
  frameName: string;
  /**
   * A type of aggregation that specifies how a metric for a frame is analyzed. The supported value
   * AggregatedRelativeTotalTime is an aggregation of the metric value for one frame that is
   * calculated across the occurrences of all frames in a profile.
   */
  type: string;
  /**
   * List of application runtime thread states used to get the counts for a frame a derive a metric
   * value.
   */
  threadStates: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const frameMetricSchema: Schema<FrameMetric> = s.object<FrameMetric>(
  {
    frameName: s.string(),
    type: s.string(),
    threadStates: s.array(s.string()),
  },
  { additionalProperties: s.json() },
);
