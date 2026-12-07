import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { channelSchema, type Channel } from "./channel.js";

export type ProfilingGroupsNotificationConfigurationRequest = {
  /** One or 2 channels to report to when anomalies are detected. */
  channels: Channel[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const profilingGroupsNotificationConfigurationRequestSchema: Schema<ProfilingGroupsNotificationConfigurationRequest> =
  s.object<ProfilingGroupsNotificationConfigurationRequest>(
    {
      channels: s.array(s.lazy(() => channelSchema)),
    },
    { additionalProperties: s.json() },
  );
