import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { findingsReportSummarySchema, type FindingsReportSummary } from "./findings-report-summary.js";

export type ListFindingsReportsResponse = {
  /** The list of analysis results summaries. */
  findingsReportSummaries: FindingsReportSummary[];
  /**
   * The nextToken value to include in a future ListFindingsReports request. When the results of a
   * ListFindingsReports request exceed maxResults, this value can be used to retrieve the next page
   * of results. This value is null when there are no more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listFindingsReportsResponseSchema: Schema<ListFindingsReportsResponse> =
  s.object<ListFindingsReportsResponse>(
    {
      findingsReportSummaries: s.array(s.lazy(() => findingsReportSummarySchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
