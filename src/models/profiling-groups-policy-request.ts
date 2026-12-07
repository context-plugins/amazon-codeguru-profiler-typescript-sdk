import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ProfilingGroupsPolicyRequest = {
  /**
   * A list ARNs for the roles and users you want to grant access to the profiling group. Wildcards
   * are not are supported in the ARNs.
   */
  principals: string[];
  /**
   * A universally unique identifier (UUID) for the revision of the policy you are adding to the
   * profiling group. Do not specify this when you add permissions to a profiling group for the
   * first time. If a policy already exists on the profiling group, you must specify the revisionId.
   */
  revisionId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const profilingGroupsPolicyRequestSchema: Schema<ProfilingGroupsPolicyRequest> =
  s.object<ProfilingGroupsPolicyRequest>(
    {
      principals: s.array(s.string()),
      revisionId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
