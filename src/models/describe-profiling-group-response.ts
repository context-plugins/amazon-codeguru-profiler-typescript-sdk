import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  profilingGroupDescriptionSchema,
  type ProfilingGroupDescription,
} from "./profiling-group-description.js";

export type DescribeProfilingGroupResponse = {
  profilingGroup: ProfilingGroupDescription;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeProfilingGroupResponseSchema: Schema<DescribeProfilingGroupResponse> =
  s.object<DescribeProfilingGroupResponse>(
    {
      profilingGroup: profilingGroupDescriptionSchema,
    },
    { additionalProperties: s.json() },
  );
