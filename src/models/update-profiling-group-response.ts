import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  profilingGroupDescriptionSchema,
  type ProfilingGroupDescription,
} from "./profiling-group-description.js";

export type UpdateProfilingGroupResponse = {
  profilingGroup: ProfilingGroupDescription;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateProfilingGroupResponseSchema: Schema<UpdateProfilingGroupResponse> =
  s.object<UpdateProfilingGroupResponse>(
    {
      profilingGroup: profilingGroupDescriptionSchema,
    },
    { additionalProperties: s.json() },
  );
