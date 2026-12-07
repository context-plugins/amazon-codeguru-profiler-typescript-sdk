# Reference

> Source: [AmazonCodeguruProfilerClient](src/client.ts)

## Internal

> Source: [Internal](src/resources/internal.ts)

<details>
<summary><code>getFindingsReportAccountSummary(request?: Internal.GetFindingsReportAccountSummaryRequest, options?: RequestOptions): ApiPromise&lt;GetFindingsReportAccountSummaryResponse, Internal.GetFindingsReportAccountSummaryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of FindingsReportSummary objects that contain analysis results for all profiling groups in your AWS account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.internal.getFindingsReportAccountSummary();
  // TODO: Handle 'response' of type GetFindingsReportAccountSummaryResponse
} catch (err) {
  // TODO: Handle 'err' of type Internal.GetFindingsReportAccountSummaryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.internal.getFindingsReportAccountSummary().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetFindingsReportAccountSummaryResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>nextToken?</code> | <code>string</code> | The nextToken value returned from a previous paginated GetFindingsReportAccountSummary request where maxResults was used and the results exceeded the value of that parameter. Pagination continues from the end of the previous results that returned the nextToken value. This token should be treated as an opaque identifier that is only used to retrieve the next items in a list and not for other programmatic purposes. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results returned by GetFindingsReportAccountSummary in paginated output. When this parameter is used, GetFindingsReportAccountSummary only returns maxResults results in a single page along with a nextToken response element. The remaining results of the initial request can be seen by sending another GetFindingsReportAccountSummary request with the returned nextToken value. |
| <code>dailyReportsOnly?</code> | <code>boolean</code> | A Boolean value indicating whether to only return reports from daily profiles. If set to True, only analysis data from daily profiles is returned. If set to False, analysis data is returned from smaller time windows (for example, one hour). |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.internal.getFindingsReportAccountSummary(request)`

- **OnSuccess**: <code>[GetFindingsReportAccountSummaryResponse](src/models/get-findings-report-account-summary-response.ts)</code>
- **OnError**: throws <code>[Internal.GetFindingsReportAccountSummaryError](src/resources/internal.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.internal.getFindingsReportAccountSummary(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetFindingsReportAccountSummaryResponse, Internal.GetFindingsReportAccountSummaryError&gt;</code>, with `result.value` of type <code>[GetFindingsReportAccountSummaryResponse](src/models/get-findings-report-account-summary-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodeguruProfilerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getRecommendations(request: Internal.GetRecommendationsRequest, options?: RequestOptions): ApiPromise&lt;GetRecommendationsResponse, Internal.GetRecommendationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of Recommendation objects that contain recommendations for a profiling group for a given time period. A list of Anomaly objects that contains details about anomalies detected in the profiling group for the same time period is also returned.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.internal.getRecommendations({
    profilingGroupName: "some example string",
    startTime: new Date(Date.UTC(2024, 0, 15, 9, 30, 0)),
    endTime: new Date(Date.UTC(2024, 0, 15, 9, 30, 0)),
  });
  // TODO: Handle 'response' of type GetRecommendationsResponse
} catch (err) {
  // TODO: Handle 'err' of type Internal.GetRecommendationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.internal
  .getRecommendations({
    profilingGroupName: "some example string",
    startTime: new Date(Date.UTC(2024, 0, 15, 9, 30, 0)),
    endTime: new Date(Date.UTC(2024, 0, 15, 9, 30, 0)),
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetRecommendationsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>profilingGroupName</code> | <code>string</code> | The name of the profiling group to get analysis data about. |
| <code>startTime</code> | <code>Date</code> (date-time) | The end time of the profile to get analysis data about. You must specify startTime and endTime. This is specified using the ISO 8601 format. For example, 2020-06-01T13:15:02.001Z represents 1 millisecond past June 1, 2020 1:15:02 PM UTC. |
| <code>endTime</code> | <code>Date</code> (date-time) | The start time of the profile to get analysis data about. You must specify startTime and endTime. This is specified using the ISO 8601 format. For example, 2020-06-01T13:15:02.001Z represents 1 millisecond past June 1, 2020 1:15:02 PM UTC. |
| <code>locale?</code> | <code>string</code> | The language used to provide analysis. Specify using a string that is one of the following BCP 47 language codes. de-DE - German, Germany en-GB - English, United Kingdom en-US - English, United States es-ES - Spanish, Spain fr-FR - French, France it-IT - Italian, Italy ja-JP - Japanese, Japan ko-KR - Korean, Republic of Korea pt-BR - Portugese, Brazil zh-CN - Chinese, China zh-TW - Chinese, Taiwan |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.internal.getRecommendations(request)`

- **OnSuccess**: <code>[GetRecommendationsResponse](src/models/get-recommendations-response.ts)</code>
- **OnError**: throws <code>[Internal.GetRecommendationsError](src/resources/internal.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.internal.getRecommendations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetRecommendationsResponse, Internal.GetRecommendationsError&gt;</code>, with `result.value` of type <code>[GetRecommendationsResponse](src/models/get-recommendations-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodeguruProfilerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listFindingsReports(request: Internal.ListFindingsReportsRequest, options?: RequestOptions): ApiPromise&lt;ListFindingsReportsResponse, Internal.ListFindingsReportsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

List the available reports for a given profiling group and time range.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.internal.listFindingsReports({
    profilingGroupName: "some example string",
    startTime: new Date(Date.UTC(2024, 0, 15, 9, 30, 0)),
    endTime: new Date(Date.UTC(2024, 0, 15, 9, 30, 0)),
  });
  // TODO: Handle 'response' of type ListFindingsReportsResponse
} catch (err) {
  // TODO: Handle 'err' of type Internal.ListFindingsReportsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.internal
  .listFindingsReports({
    profilingGroupName: "some example string",
    startTime: new Date(Date.UTC(2024, 0, 15, 9, 30, 0)),
    endTime: new Date(Date.UTC(2024, 0, 15, 9, 30, 0)),
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListFindingsReportsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>profilingGroupName</code> | <code>string</code> | The name of the profiling group from which to search for analysis data. |
| <code>startTime</code> | <code>Date</code> (date-time) | The start time of the profile to get analysis data about. You must specify startTime and endTime. This is specified using the ISO 8601 format. For example, 2020-06-01T13:15:02.001Z represents 1 millisecond past June 1, 2020 1:15:02 PM UTC. |
| <code>endTime</code> | <code>Date</code> (date-time) | The end time of the profile to get analysis data about. You must specify startTime and endTime. This is specified using the ISO 8601 format. For example, 2020-06-01T13:15:02.001Z represents 1 millisecond past June 1, 2020 1:15:02 PM UTC. |
| <code>nextToken?</code> | <code>string</code> | The nextToken value returned from a previous paginated ListFindingsReportsRequest request where maxResults was used and the results exceeded the value of that parameter. Pagination continues from the end of the previous results that returned the nextToken value. This token should be treated as an opaque identifier that is only used to retrieve the next items in a list and not for other programmatic purposes. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of report results returned by ListFindingsReports in paginated output. When this parameter is used, ListFindingsReports only returns maxResults results in a single page along with a nextToken response element. The remaining results of the initial request can be seen by sending another ListFindingsReports request with the returned nextToken value. |
| <code>dailyReportsOnly?</code> | <code>boolean</code> | A Boolean value indicating whether to only return reports from daily profiles. If set to True, only analysis data from daily profiles is returned. If set to False, analysis data is returned from smaller time windows (for example, one hour). |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.internal.listFindingsReports(request)`

- **OnSuccess**: <code>[ListFindingsReportsResponse](src/models/list-findings-reports-response.ts)</code>
- **OnError**: throws <code>[Internal.ListFindingsReportsError](src/resources/internal.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.internal.listFindingsReports(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListFindingsReportsResponse, Internal.ListFindingsReportsError&gt;</code>, with `result.value` of type <code>[ListFindingsReportsResponse](src/models/list-findings-reports-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodeguruProfilerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>submitFeedback(request: Internal.SubmitFeedbackRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Internal.SubmitFeedbackError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Sends feedback to CodeGuru Profiler about whether the anomaly detected by the analysis is useful or not.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.internal.submitFeedback({
    profilingGroupName: "some example string",
    anomalyInstanceId: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Internal.SubmitFeedbackError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.internal
  .submitFeedback({ profilingGroupName: "some example string", anomalyInstanceId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>profilingGroupName</code> | <code>string</code> | The name of the profiling group that is associated with the analysis data. |
| <code>anomalyInstanceId</code> | <code>string</code> | The universally unique identifier (UUID) of the AnomalyInstance object that is included in the analysis data. |
| <code>body?</code> | <code>[InternalProfilingGroupsAnomaliesFeedbackRequest](src/models/internal-profiling-groups-anomalies-feedback-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.internal.submitFeedback(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Internal.SubmitFeedbackError](src/resources/internal.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.internal.submitFeedback(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Internal.SubmitFeedbackError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodeguruProfilerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## ProfilingGroups

> Source: [ProfilingGroups](src/resources/profiling-groups.ts)

<details>
<summary><code>addNotificationChannels(request: ProfilingGroups.AddNotificationChannelsRequest, options?: RequestOptions): ApiPromise&lt;AddNotificationChannelsResponse, ProfilingGroups.AddNotificationChannelsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Add up to 2 anomaly notifications channels for a profiling group.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.profilingGroups.addNotificationChannels({
    profilingGroupName: "some example string",
  });
  // TODO: Handle 'response' of type AddNotificationChannelsResponse
} catch (err) {
  // TODO: Handle 'err' of type ProfilingGroups.AddNotificationChannelsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.profilingGroups
  .addNotificationChannels({ profilingGroupName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type AddNotificationChannelsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>profilingGroupName</code> | <code>string</code> | The name of the profiling group that we are setting up notifications for. |
| <code>body?</code> | <code>[ProfilingGroupsNotificationConfigurationRequest](src/models/profiling-groups-notification-configuration-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.profilingGroups.addNotificationChannels(request)`

- **OnSuccess**: <code>[AddNotificationChannelsResponse](src/models/add-notification-channels-response.ts)</code>
- **OnError**: throws <code>[ProfilingGroups.AddNotificationChannelsError](src/resources/profiling-groups.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.profilingGroups.addNotificationChannels(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;AddNotificationChannelsResponse, ProfilingGroups.AddNotificationChannelsError&gt;</code>, with `result.value` of type <code>[AddNotificationChannelsResponse](src/models/add-notification-channels-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodeguruProfilerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>batchGetFrameMetricData(request: ProfilingGroups.BatchGetFrameMetricDataRequest, options?: RequestOptions): ApiPromise&lt;BatchGetFrameMetricDataResponse, ProfilingGroups.BatchGetFrameMetricDataError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the time series of values for a requested list of frame metrics from a time period.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.profilingGroups.batchGetFrameMetricData({
    profilingGroupName: "some example string",
  });
  // TODO: Handle 'response' of type BatchGetFrameMetricDataResponse
} catch (err) {
  // TODO: Handle 'err' of type ProfilingGroups.BatchGetFrameMetricDataError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.profilingGroups
  .batchGetFrameMetricData({ profilingGroupName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type BatchGetFrameMetricDataResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>profilingGroupName</code> | <code>string</code> | The name of the profiling group associated with the the frame metrics used to return the time series values. |
| <code>startTime?</code> | <code>Date</code> (date-time) | The start time of the time period for the frame metrics used to return the time series values. This is specified using the ISO 8601 format. For example, 2020-06-01T13:15:02.001Z represents 1 millisecond past June 1, 2020 1:15:02 PM UTC. |
| <code>endTime?</code> | <code>Date</code> (date-time) | The end time of the time period for the returned time series values. This is specified using the ISO 8601 format. For example, 2020-06-01T13:15:02.001Z represents 1 millisecond past June 1, 2020 1:15:02 PM UTC. |
| <code>period?</code> | <code>string</code> | The duration of the frame metrics used to return the time series values. Specify using the ISO 8601 format. The maximum period duration is one day (PT24H or P1D). |
| <code>targetResolution?</code> | <code>string</code> | The requested resolution of time steps for the returned time series of values. If the requested target resolution is not available due to data not being retained we provide a best effort result by falling back to the most granular available resolution after the target resolution. There are 3 valid values. P1D — 1 day PT1H — 1 hour PT5M — 5 minutes |
| <code>body?</code> | <code>[ProfilingGroupsFramesMetricsRequest](src/models/profiling-groups-frames-metrics-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.profilingGroups.batchGetFrameMetricData(request)`

- **OnSuccess**: <code>[BatchGetFrameMetricDataResponse](src/models/batch-get-frame-metric-data-response.ts)</code>
- **OnError**: throws <code>[ProfilingGroups.BatchGetFrameMetricDataError](src/resources/profiling-groups.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.profilingGroups.batchGetFrameMetricData(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;BatchGetFrameMetricDataResponse, ProfilingGroups.BatchGetFrameMetricDataError&gt;</code>, with `result.value` of type <code>[BatchGetFrameMetricDataResponse](src/models/batch-get-frame-metric-data-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodeguruProfilerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>configureAgent(request: ProfilingGroups.ConfigureAgentRequest, options?: RequestOptions): ApiPromise&lt;ConfigureAgentResponse, ProfilingGroups.ConfigureAgentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Used by profiler agents to report their current state and to receive remote configuration updates. For example, ConfigureAgent can be used to tell an agent whether to profile or not and for how long to return profiling data.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.profilingGroups.configureAgent({ profilingGroupName: "some example string" });
  // TODO: Handle 'response' of type ConfigureAgentResponse
} catch (err) {
  // TODO: Handle 'err' of type ProfilingGroups.ConfigureAgentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.profilingGroups
  .configureAgent({ profilingGroupName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ConfigureAgentResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>profilingGroupName</code> | <code>string</code> | The name of the profiling group for which the configured agent is collecting profiling data. |
| <code>body?</code> | <code>[ProfilingGroupsConfigureAgentRequest](src/models/profiling-groups-configure-agent-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.profilingGroups.configureAgent(request)`

- **OnSuccess**: <code>[ConfigureAgentResponse](src/models/configure-agent-response.ts)</code>
- **OnError**: throws <code>[ProfilingGroups.ConfigureAgentError](src/resources/profiling-groups.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.profilingGroups.configureAgent(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ConfigureAgentResponse, ProfilingGroups.ConfigureAgentError&gt;</code>, with `result.value` of type <code>[ConfigureAgentResponse](src/models/configure-agent-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodeguruProfilerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createProfilingGroup(request: ProfilingGroups.CreateProfilingGroupRequest, options?: RequestOptions): ApiPromise&lt;CreateProfilingGroupResponse, ProfilingGroups.CreateProfilingGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a profiling group.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.profilingGroups.createProfilingGroup({ clientToken: "some example string" });
  // TODO: Handle 'response' of type CreateProfilingGroupResponse
} catch (err) {
  // TODO: Handle 'err' of type ProfilingGroups.CreateProfilingGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.profilingGroups
  .createProfilingGroup({ clientToken: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateProfilingGroupResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>clientToken</code> | <code>string</code> | Amazon CodeGuru Profiler uses this universally unique identifier (UUID) to prevent the accidental creation of duplicate profiling groups if there are failures and retries. |
| <code>body?</code> | <code>[ProfilingGroupsRequest](src/models/profiling-groups-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.profilingGroups.createProfilingGroup(request)`

- **OnSuccess**: <code>[CreateProfilingGroupResponse](src/models/create-profiling-group-response.ts)</code>
- **OnError**: throws <code>[ProfilingGroups.CreateProfilingGroupError](src/resources/profiling-groups.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.profilingGroups.createProfilingGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateProfilingGroupResponse, ProfilingGroups.CreateProfilingGroupError&gt;</code>, with `result.value` of type <code>[CreateProfilingGroupResponse](src/models/create-profiling-group-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodeguruProfilerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteProfilingGroup(request: ProfilingGroups.DeleteProfilingGroupRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, ProfilingGroups.DeleteProfilingGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a profiling group.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.profilingGroups.deleteProfilingGroup({
    profilingGroupName: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type ProfilingGroups.DeleteProfilingGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.profilingGroups
  .deleteProfilingGroup({ profilingGroupName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>profilingGroupName</code> | <code>string</code> | The name of the profiling group to delete. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.profilingGroups.deleteProfilingGroup(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[ProfilingGroups.DeleteProfilingGroupError](src/resources/profiling-groups.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.profilingGroups.deleteProfilingGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, ProfilingGroups.DeleteProfilingGroupError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodeguruProfilerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeProfilingGroup(request: ProfilingGroups.DescribeProfilingGroupRequest, options?: RequestOptions): ApiPromise&lt;DescribeProfilingGroupResponse, ProfilingGroups.DescribeProfilingGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a ProfilingGroupDescription object that contains information about the requested profiling group.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.profilingGroups.describeProfilingGroup({
    profilingGroupName: "some example string",
  });
  // TODO: Handle 'response' of type DescribeProfilingGroupResponse
} catch (err) {
  // TODO: Handle 'err' of type ProfilingGroups.DescribeProfilingGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.profilingGroups
  .describeProfilingGroup({ profilingGroupName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeProfilingGroupResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>profilingGroupName</code> | <code>string</code> | The name of the profiling group to get information about. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.profilingGroups.describeProfilingGroup(request)`

- **OnSuccess**: <code>[DescribeProfilingGroupResponse](src/models/describe-profiling-group-response.ts)</code>
- **OnError**: throws <code>[ProfilingGroups.DescribeProfilingGroupError](src/resources/profiling-groups.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.profilingGroups.describeProfilingGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeProfilingGroupResponse, ProfilingGroups.DescribeProfilingGroupError&gt;</code>, with `result.value` of type <code>[DescribeProfilingGroupResponse](src/models/describe-profiling-group-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodeguruProfilerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getNotificationConfiguration(request: ProfilingGroups.GetNotificationConfigurationRequest, options?: RequestOptions): ApiPromise&lt;GetNotificationConfigurationResponse, ProfilingGroups.GetNotificationConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get the current configuration for anomaly notifications for a profiling group.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.profilingGroups.getNotificationConfiguration({
    profilingGroupName: "some example string",
  });
  // TODO: Handle 'response' of type GetNotificationConfigurationResponse
} catch (err) {
  // TODO: Handle 'err' of type ProfilingGroups.GetNotificationConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.profilingGroups
  .getNotificationConfiguration({ profilingGroupName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetNotificationConfigurationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>profilingGroupName</code> | <code>string</code> | The name of the profiling group we want to get the notification configuration for. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.profilingGroups.getNotificationConfiguration(request)`

- **OnSuccess**: <code>[GetNotificationConfigurationResponse](src/models/get-notification-configuration-response.ts)</code>
- **OnError**: throws <code>[ProfilingGroups.GetNotificationConfigurationError](src/resources/profiling-groups.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.profilingGroups.getNotificationConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetNotificationConfigurationResponse, ProfilingGroups.GetNotificationConfigurationError&gt;</code>, with `result.value` of type <code>[GetNotificationConfigurationResponse](src/models/get-notification-configuration-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodeguruProfilerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getPolicy(request: ProfilingGroups.GetPolicyRequest, options?: RequestOptions): ApiPromise&lt;GetPolicyResponse, ProfilingGroups.GetPolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the JSON-formatted resource-based policy on a profiling group.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.profilingGroups.getPolicy({ profilingGroupName: "some example string" });
  // TODO: Handle 'response' of type GetPolicyResponse
} catch (err) {
  // TODO: Handle 'err' of type ProfilingGroups.GetPolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.profilingGroups
  .getPolicy({ profilingGroupName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetPolicyResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>profilingGroupName</code> | <code>string</code> | The name of the profiling group. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.profilingGroups.getPolicy(request)`

- **OnSuccess**: <code>[GetPolicyResponse](src/models/get-policy-response.ts)</code>
- **OnError**: throws <code>[ProfilingGroups.GetPolicyError](src/resources/profiling-groups.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.profilingGroups.getPolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetPolicyResponse, ProfilingGroups.GetPolicyError&gt;</code>, with `result.value` of type <code>[GetPolicyResponse](src/models/get-policy-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodeguruProfilerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getProfile(request: ProfilingGroups.GetProfileRequest, options?: RequestOptions): ApiPromise&lt;GetProfileResponse, ProfilingGroups.GetProfileError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets the aggregated profile of a profiling group for a specified time range. Amazon CodeGuru Profiler collects posted agent profiles for a profiling group into aggregated profiles. Because aggregated profiles expire over time GetProfile is not idempotent. Specify the time range for the requested aggregated profile using 1 or 2 of the following parameters: startTime, endTime, period. The maximum time range allowed is 7 days. If you specify all 3 parameters, an exception is thrown. If you specify only period, the latest aggregated profile is returned. Aggregated profiles are available with aggregation periods of 5 minutes, 1 hour, and 1 day, aligned to UTC. The aggregation period of an aggregated profile determines how long it is retained. For more information, see AggregatedProfileTime . The aggregated profile's aggregation period determines how long it is retained by CodeGuru Profiler. If the aggregation period is 5 minutes, the aggregated profile is retained for 15 days. If the aggregation period is 1 hour, the aggregated profile is retained for 60 days. If the aggregation period is 1 day, the aggregated profile is retained for 3 years. There are two use cases for calling GetProfi

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.profilingGroups.getProfile({ profilingGroupName: "some example string" });
  // TODO: Handle 'response' of type GetProfileResponse
} catch (err) {
  // TODO: Handle 'err' of type ProfilingGroups.GetProfileError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.profilingGroups
  .getProfile({ profilingGroupName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetProfileResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>profilingGroupName</code> | <code>string</code> | The name of the profiling group to get. |
| <code>startTime?</code> | <code>Date</code> (date-time) | The start time of the profile to get. Specify using the ISO 8601 format. For example, 2020-06-01T13:15:02.001Z represents 1 millisecond past June 1, 2020 1:15:02 PM UTC. If you specify startTime, then you must also specify period or endTime, but not both. |
| <code>period?</code> | <code>string</code> | Used with startTime or endTime to specify the time range for the returned aggregated profile. Specify using the ISO 8601 format. For example, P1DT1H1M1S. To get the latest aggregated profile, specify only period. |
| <code>endTime?</code> | <code>Date</code> (date-time) | The end time of the requested profile. Specify using the ISO 8601 format. For example, 2020-06-01T13:15:02.001Z represents 1 millisecond past June 1, 2020 1:15:02 PM UTC. If you specify endTime, then you must also specify period or startTime, but not both. |
| <code>maxDepth?</code> | <code>number</code> | The maximum depth of the stacks in the code that is represented in the aggregated profile. For example, if CodeGuru Profiler finds a method A, which calls method B, which calls method C, which calls method D, then the depth is 4. If the maxDepth is set to 2, then the aggregated profile contains representations of methods A and B. |
| <code>accept?</code> | <code>string</code> | The format of the returned profiling data. The format maps to the Accept and Content-Type headers of the HTTP request. You can specify one of the following: or the default . application/json — standard JSON format application/x-amzn-ion — the Amazon Ion data format. For more information, see Amazon Ion. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.profilingGroups.getProfile(request)`

- **OnSuccess**: <code>[GetProfileResponse](src/models/get-profile-response.ts)</code>
- **OnError**: throws <code>[ProfilingGroups.GetProfileError](src/resources/profiling-groups.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.profilingGroups.getProfile(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetProfileResponse, ProfilingGroups.GetProfileError&gt;</code>, with `result.value` of type <code>[GetProfileResponse](src/models/get-profile-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodeguruProfilerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listProfileTimes(request: ProfilingGroups.ListProfileTimesRequest, options?: RequestOptions): ApiPromise&lt;ListProfileTimesResponse, ProfilingGroups.ListProfileTimesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the start times of the available aggregated profiles of a profiling group for an aggregation period within the specified time range.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.profilingGroups.listProfileTimes({
    profilingGroupName: "some example string",
    startTime: new Date(Date.UTC(2024, 0, 15, 9, 30, 0)),
    endTime: new Date(Date.UTC(2024, 0, 15, 9, 30, 0)),
    period: "some example string",
  });
  // TODO: Handle 'response' of type ListProfileTimesResponse
} catch (err) {
  // TODO: Handle 'err' of type ProfilingGroups.ListProfileTimesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.profilingGroups
  .listProfileTimes({
    profilingGroupName: "some example string",
    startTime: new Date(Date.UTC(2024, 0, 15, 9, 30, 0)),
    endTime: new Date(Date.UTC(2024, 0, 15, 9, 30, 0)),
    period: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListProfileTimesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>profilingGroupName</code> | <code>string</code> | The name of the profiling group. |
| <code>startTime</code> | <code>Date</code> (date-time) | The start time of the time range from which to list the profiles. |
| <code>endTime</code> | <code>Date</code> (date-time) | The end time of the time range from which to list the profiles. |
| <code>period</code> | <code>string</code> | The aggregation period. This specifies the period during which an aggregation profile collects posted agent profiles for a profiling group. There are 3 valid values. P1D — 1 day PT1H — 1 hour PT5M — 5 minutes |
| <code>orderBy?</code> | <code>string</code> | The order (ascending or descending by start time of the profile) to use when listing profiles. Defaults to TIMESTAMP_DESCENDING. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of profile time results returned by ListProfileTimes in paginated output. When this parameter is used, ListProfileTimes only returns maxResults results in a single page with a nextToken response element. The remaining results of the initial request can be seen by sending another ListProfileTimes request with the returned nextToken value. |
| <code>nextToken?</code> | <code>string</code> | The nextToken value returned from a previous paginated ListProfileTimes request where maxResults was used and the results exceeded the value of that parameter. Pagination continues from the end of the previous results that returned the nextToken value. This token should be treated as an opaque identifier that is only used to retrieve the next items in a list and not for other programmatic purposes. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.profilingGroups.listProfileTimes(request)`

- **OnSuccess**: <code>[ListProfileTimesResponse](src/models/list-profile-times-response.ts)</code>
- **OnError**: throws <code>[ProfilingGroups.ListProfileTimesError](src/resources/profiling-groups.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.profilingGroups.listProfileTimes(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListProfileTimesResponse, ProfilingGroups.ListProfileTimesError&gt;</code>, with `result.value` of type <code>[ListProfileTimesResponse](src/models/list-profile-times-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodeguruProfilerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listProfilingGroups(request?: ProfilingGroups.ListProfilingGroupsRequest, options?: RequestOptions): ApiPromise&lt;ListProfilingGroupsResponse, ProfilingGroups.ListProfilingGroupsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of profiling groups. The profiling groups are returned as ProfilingGroupDescription objects.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.profilingGroups.listProfilingGroups();
  // TODO: Handle 'response' of type ListProfilingGroupsResponse
} catch (err) {
  // TODO: Handle 'err' of type ProfilingGroups.ListProfilingGroupsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.profilingGroups.listProfilingGroups().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListProfilingGroupsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>nextToken?</code> | <code>string</code> | The nextToken value returned from a previous paginated ListProfilingGroups request where maxResults was used and the results exceeded the value of that parameter. Pagination continues from the end of the previous results that returned the nextToken value. This token should be treated as an opaque identifier that is only used to retrieve the next items in a list and not for other programmatic purposes. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of profiling groups results returned by ListProfilingGroups in paginated output. When this parameter is used, ListProfilingGroups only returns maxResults results in a single page along with a nextToken response element. The remaining results of the initial request can be seen by sending another ListProfilingGroups request with the returned nextToken value. |
| <code>includeDescription?</code> | <code>boolean</code> | A Boolean value indicating whether to include a description. If true, then a list of ProfilingGroupDescription objects that contain detailed information about profiling groups is returned. If false, then a list of profiling group names is returned. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.profilingGroups.listProfilingGroups(request)`

- **OnSuccess**: <code>[ListProfilingGroupsResponse](src/models/list-profiling-groups-response.ts)</code>
- **OnError**: throws <code>[ProfilingGroups.ListProfilingGroupsError](src/resources/profiling-groups.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.profilingGroups.listProfilingGroups(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListProfilingGroupsResponse, ProfilingGroups.ListProfilingGroupsError&gt;</code>, with `result.value` of type <code>[ListProfilingGroupsResponse](src/models/list-profiling-groups-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodeguruProfilerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>postAgentProfile(request: ProfilingGroups.PostAgentProfileRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, ProfilingGroups.PostAgentProfileError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Submits profiling data to an aggregated profile of a profiling group. To get an aggregated profile that is created with this profiling data, use GetProfile .

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.profilingGroups.postAgentProfile({
    profilingGroupName: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type ProfilingGroups.PostAgentProfileError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.profilingGroups
  .postAgentProfile({ profilingGroupName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>profilingGroupName</code> | <code>string</code> | The name of the profiling group with the aggregated profile that receives the submitted profiling data. |
| <code>profileToken?</code> | <code>string</code> | Amazon CodeGuru Profiler uses this universally unique identifier (UUID) to prevent the accidental submission of duplicate profiling data if there are failures and retries. |
| <code>body?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.profilingGroups.postAgentProfile(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[ProfilingGroups.PostAgentProfileError](src/resources/profiling-groups.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.profilingGroups.postAgentProfile(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, ProfilingGroups.PostAgentProfileError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodeguruProfilerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putPermission(request: ProfilingGroups.PutPermissionRequest, options?: RequestOptions): ApiPromise&lt;PutPermissionResponse, ProfilingGroups.PutPermissionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds permissions to a profiling group's resource-based policy that are provided using an action group. If a profiling group doesn't have a resource-based policy, one is created for it using the permissions in the action group and the roles and users in the principals parameter. The one supported action group that can be added is agentPermission which grants ConfigureAgent and PostAgent permissions. For more information, see Resource-based policies in CodeGuru Profiler in the Amazon CodeGuru Profiler User Guide, ConfigureAgent , and PostAgentProfile . The first time you call PutPermission on a profiling group, do not specify a revisionId because it doesn't have a resource-based policy. Subsequent calls must provide a revisionId to specify which revision of the resource-based policy to add the permissions to. The response contains the profiling group's JSON-formatted resource policy.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.profilingGroups.putPermission({
    profilingGroupName: "some example string",
    actionGroup: "some example string",
  });
  // TODO: Handle 'response' of type PutPermissionResponse
} catch (err) {
  // TODO: Handle 'err' of type ProfilingGroups.PutPermissionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.profilingGroups
  .putPermission({ profilingGroupName: "some example string", actionGroup: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type PutPermissionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>profilingGroupName</code> | <code>string</code> | The name of the profiling group to grant access to. |
| <code>actionGroup</code> | <code>string</code> | Specifies an action group that contains permissions to add to a profiling group resource. One action group is supported, agentPermissions, which grants permission to perform actions required by the profiling agent, ConfigureAgent and PostAgentProfile permissions. |
| <code>body?</code> | <code>[ProfilingGroupsPolicyRequest](src/models/profiling-groups-policy-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.profilingGroups.putPermission(request)`

- **OnSuccess**: <code>[PutPermissionResponse](src/models/put-permission-response.ts)</code>
- **OnError**: throws <code>[ProfilingGroups.PutPermissionError](src/resources/profiling-groups.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.profilingGroups.putPermission(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;PutPermissionResponse, ProfilingGroups.PutPermissionError&gt;</code>, with `result.value` of type <code>[PutPermissionResponse](src/models/put-permission-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodeguruProfilerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>removeNotificationChannel(request: ProfilingGroups.RemoveNotificationChannelRequest, options?: RequestOptions): ApiPromise&lt;RemoveNotificationChannelResponse, ProfilingGroups.RemoveNotificationChannelError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Remove one anomaly notifications channel for a profiling group.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.profilingGroups.removeNotificationChannel({
    profilingGroupName: "some example string",
    channelId: "some example string",
  });
  // TODO: Handle 'response' of type RemoveNotificationChannelResponse
} catch (err) {
  // TODO: Handle 'err' of type ProfilingGroups.RemoveNotificationChannelError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.profilingGroups
  .removeNotificationChannel({ profilingGroupName: "some example string", channelId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type RemoveNotificationChannelResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>profilingGroupName</code> | <code>string</code> | The name of the profiling group we want to change notification configuration for. |
| <code>channelId</code> | <code>string</code> | The id of the channel that we want to stop receiving notifications. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.profilingGroups.removeNotificationChannel(request)`

- **OnSuccess**: <code>[RemoveNotificationChannelResponse](src/models/remove-notification-channel-response.ts)</code>
- **OnError**: throws <code>[ProfilingGroups.RemoveNotificationChannelError](src/resources/profiling-groups.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.profilingGroups.removeNotificationChannel(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;RemoveNotificationChannelResponse, ProfilingGroups.RemoveNotificationChannelError&gt;</code>, with `result.value` of type <code>[RemoveNotificationChannelResponse](src/models/remove-notification-channel-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodeguruProfilerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>removePermission(request: ProfilingGroups.RemovePermissionRequest, options?: RequestOptions): ApiPromise&lt;RemovePermissionResponse, ProfilingGroups.RemovePermissionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes permissions from a profiling group's resource-based policy that are provided using an action group. The one supported action group that can be removed is agentPermission which grants ConfigureAgent and PostAgent permissions. For more information, see Resource-based policies in CodeGuru Profiler in the Amazon CodeGuru Profiler User Guide, ConfigureAgent , and PostAgentProfile .

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.profilingGroups.removePermission({
    profilingGroupName: "some example string",
    actionGroup: "some example string",
    revisionId: "some example string",
  });
  // TODO: Handle 'response' of type RemovePermissionResponse
} catch (err) {
  // TODO: Handle 'err' of type ProfilingGroups.RemovePermissionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.profilingGroups
  .removePermission({
    profilingGroupName: "some example string",
    actionGroup: "some example string",
    revisionId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type RemovePermissionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>profilingGroupName</code> | <code>string</code> | The name of the profiling group. |
| <code>actionGroup</code> | <code>string</code> | Specifies an action group that contains the permissions to remove from a profiling group's resource-based policy. One action group is supported, agentPermissions, which grants ConfigureAgent and PostAgentProfile permissions. |
| <code>revisionId</code> | <code>string</code> | A universally unique identifier (UUID) for the revision of the resource-based policy from which you want to remove permissions. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.profilingGroups.removePermission(request)`

- **OnSuccess**: <code>[RemovePermissionResponse](src/models/remove-permission-response.ts)</code>
- **OnError**: throws <code>[ProfilingGroups.RemovePermissionError](src/resources/profiling-groups.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.profilingGroups.removePermission(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;RemovePermissionResponse, ProfilingGroups.RemovePermissionError&gt;</code>, with `result.value` of type <code>[RemovePermissionResponse](src/models/remove-permission-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodeguruProfilerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateProfilingGroup(request: ProfilingGroups.UpdateProfilingGroupRequest, options?: RequestOptions): ApiPromise&lt;UpdateProfilingGroupResponse, ProfilingGroups.UpdateProfilingGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a profiling group.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.profilingGroups.updateProfilingGroup({
    profilingGroupName: "some example string",
  });
  // TODO: Handle 'response' of type UpdateProfilingGroupResponse
} catch (err) {
  // TODO: Handle 'err' of type ProfilingGroups.UpdateProfilingGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.profilingGroups
  .updateProfilingGroup({ profilingGroupName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateProfilingGroupResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>profilingGroupName</code> | <code>string</code> | The name of the profiling group to update. |
| <code>body?</code> | <code>[ProfilingGroupsRequestUpdateProfilingGroup](src/models/profiling-groups-request-update-profiling-group.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.profilingGroups.updateProfilingGroup(request)`

- **OnSuccess**: <code>[UpdateProfilingGroupResponse](src/models/update-profiling-group-response.ts)</code>
- **OnError**: throws <code>[ProfilingGroups.UpdateProfilingGroupError](src/resources/profiling-groups.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.profilingGroups.updateProfilingGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateProfilingGroupResponse, ProfilingGroups.UpdateProfilingGroupError&gt;</code>, with `result.value` of type <code>[UpdateProfilingGroupResponse](src/models/update-profiling-group-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodeguruProfilerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Tags

> Source: [Tags](src/resources/tags.ts)

<details>
<summary><code>listTagsForResource(request: Tags.ListTagsForResourceRequest, options?: RequestOptions): ApiPromise&lt;ListTagsForResourceResponse, Tags.ListTagsForResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of the tags that are assigned to a specified resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.listTagsForResource({ resourceArn: "some example string" });
  // TODO: Handle 'response' of type ListTagsForResourceResponse
} catch (err) {
  // TODO: Handle 'err' of type Tags.ListTagsForResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags.listTagsForResource({ resourceArn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListTagsForResourceResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the resource that contains the tags to return. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.listTagsForResource(request)`

- **OnSuccess**: <code>[ListTagsForResourceResponse](src/models/list-tags-for-resource-response.ts)</code>
- **OnError**: throws <code>[Tags.ListTagsForResourceError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.listTagsForResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListTagsForResourceResponse, Tags.ListTagsForResourceError&gt;</code>, with `result.value` of type <code>[ListTagsForResourceResponse](src/models/list-tags-for-resource-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodeguruProfilerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>tagResource(request: Tags.TagResourceRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Tags.TagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Use to assign one or more tags to a resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.tagResource({ resourceArn: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Tags.TagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags.tagResource({ resourceArn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the resource that the tags are added to. |
| <code>body?</code> | <code>[TagsRequest](src/models/tags-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.tagResource(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Tags.TagResourceError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.tagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Tags.TagResourceError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodeguruProfilerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>untagResource(request: Tags.UntagResourceRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Tags.UntagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Use to remove one or more tags from a resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.untagResource({
    resourceArn: "some example string",
    tagKeys: ["some example string"],
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Tags.UntagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags
  .untagResource({ resourceArn: "some example string", tagKeys: ["some example string"] })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the resource that contains the tags to remove. |
| <code>tagKeys</code> | <code>string[]</code> | A list of tag keys. Existing tags of resources with keys in this list are removed from the specified resource. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.untagResource(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Tags.UntagResourceError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.untagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Tags.UntagResourceError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodeguruProfilerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

