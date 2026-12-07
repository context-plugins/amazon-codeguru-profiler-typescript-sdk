import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  notificationConfigurationSchema,
  type NotificationConfiguration,
} from "./notification-configuration.js";

export type GetNotificationConfigurationResponse = {
  notificationConfiguration: NotificationConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getNotificationConfigurationResponseSchema: Schema<GetNotificationConfigurationResponse> =
  s.object<GetNotificationConfigurationResponse>(
    {
      notificationConfiguration: notificationConfigurationSchema,
    },
    { additionalProperties: s.json() },
  );
