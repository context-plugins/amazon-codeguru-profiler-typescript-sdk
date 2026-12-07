import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RemovePermissionResponse = {
  /**
   * The JSON-formatted resource-based policy on the profiling group after the specified permissions
   * were removed.
   */
  policy: string;
  /**
   * A universally unique identifier (UUID) for the revision of the resource-based policy after the
   * specified permissions were removed. The updated JSON-formatted policy is in the policy element
   * of the response.
   */
  revisionId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const removePermissionResponseSchema: Schema<RemovePermissionResponse> =
  s.object<RemovePermissionResponse>(
    {
      policy: s.string(),
      revisionId: s.string(),
    },
    { additionalProperties: s.json() },
  );
