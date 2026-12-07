import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  getFindingsReportAccountSummaryResponseSchema,
  type GetFindingsReportAccountSummaryResponse,
} from "../models/get-findings-report-account-summary-response.js";
import {
  getRecommendationsResponseSchema,
  type GetRecommendationsResponse,
} from "../models/get-recommendations-response.js";
import {
  internalProfilingGroupsAnomaliesFeedbackRequestSchema,
  type InternalProfilingGroupsAnomaliesFeedbackRequest,
} from "../models/internal-profiling-groups-anomalies-feedback-request.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listFindingsReportsResponseSchema,
  type ListFindingsReportsResponse,
} from "../models/list-findings-reports-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Internal {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get Findings Report Account Summary
   *
   * @remarks
   * Returns a list of FindingsReportSummary objects that contain analysis results for all profiling
   * groups in your AWS account.
   *
   * @returns Success
   *
   * @throws {@link Internal.GetFindingsReportAccountSummaryError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodeguruProfilerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getFindingsReportAccountSummary(
    request: Internal.GetFindingsReportAccountSummaryRequest = {},
    options?: RequestOptions,
  ): ApiPromise<GetFindingsReportAccountSummaryResponse, Internal.GetFindingsReportAccountSummaryError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/internal/findingsReports"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "dailyReportsOnly", value: request.dailyReportsOnly, schema: s.optional(s.boolean()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getFindingsReportAccountSummaryResponseSchema },
        errorFactory: Internal.GetFindingsReportAccountSummaryError,
      },
      options,
    );
  }

  /**
   * Get Recommendations
   *
   * @remarks
   * Returns a list of Recommendation objects that contain recommendations for a profiling group for
   * a given time period. A list of Anomaly objects that contains details about anomalies detected
   * in the profiling group for the same time period is also returned.
   *
   * @returns Success
   *
   * @throws {@link Internal.GetRecommendationsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodeguruProfilerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getRecommendations(
    request: Internal.GetRecommendationsRequest,
    options?: RequestOptions,
  ): ApiPromise<GetRecommendationsResponse, Internal.GetRecommendationsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/internal/profilingGroups/{profilingGroupName}/recommendations"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "profilingGroupName", value: request.profilingGroupName, schema: s.string() }],
        query: [
          { name: "startTime", value: request.startTime, schema: s.dateTime() },
          { name: "endTime", value: request.endTime, schema: s.dateTime() },
          { name: "locale", value: request.locale, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getRecommendationsResponseSchema },
        errorFactory: Internal.GetRecommendationsError,
      },
      options,
    );
  }

  /**
   * List Findings Reports
   *
   * @remarks
   * List the available reports for a given profiling group and time range.
   *
   * @returns Success
   *
   * @throws {@link Internal.ListFindingsReportsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodeguruProfilerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listFindingsReports(
    request: Internal.ListFindingsReportsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListFindingsReportsResponse, Internal.ListFindingsReportsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/internal/profilingGroups/{profilingGroupName}/findingsReports"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "profilingGroupName", value: request.profilingGroupName, schema: s.string() }],
        query: [
          { name: "startTime", value: request.startTime, schema: s.dateTime() },
          { name: "endTime", value: request.endTime, schema: s.dateTime() },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "dailyReportsOnly", value: request.dailyReportsOnly, schema: s.optional(s.boolean()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listFindingsReportsResponseSchema },
        errorFactory: Internal.ListFindingsReportsError,
      },
      options,
    );
  }

  /**
   * Submit Feedback
   *
   * @remarks
   * Sends feedback to CodeGuru Profiler about whether the anomaly detected by the analysis is
   * useful or not.
   *
   * @returns Success
   *
   * @throws {@link Internal.SubmitFeedbackError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonCodeguruProfilerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  submitFeedback(
    request: Internal.SubmitFeedbackRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Internal.SubmitFeedbackError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/internal/profilingGroups/{profilingGroupName}/anomalies/{anomalyInstanceId}/feedback",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "profilingGroupName", value: request.profilingGroupName, schema: s.string() },
          { name: "anomalyInstanceId", value: request.anomalyInstanceId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => internalProfilingGroupsAnomaliesFeedbackRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Internal.SubmitFeedbackError,
      },
      options,
    );
  }
}

export namespace Internal {
  export type GetFindingsReportAccountSummaryRequest = {
    /**
     * The nextToken value returned from a previous paginated GetFindingsReportAccountSummary
     * request where maxResults was used and the results exceeded the value of that parameter.
     * Pagination continues from the end of the previous results that returned the nextToken value.
     * This token should be treated as an opaque identifier that is only used to retrieve the next
     * items in a list and not for other programmatic purposes.
     */
    nextToken?: string;
    /**
     * The maximum number of results returned by GetFindingsReportAccountSummary in paginated
     * output. When this parameter is used, GetFindingsReportAccountSummary only returns maxResults
     * results in a single page along with a nextToken response element. The remaining results of
     * the initial request can be seen by sending another GetFindingsReportAccountSummary request
     * with the returned nextToken value.
     */
    maxResults?: number;
    /**
     * A Boolean value indicating whether to only return reports from daily profiles. If set to
     * True, only analysis data from daily profiles is returned. If set to False, analysis data is
     * returned from smaller time windows (for example, one hour).
     */
    dailyReportsOnly?: boolean;
  };

  export class GetFindingsReportAccountSummaryError extends ApiError {
    declare readonly payload:
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetFindingsReportAccountSummaryError> = [
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type GetRecommendationsRequest = {
    /** The name of the profiling group to get analysis data about. */
    profilingGroupName: string;
    /**
     * The end time of the profile to get analysis data about. You must specify startTime and
     * endTime. This is specified using the ISO 8601 format. For example, 2020-06-01T13:15:02.001Z
     * represents 1 millisecond past June 1, 2020 1:15:02 PM UTC.
     */
    startTime: Date;
    /**
     * The start time of the profile to get analysis data about. You must specify startTime and
     * endTime. This is specified using the ISO 8601 format. For example, 2020-06-01T13:15:02.001Z
     * represents 1 millisecond past June 1, 2020 1:15:02 PM UTC.
     */
    endTime: Date;
    /**
     * The language used to provide analysis. Specify using a string that is one of the following
     * BCP 47 language codes. de-DE - German, Germany en-GB - English, United Kingdom en-US -
     * English, United States es-ES - Spanish, Spain fr-FR - French, France it-IT - Italian, Italy
     * ja-JP - Japanese, Japan ko-KR - Korean, Republic of Korea pt-BR - Portugese, Brazil zh-CN -
     * Chinese, China zh-TW - Chinese, Taiwan
     */
    locale?: string;
  };

  export class GetRecommendationsError extends ApiError {
    declare readonly payload:
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetRecommendationsError> = [
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListFindingsReportsRequest = {
    /** The name of the profiling group from which to search for analysis data. */
    profilingGroupName: string;
    /**
     * The start time of the profile to get analysis data about. You must specify startTime and
     * endTime. This is specified using the ISO 8601 format. For example, 2020-06-01T13:15:02.001Z
     * represents 1 millisecond past June 1, 2020 1:15:02 PM UTC.
     */
    startTime: Date;
    /**
     * The end time of the profile to get analysis data about. You must specify startTime and
     * endTime. This is specified using the ISO 8601 format. For example, 2020-06-01T13:15:02.001Z
     * represents 1 millisecond past June 1, 2020 1:15:02 PM UTC.
     */
    endTime: Date;
    /**
     * The nextToken value returned from a previous paginated ListFindingsReportsRequest request
     * where maxResults was used and the results exceeded the value of that parameter. Pagination
     * continues from the end of the previous results that returned the nextToken value. This token
     * should be treated as an opaque identifier that is only used to retrieve the next items in a
     * list and not for other programmatic purposes.
     */
    nextToken?: string;
    /**
     * The maximum number of report results returned by ListFindingsReports in paginated output.
     * When this parameter is used, ListFindingsReports only returns maxResults results in a single
     * page along with a nextToken response element. The remaining results of the initial request
     * can be seen by sending another ListFindingsReports request with the returned nextToken value.
     */
    maxResults?: number;
    /**
     * A Boolean value indicating whether to only return reports from daily profiles. If set to
     * True, only analysis data from daily profiles is returned. If set to False, analysis data is
     * returned from smaller time windows (for example, one hour).
     */
    dailyReportsOnly?: boolean;
  };

  export class ListFindingsReportsError extends ApiError {
    declare readonly payload:
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListFindingsReportsError> = [
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type SubmitFeedbackRequest = {
    /** The name of the profiling group that is associated with the analysis data. */
    profilingGroupName: string;
    /**
     * The universally unique identifier (UUID) of the AnomalyInstance object that is included in
     * the analysis data.
     */
    anomalyInstanceId: string;
    body?: InternalProfilingGroupsAnomaliesFeedbackRequest;
  };

  export class SubmitFeedbackError extends ApiError {
    declare readonly payload:
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<SubmitFeedbackError> = [
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }
}
