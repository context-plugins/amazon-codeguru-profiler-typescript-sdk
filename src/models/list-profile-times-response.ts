import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { profileTimeSchema, type ProfileTime } from "./profile-time.js";

export type ListProfileTimesResponse = {
  /**
   * The list of start times of the available profiles for the aggregation period in the specified
   * time range.
   */
  profileTimes: ProfileTime[];
  /**
   * The nextToken value to include in a future ListProfileTimes request. When the results of a
   * ListProfileTimes request exceed maxResults, this value can be used to retrieve the next page of
   * results. This value is null when there are no more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listProfileTimesResponseSchema: Schema<ListProfileTimesResponse> =
  s.object<ListProfileTimesResponse>(
    {
      profileTimes: s.array(s.lazy(() => profileTimeSchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
