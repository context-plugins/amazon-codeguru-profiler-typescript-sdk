import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UserFeedback = {
  /**
   * Optional Positive or Negative feedback submitted by the user about whether the recommendation
   * is useful or not.
   */
  type: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const userFeedbackSchema: Schema<UserFeedback> = s.object<UserFeedback>(
  {
    type: s.string(),
  },
  { additionalProperties: s.json() },
);
