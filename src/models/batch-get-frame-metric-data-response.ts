import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { frameMetricDatumSchema, type FrameMetricDatum } from "./frame-metric-datum.js";
import { timestampStructureSchema, type TimestampStructure } from "./timestamp-structure.js";

export type BatchGetFrameMetricDataResponse = {
  /**
   * The start time of the time period for the returned time series values. This is specified using
   * the ISO 8601 format. For example, 2020-06-01T13:15:02.001Z represents 1 millisecond past June
   * 1, 2020 1:15:02 PM UTC.
   */
  startTime: Date;
  /**
   * The end time of the time period for the returned time series values. This is specified using
   * the ISO 8601 format. For example, 2020-06-01T13:15:02.001Z represents 1 millisecond past June
   * 1, 2020 1:15:02 PM UTC.
   */
  endTime: Date;
  /**
   * Resolution or granularity of the profile data used to generate the time series. This is the
   * value used to jump through time steps in a time series. There are 3 valid values. P1D — 1 day
   * PT1H — 1 hour PT5M — 5 minutes
   */
  resolution: string;
  /**
   * List of instances, or time steps, in the time series. For example, if the period is one day
   * (PT24H)), and the resolution is five minutes (PT5M), then there are 288 endTimes in the list
   * that are each five minutes appart.
   */
  endTimes: TimestampStructure[];
  /**
   * List of instances which remained unprocessed. This will create a missing time step in the list
   * of end times.
   */
  unprocessedEndTimes: Record<string, unknown>;
  /**
   * Details of the metrics to request a time series of values. The metric includes the name of the
   * frame, the aggregation type to calculate the metric value for the frame, and the thread states
   * to use to get the count for the metric value of the frame.
   */
  frameMetricData: FrameMetricDatum[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchGetFrameMetricDataResponseSchema: Schema<BatchGetFrameMetricDataResponse> =
  s.object<BatchGetFrameMetricDataResponse>(
    {
      startTime: s.dateTime(),
      endTime: s.dateTime(),
      resolution: s.string(),
      endTimes: s.array(s.lazy(() => timestampStructureSchema)),
      unprocessedEndTimes: s.record(s.string(), s.unknown()),
      frameMetricData: s.array(s.lazy(() => frameMetricDatumSchema)),
    },
    { additionalProperties: s.json() },
  );
