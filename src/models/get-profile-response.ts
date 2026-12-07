import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetProfileResponse = {
  /** Information about the profile. */
  profile: string;
  /**
   * The content type of the profile in the payload. It is either application/json or the default
   * application/x-amzn-ion.
   */
  contentType: string;
  /** The content encoding of the profile. */
  contentEncoding?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getProfileResponseSchema: Schema<GetProfileResponse> = s.object<GetProfileResponse>(
  {
    profile: s.string(),
    contentType: s.string(),
    contentEncoding: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
