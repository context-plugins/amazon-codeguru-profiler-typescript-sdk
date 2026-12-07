import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Channel = {
  /**
   * Unique identifier for each Channel in the notification configuration of a Profiling Group. A
   * random UUID for channelId is used when adding a channel to the notification configuration if
   * not specified in the request.
   */
  id?: string;
  /**
   * Unique arn of the resource to be used for notifications. We support a valid SNS topic arn as a
   * channel uri.
   */
  uri: string;
  /**
   * List of publishers for different type of events that may be detected in an application from the
   * profile. Anomaly detection is the only event publisher in Profiler.
   */
  eventPublishers: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const channelSchema: Schema<Channel> = s.object<Channel>(
  {
    id: s.optional(s.string()),
    uri: s.string(),
    eventPublishers: s.array(s.string()),
  },
  { additionalProperties: s.json() },
);
