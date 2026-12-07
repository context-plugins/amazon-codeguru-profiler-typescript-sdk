import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetPolicyResponse = {
  /** The JSON-formatted resource-based policy attached to the ProfilingGroup. */
  policy: string;
  /** A unique identifier for the current revision of the returned policy. */
  revisionId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getPolicyResponseSchema: Schema<GetPolicyResponse> = s.object<GetPolicyResponse>(
  {
    policy: s.string(),
    revisionId: s.string(),
  },
  { additionalProperties: s.json() },
);
