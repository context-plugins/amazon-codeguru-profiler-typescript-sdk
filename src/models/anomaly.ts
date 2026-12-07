import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { anomalyInstanceSchema, type AnomalyInstance } from "./anomaly-instance.js";
import { metricSchema, type Metric } from "./metric.js";

export type Anomaly = {
  metric: Metric;
  /** The reason for which metric was flagged as anomalous. */
  reason: string;
  /** A list of the instances of the detected anomalies during the requested period. */
  instances: AnomalyInstance[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const anomalySchema: Schema<Anomaly> = s.object<Anomaly>(
  {
    metric: metricSchema,
    reason: s.string(),
    instances: s.array(s.lazy(() => anomalyInstanceSchema)),
  },
  { additionalProperties: s.json() },
);
