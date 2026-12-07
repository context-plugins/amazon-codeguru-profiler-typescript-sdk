import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { channelSchema, type Channel } from "./channel.js";

export type NotificationConfiguration = {
  /**
   * List of up to two channels to be used for sending notifications for events detected from the
   * application profile.
   */
  channels?: Channel[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const notificationConfigurationSchema: Schema<NotificationConfiguration> =
  s.object<NotificationConfiguration>(
    {
      channels: s.optional(s.array(s.lazy(() => channelSchema))),
    },
    { additionalProperties: s.json() },
  );
