<!-- Generated file — do not edit; regenerated with the SDK. -->

# ProfilingGroups — operations

Accessor: `client.profilingGroups` · Source: `src/resources/profiling-groups.ts` · 16 operations · Request and error types: namespace `ProfilingGroups`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-codeguru-profiler`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### addNotificationChannels

- **Signature**: `addNotificationChannels(request: ProfilingGroups.AddNotificationChannelsRequest, options?: RequestOptions): ApiPromise<AddNotificationChannelsResponse, ProfilingGroups.AddNotificationChannelsError>`
- **Wire**: `POST /profilingGroups/{profilingGroupName}/notificationConfiguration`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AddNotificationChannelsResponse`
- **Error**: `AmazonCodeguruProfilerError` with `kind: "api"`, an instance of `ProfilingGroups.AddNotificationChannelsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ProfilingGroups.AddNotificationChannelsRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `profilingGroupName` | `path` | `string` | yes |
| `body` | `body` | `ProfilingGroupsNotificationConfigurationRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ProfilingGroupsNotificationConfigurationRequest` | `profilingGroupsNotificationConfigurationRequestSchema` | `src/models/profiling-groups-notification-configuration-request.ts` |
| `AddNotificationChannelsResponse` | `addNotificationChannelsResponseSchema` | `src/models/add-notification-channels-response.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### batchGetFrameMetricData

- **Signature**: `batchGetFrameMetricData(request: ProfilingGroups.BatchGetFrameMetricDataRequest, options?: RequestOptions): ApiPromise<BatchGetFrameMetricDataResponse, ProfilingGroups.BatchGetFrameMetricDataError>`
- **Wire**: `POST /profilingGroups/{profilingGroupName}/frames/-/metrics`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `BatchGetFrameMetricDataResponse`
- **Error**: `AmazonCodeguruProfilerError` with `kind: "api"`, an instance of `ProfilingGroups.BatchGetFrameMetricDataError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ProfilingGroups.BatchGetFrameMetricDataRequest` (6):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `profilingGroupName` | `path` | `string` | yes |
| `startTime` | `query` | `Date` (date-time) | no |
| `endTime` | `query` | `Date` (date-time) | no |
| `period` | `query` | `string` | no |
| `targetResolution` | `query` | `string` | no |
| `body` | `body` | `ProfilingGroupsFramesMetricsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ProfilingGroupsFramesMetricsRequest` | `profilingGroupsFramesMetricsRequestSchema` | `src/models/profiling-groups-frames-metrics-request.ts` |
| `BatchGetFrameMetricDataResponse` | `batchGetFrameMetricDataResponseSchema` | `src/models/batch-get-frame-metric-data-response.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### configureAgent

- **Signature**: `configureAgent(request: ProfilingGroups.ConfigureAgentRequest, options?: RequestOptions): ApiPromise<ConfigureAgentResponse, ProfilingGroups.ConfigureAgentError>`
- **Wire**: `POST /profilingGroups/{profilingGroupName}/configureAgent`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ConfigureAgentResponse`
- **Error**: `AmazonCodeguruProfilerError` with `kind: "api"`, an instance of `ProfilingGroups.ConfigureAgentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ProfilingGroups.ConfigureAgentRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `profilingGroupName` | `path` | `string` | yes |
| `body` | `body` | `ProfilingGroupsConfigureAgentRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ProfilingGroupsConfigureAgentRequest` | `profilingGroupsConfigureAgentRequestSchema` | `src/models/profiling-groups-configure-agent-request.ts` |
| `ConfigureAgentResponse` | `configureAgentResponseSchema` | `src/models/configure-agent-response.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### createProfilingGroup

- **Signature**: `createProfilingGroup(request: ProfilingGroups.CreateProfilingGroupRequest, options?: RequestOptions): ApiPromise<CreateProfilingGroupResponse, ProfilingGroups.CreateProfilingGroupError>`
- **Wire**: `POST /profilingGroups`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateProfilingGroupResponse`
- **Error**: `AmazonCodeguruProfilerError` with `kind: "api"`, an instance of `ProfilingGroups.CreateProfilingGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ProfilingGroups.CreateProfilingGroupRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `clientToken` | `query` | `string` | yes |
| `body` | `body` | `ProfilingGroupsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ProfilingGroupsRequest` | `profilingGroupsRequestSchema` | `src/models/profiling-groups-request.ts` |
| `CreateProfilingGroupResponse` | `createProfilingGroupResponseSchema` | `src/models/create-profiling-group-response.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### deleteProfilingGroup

- **Signature**: `deleteProfilingGroup(request: ProfilingGroups.DeleteProfilingGroupRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, ProfilingGroups.DeleteProfilingGroupError>`
- **Wire**: `DELETE /profilingGroups/{profilingGroupName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonCodeguruProfilerError` with `kind: "api"`, an instance of `ProfilingGroups.DeleteProfilingGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ProfilingGroups.DeleteProfilingGroupRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `profilingGroupName` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### describeProfilingGroup

- **Signature**: `describeProfilingGroup(request: ProfilingGroups.DescribeProfilingGroupRequest, options?: RequestOptions): ApiPromise<DescribeProfilingGroupResponse, ProfilingGroups.DescribeProfilingGroupError>`
- **Wire**: `GET /profilingGroups/{profilingGroupName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeProfilingGroupResponse`
- **Error**: `AmazonCodeguruProfilerError` with `kind: "api"`, an instance of `ProfilingGroups.DescribeProfilingGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ProfilingGroups.DescribeProfilingGroupRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `profilingGroupName` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeProfilingGroupResponse` | `describeProfilingGroupResponseSchema` | `src/models/describe-profiling-group-response.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getNotificationConfiguration

- **Signature**: `getNotificationConfiguration(request: ProfilingGroups.GetNotificationConfigurationRequest, options?: RequestOptions): ApiPromise<GetNotificationConfigurationResponse, ProfilingGroups.GetNotificationConfigurationError>`
- **Wire**: `GET /profilingGroups/{profilingGroupName}/notificationConfiguration`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetNotificationConfigurationResponse`
- **Error**: `AmazonCodeguruProfilerError` with `kind: "api"`, an instance of `ProfilingGroups.GetNotificationConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ProfilingGroups.GetNotificationConfigurationRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `profilingGroupName` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetNotificationConfigurationResponse` | `getNotificationConfigurationResponseSchema` | `src/models/get-notification-configuration-response.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getPolicy

- **Signature**: `getPolicy(request: ProfilingGroups.GetPolicyRequest, options?: RequestOptions): ApiPromise<GetPolicyResponse, ProfilingGroups.GetPolicyError>`
- **Wire**: `GET /profilingGroups/{profilingGroupName}/policy`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetPolicyResponse`
- **Error**: `AmazonCodeguruProfilerError` with `kind: "api"`, an instance of `ProfilingGroups.GetPolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ProfilingGroups.GetPolicyRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `profilingGroupName` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetPolicyResponse` | `getPolicyResponseSchema` | `src/models/get-policy-response.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### getProfile

- **Signature**: `getProfile(request: ProfilingGroups.GetProfileRequest, options?: RequestOptions): ApiPromise<GetProfileResponse, ProfilingGroups.GetProfileError>`
- **Wire**: `GET /profilingGroups/{profilingGroupName}/profile`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetProfileResponse`
- **Error**: `AmazonCodeguruProfilerError` with `kind: "api"`, an instance of `ProfilingGroups.GetProfileError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ProfilingGroups.GetProfileRequest` (6):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `profilingGroupName` | `path` | — | `string` | yes |
| `startTime` | `query` | — | `Date` (date-time) | no |
| `period` | `query` | — | `string` | no |
| `endTime` | `query` | — | `Date` (date-time) | no |
| `maxDepth` | `query` | — | `number` | no |
| `accept` | `header` | `Accept` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetProfileResponse` | `getProfileResponseSchema` | `src/models/get-profile-response.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listProfileTimes

- **Signature**: `listProfileTimes(request: ProfilingGroups.ListProfileTimesRequest, options?: RequestOptions): ApiPromise<ListProfileTimesResponse, ProfilingGroups.ListProfileTimesError>`
- **Wire**: `GET /profilingGroups/{profilingGroupName}/profileTimes`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListProfileTimesResponse`
- **Error**: `AmazonCodeguruProfilerError` with `kind: "api"`, an instance of `ProfilingGroups.ListProfileTimesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ProfilingGroups.ListProfileTimesRequest` (7):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `profilingGroupName` | `path` | `string` | yes |
| `startTime` | `query` | `Date` (date-time) | yes |
| `endTime` | `query` | `Date` (date-time) | yes |
| `period` | `query` | `string` | yes |
| `orderBy` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListProfileTimesResponse` | `listProfileTimesResponseSchema` | `src/models/list-profile-times-response.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listProfilingGroups

- **Signature**: `listProfilingGroups(request?: ProfilingGroups.ListProfilingGroupsRequest, options?: RequestOptions): ApiPromise<ListProfilingGroupsResponse, ProfilingGroups.ListProfilingGroupsError>`
- **Wire**: `GET /profilingGroups`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListProfilingGroupsResponse`
- **Error**: `AmazonCodeguruProfilerError` with `kind: "api"`, an instance of `ProfilingGroups.ListProfilingGroupsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ProfilingGroups.ListProfilingGroupsRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |
| `includeDescription` | `query` | `boolean` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListProfilingGroupsResponse` | `listProfilingGroupsResponseSchema` | `src/models/list-profiling-groups-response.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### postAgentProfile

- **Signature**: `postAgentProfile(request: ProfilingGroups.PostAgentProfileRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, ProfilingGroups.PostAgentProfileError>`
- **Wire**: `POST /profilingGroups/{profilingGroupName}/agentProfile`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field, a bare top-level JSON string. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonCodeguruProfilerError` with `kind: "api"`, an instance of `ProfilingGroups.PostAgentProfileError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ProfilingGroups.PostAgentProfileRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `profilingGroupName` | `path` | `string` | yes |
| `profileToken` | `query` | `string` | no |
| `body` | `body` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### putPermission

- **Signature**: `putPermission(request: ProfilingGroups.PutPermissionRequest, options?: RequestOptions): ApiPromise<PutPermissionResponse, ProfilingGroups.PutPermissionError>`
- **Wire**: `PUT /profilingGroups/{profilingGroupName}/policy/{actionGroup}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `PutPermissionResponse`
- **Error**: `AmazonCodeguruProfilerError` with `kind: "api"`, an instance of `ProfilingGroups.PutPermissionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ProfilingGroups.PutPermissionRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `profilingGroupName` | `path` | `string` | yes |
| `actionGroup` | `path` | `string` | yes |
| `body` | `body` | `ProfilingGroupsPolicyRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ProfilingGroupsPolicyRequest` | `profilingGroupsPolicyRequestSchema` | `src/models/profiling-groups-policy-request.ts` |
| `PutPermissionResponse` | `putPermissionResponseSchema` | `src/models/put-permission-response.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### removeNotificationChannel

- **Signature**: `removeNotificationChannel(request: ProfilingGroups.RemoveNotificationChannelRequest, options?: RequestOptions): ApiPromise<RemoveNotificationChannelResponse, ProfilingGroups.RemoveNotificationChannelError>`
- **Wire**: `DELETE /profilingGroups/{profilingGroupName}/notificationConfiguration/{channelId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `RemoveNotificationChannelResponse`
- **Error**: `AmazonCodeguruProfilerError` with `kind: "api"`, an instance of `ProfilingGroups.RemoveNotificationChannelError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ProfilingGroups.RemoveNotificationChannelRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `profilingGroupName` | `path` | `string` | yes |
| `channelId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `RemoveNotificationChannelResponse` | `removeNotificationChannelResponseSchema` | `src/models/remove-notification-channel-response.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### removePermission

- **Signature**: `removePermission(request: ProfilingGroups.RemovePermissionRequest, options?: RequestOptions): ApiPromise<RemovePermissionResponse, ProfilingGroups.RemovePermissionError>`
- **Wire**: `DELETE /profilingGroups/{profilingGroupName}/policy/{actionGroup}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `RemovePermissionResponse`
- **Error**: `AmazonCodeguruProfilerError` with `kind: "api"`, an instance of `ProfilingGroups.RemovePermissionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ProfilingGroups.RemovePermissionRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `profilingGroupName` | `path` | `string` | yes |
| `actionGroup` | `path` | `string` | yes |
| `revisionId` | `query` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `RemovePermissionResponse` | `removePermissionResponseSchema` | `src/models/remove-permission-response.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### updateProfilingGroup

- **Signature**: `updateProfilingGroup(request: ProfilingGroups.UpdateProfilingGroupRequest, options?: RequestOptions): ApiPromise<UpdateProfilingGroupResponse, ProfilingGroups.UpdateProfilingGroupError>`
- **Wire**: `PUT /profilingGroups/{profilingGroupName}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateProfilingGroupResponse`
- **Error**: `AmazonCodeguruProfilerError` with `kind: "api"`, an instance of `ProfilingGroups.UpdateProfilingGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ProfilingGroups.UpdateProfilingGroupRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `profilingGroupName` | `path` | `string` | yes |
| `body` | `body` | `ProfilingGroupsRequestUpdateProfilingGroup` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ProfilingGroupsRequestUpdateProfilingGroup` | `profilingGroupsRequestUpdateProfilingGroupSchema` | `src/models/profiling-groups-request-update-profiling-group.ts` |
| `UpdateProfilingGroupResponse` | `updateProfilingGroupResponseSchema` | `src/models/update-profiling-group-response.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

