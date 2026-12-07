import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { frameMetricSchema, type FrameMetric } from "./frame-metric.js";

export type FrameMetricDatum = {
  frameMetric: FrameMetric;
  /** A list of values that are associated with a frame metric. */
  values: number[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const frameMetricDatumSchema: Schema<FrameMetricDatum> = s.object<FrameMetricDatum>(
  {
    frameMetric: frameMetricSchema,
    values: s.array(s.float64()),
  },
  { additionalProperties: s.json() },
);
