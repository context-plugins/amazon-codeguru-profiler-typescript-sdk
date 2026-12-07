import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { findingsReportSummarySchema, type FindingsReportSummary } from "./findings-report-summary.js";

export type GetFindingsReportAccountSummaryResponse = {
  /**
   * The return list of FindingsReportSummary objects taht contain summaries of analysis results for
   * all profiling groups in your AWS account.
   */
  reportSummaries: FindingsReportSummary[];
  /**
   * The nextToken value to include in a future GetFindingsReportAccountSummary request. When the
   * results of a GetFindingsReportAccountSummary request exceed maxResults, this value can be used
   * to retrieve the next page of results. This value is null when there are no more results to
   * return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getFindingsReportAccountSummaryResponseSchema: Schema<GetFindingsReportAccountSummaryResponse> =
  s.object<GetFindingsReportAccountSummaryResponse>(
    {
      reportSummaries: s.array(s.lazy(() => findingsReportSummarySchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
