import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { anomalySchema, type Anomaly } from "./anomaly.js";
import { recommendationSchema, type Recommendation } from "./recommendation.js";

export type GetRecommendationsResponse = {
  /** The name of the profiling group the analysis data is about. */
  profilingGroupName: string;
  /**
   * The start time of the profile the analysis data is about. This is specified using the ISO 8601
   * format. For example, 2020-06-01T13:15:02.001Z represents 1 millisecond past June 1, 2020
   * 1:15:02 PM UTC.
   */
  profileStartTime: Date;
  /**
   * The end time of the profile the analysis data is about. This is specified using the ISO 8601
   * format. For example, 2020-06-01T13:15:02.001Z represents 1 millisecond past June 1, 2020
   * 1:15:02 PM UTC.
   */
  profileEndTime: Date;
  /** The list of recommendations that the analysis found for this profile. */
  recommendations: Recommendation[];
  /** The list of anomalies that the analysis has found for this profile. */
  anomalies: Anomaly[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getRecommendationsResponseSchema: Schema<GetRecommendationsResponse> =
  s.object<GetRecommendationsResponse>(
    {
      profilingGroupName: s.string(),
      profileStartTime: s.dateTime(),
      profileEndTime: s.dateTime(),
      recommendations: s.array(s.lazy(() => recommendationSchema)),
      anomalies: s.array(s.lazy(() => anomalySchema)),
    },
    { additionalProperties: s.json() },
  );
