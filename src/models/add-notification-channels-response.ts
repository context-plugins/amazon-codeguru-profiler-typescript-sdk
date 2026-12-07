import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  notificationConfigurationSchema,
  type NotificationConfiguration,
} from "./notification-configuration.js";

export type AddNotificationChannelsResponse = {
  notificationConfiguration?: NotificationConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const addNotificationChannelsResponseSchema: Schema<AddNotificationChannelsResponse> =
  s.object<AddNotificationChannelsResponse>(
    {
      notificationConfiguration: s.optional(s.lazy(() => notificationConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
