import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { frameMetricSchema, type FrameMetric } from "./frame-metric.js";

export type ProfilingGroupsFramesMetricsRequest = {
  /**
   * The details of the metrics that are used to request a time series of values. The metric
   * includes the name of the frame, the aggregation type to calculate the metric value for the
   * frame, and the thread states to use to get the count for the metric value of the frame.
   */
  frameMetrics?: FrameMetric[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const profilingGroupsFramesMetricsRequestSchema: Schema<ProfilingGroupsFramesMetricsRequest> =
  s.object<ProfilingGroupsFramesMetricsRequest>(
    {
      frameMetrics: s.optional(s.array(s.lazy(() => frameMetricSchema))),
    },
    { additionalProperties: s.json() },
  );
