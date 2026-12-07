<!-- Generated file — do not edit; regenerated with the SDK. -->

# Internal — operations

Accessor: `client.internal` · Source: `src/resources/internal.ts` · 4 operations · Request and error types: namespace `Internal`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-codeguru-profiler`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getFindingsReportAccountSummary

- **Signature**: `getFindingsReportAccountSummary(request?: Internal.GetFindingsReportAccountSummaryRequest, options?: RequestOptions): ApiPromise<GetFindingsReportAccountSummaryResponse, Internal.GetFindingsReportAccountSummaryError>`
- **Wire**: `GET /internal/findingsReports`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetFindingsReportAccountSummaryResponse`
- **Error**: `AmazonCodeguruProfilerError` with `kind: "api"`, an instance of `Internal.GetFindingsReportAccountSummaryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Internal.GetFindingsReportAccountSummaryRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |
| `dailyReportsOnly` | `query` | `boolean` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetFindingsReportAccountSummaryResponse` | `getFindingsReportAccountSummaryResponseSchema` | `src/models/get-findings-report-account-summary-response.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getRecommendations

- **Signature**: `getRecommendations(request: Internal.GetRecommendationsRequest, options?: RequestOptions): ApiPromise<GetRecommendationsResponse, Internal.GetRecommendationsError>`
- **Wire**: `GET /internal/profilingGroups/{profilingGroupName}/recommendations`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetRecommendationsResponse`
- **Error**: `AmazonCodeguruProfilerError` with `kind: "api"`, an instance of `Internal.GetRecommendationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Internal.GetRecommendationsRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `profilingGroupName` | `path` | `string` | yes |
| `startTime` | `query` | `Date` (date-time) | yes |
| `endTime` | `query` | `Date` (date-time) | yes |
| `locale` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetRecommendationsResponse` | `getRecommendationsResponseSchema` | `src/models/get-recommendations-response.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listFindingsReports

- **Signature**: `listFindingsReports(request: Internal.ListFindingsReportsRequest, options?: RequestOptions): ApiPromise<ListFindingsReportsResponse, Internal.ListFindingsReportsError>`
- **Wire**: `GET /internal/profilingGroups/{profilingGroupName}/findingsReports`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListFindingsReportsResponse`
- **Error**: `AmazonCodeguruProfilerError` with `kind: "api"`, an instance of `Internal.ListFindingsReportsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Internal.ListFindingsReportsRequest` (6):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `profilingGroupName` | `path` | `string` | yes |
| `startTime` | `query` | `Date` (date-time) | yes |
| `endTime` | `query` | `Date` (date-time) | yes |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |
| `dailyReportsOnly` | `query` | `boolean` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListFindingsReportsResponse` | `listFindingsReportsResponseSchema` | `src/models/list-findings-reports-response.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### submitFeedback

- **Signature**: `submitFeedback(request: Internal.SubmitFeedbackRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Internal.SubmitFeedbackError>`
- **Wire**: `POST /internal/profilingGroups/{profilingGroupName}/anomalies/{anomalyInstanceId}/feedback`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonCodeguruProfilerError` with `kind: "api"`, an instance of `Internal.SubmitFeedbackError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Internal.SubmitFeedbackRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `profilingGroupName` | `path` | `string` | yes |
| `anomalyInstanceId` | `path` | `string` | yes |
| `body` | `body` | `InternalProfilingGroupsAnomaliesFeedbackRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `InternalProfilingGroupsAnomaliesFeedbackRequest` | `internalProfilingGroupsAnomaliesFeedbackRequestSchema` | `src/models/internal-profiling-groups-anomalies-feedback-request.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

