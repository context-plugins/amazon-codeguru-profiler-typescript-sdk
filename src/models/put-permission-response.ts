import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PutPermissionResponse = {
  /**
   * The JSON-formatted resource-based policy on the profiling group that includes the added
   * permissions.
   */
  policy: string;
  /**
   * A universally unique identifier (UUID) for the revision of the resource-based policy that
   * includes the added permissions. The JSON-formatted policy is in the policy element of the
   * response.
   */
  revisionId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putPermissionResponseSchema: Schema<PutPermissionResponse> = s.object<PutPermissionResponse>(
  {
    policy: s.string(),
    revisionId: s.string(),
  },
  { additionalProperties: s.json() },
);
