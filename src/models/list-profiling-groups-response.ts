import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  profilingGroupDescriptionSchema,
  type ProfilingGroupDescription,
} from "./profiling-group-description.js";

export type ListProfilingGroupsResponse = {
  /**
   * A returned list of profiling group names. A list of the names is returned only if
   * includeDescription is false, otherwise a list of ProfilingGroupDescription objects is returned.
   */
  profilingGroupNames: string[];
  /**
   * A returned list ProfilingGroupDescription objects. A list of ProfilingGroupDescription objects
   * is returned only if includeDescription is true, otherwise a list of profiling group names is
   * returned.
   */
  profilingGroups?: ProfilingGroupDescription[];
  /**
   * The nextToken value to include in a future ListProfilingGroups request. When the results of a
   * ListProfilingGroups request exceed maxResults, this value can be used to retrieve the next page
   * of results. This value is null when there are no more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listProfilingGroupsResponseSchema: Schema<ListProfilingGroupsResponse> =
  s.object<ListProfilingGroupsResponse>(
    {
      profilingGroupNames: s.array(s.string()),
      profilingGroups: s.optional(s.array(s.lazy(() => profilingGroupDescriptionSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
