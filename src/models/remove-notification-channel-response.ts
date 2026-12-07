import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  notificationConfigurationSchema,
  type NotificationConfiguration,
} from "./notification-configuration.js";

export type RemoveNotificationChannelResponse = {
  notificationConfiguration?: NotificationConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const removeNotificationChannelResponseSchema: Schema<RemoveNotificationChannelResponse> =
  s.object<RemoveNotificationChannelResponse>(
    {
      notificationConfiguration: s.optional(s.lazy(() => notificationConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
