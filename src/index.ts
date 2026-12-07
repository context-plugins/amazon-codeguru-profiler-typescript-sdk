export { AmazonCodeguruProfilerClient } from "./client.js";
export type { ClientOptions } from "./client-options.js";

export type { SecretProvider } from "./core/auth/credentials.js";

export { Internal } from "./resources/internal.js";
export { ProfilingGroups } from "./resources/profiling-groups.js";
export { Tags } from "./resources/tags.js";

export {
  addNotificationChannelsResponseSchema,
  type AddNotificationChannelsResponse,
} from "./models/add-notification-channels-response.js";
export { agentConfigurationSchema, type AgentConfiguration } from "./models/agent-configuration.js";
export {
  agentOrchestrationConfigSchema,
  type AgentOrchestrationConfig,
} from "./models/agent-orchestration-config.js";
export { aggregatedProfileTimeSchema, type AggregatedProfileTime } from "./models/aggregated-profile-time.js";
export { anomalySchema, type Anomaly } from "./models/anomaly.js";
export { anomalyInstanceSchema, type AnomalyInstance } from "./models/anomaly-instance.js";
export {
  batchGetFrameMetricDataResponseSchema,
  type BatchGetFrameMetricDataResponse,
} from "./models/batch-get-frame-metric-data-response.js";
export { channelSchema, type Channel } from "./models/channel.js";
export {
  configureAgentResponseSchema,
  type ConfigureAgentResponse,
} from "./models/configure-agent-response.js";
export { conflictExceptionSchema, type ConflictException } from "./models/conflict-exception.js";
export {
  conflictExceptionErrorSchema,
  type ConflictExceptionError,
} from "./models/conflict-exception-error.js";
export {
  createProfilingGroupResponseSchema,
  type CreateProfilingGroupResponse,
} from "./models/create-profiling-group-response.js";
export {
  describeProfilingGroupResponseSchema,
  type DescribeProfilingGroupResponse,
} from "./models/describe-profiling-group-response.js";
export { findingsReportSummarySchema, type FindingsReportSummary } from "./models/findings-report-summary.js";
export { frameMetricSchema, type FrameMetric } from "./models/frame-metric.js";
export { frameMetricDatumSchema, type FrameMetricDatum } from "./models/frame-metric-datum.js";
export {
  getFindingsReportAccountSummaryResponseSchema,
  type GetFindingsReportAccountSummaryResponse,
} from "./models/get-findings-report-account-summary-response.js";
export {
  getNotificationConfigurationResponseSchema,
  type GetNotificationConfigurationResponse,
} from "./models/get-notification-configuration-response.js";
export { getPolicyResponseSchema, type GetPolicyResponse } from "./models/get-policy-response.js";
export { getProfileResponseSchema, type GetProfileResponse } from "./models/get-profile-response.js";
export {
  getRecommendationsResponseSchema,
  type GetRecommendationsResponse,
} from "./models/get-recommendations-response.js";
export {
  internalProfilingGroupsAnomaliesFeedbackRequestSchema,
  type InternalProfilingGroupsAnomaliesFeedbackRequest,
} from "./models/internal-profiling-groups-anomalies-feedback-request.js";
export {
  internalServerExceptionSchema,
  type InternalServerException,
} from "./models/internal-server-exception.js";
export {
  internalServerExceptionErrorSchema,
  type InternalServerExceptionError,
} from "./models/internal-server-exception-error.js";
export {
  listFindingsReportsResponseSchema,
  type ListFindingsReportsResponse,
} from "./models/list-findings-reports-response.js";
export {
  listProfileTimesResponseSchema,
  type ListProfileTimesResponse,
} from "./models/list-profile-times-response.js";
export {
  listProfilingGroupsResponseSchema,
  type ListProfilingGroupsResponse,
} from "./models/list-profiling-groups-response.js";
export {
  listTagsForResourceResponseSchema,
  type ListTagsForResourceResponse,
} from "./models/list-tags-for-resource-response.js";
export { matchSchema, type Match } from "./models/match.js";
export { metricSchema, type Metric } from "./models/metric.js";
export {
  notificationConfigurationSchema,
  type NotificationConfiguration,
} from "./models/notification-configuration.js";
export { patternSchema, type Pattern } from "./models/pattern.js";
export { profileTimeSchema, type ProfileTime } from "./models/profile-time.js";
export {
  profilingGroupDescriptionSchema,
  type ProfilingGroupDescription,
} from "./models/profiling-group-description.js";
export {
  profilingGroupsConfigureAgentRequestSchema,
  type ProfilingGroupsConfigureAgentRequest,
} from "./models/profiling-groups-configure-agent-request.js";
export {
  profilingGroupsFramesMetricsRequestSchema,
  type ProfilingGroupsFramesMetricsRequest,
} from "./models/profiling-groups-frames-metrics-request.js";
export {
  profilingGroupsNotificationConfigurationRequestSchema,
  type ProfilingGroupsNotificationConfigurationRequest,
} from "./models/profiling-groups-notification-configuration-request.js";
export {
  profilingGroupsPolicyRequestSchema,
  type ProfilingGroupsPolicyRequest,
} from "./models/profiling-groups-policy-request.js";
export {
  profilingGroupsRequestSchema,
  type ProfilingGroupsRequest,
} from "./models/profiling-groups-request.js";
export {
  profilingGroupsRequestUpdateProfilingGroupSchema,
  type ProfilingGroupsRequestUpdateProfilingGroup,
} from "./models/profiling-groups-request-update-profiling-group.js";
export { profilingStatusSchema, type ProfilingStatus } from "./models/profiling-status.js";
export { putPermissionResponseSchema, type PutPermissionResponse } from "./models/put-permission-response.js";
export { recommendationSchema, type Recommendation } from "./models/recommendation.js";
export {
  removeNotificationChannelResponseSchema,
  type RemoveNotificationChannelResponse,
} from "./models/remove-notification-channel-response.js";
export {
  removePermissionResponseSchema,
  type RemovePermissionResponse,
} from "./models/remove-permission-response.js";
export {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "./models/resource-not-found-exception.js";
export {
  resourceNotFoundExceptionErrorSchema,
  type ResourceNotFoundExceptionError,
} from "./models/resource-not-found-exception-error.js";
export {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "./models/service-quota-exceeded-exception.js";
export {
  serviceQuotaExceededExceptionErrorSchema,
  type ServiceQuotaExceededExceptionError,
} from "./models/service-quota-exceeded-exception-error.js";
export { tagsRequestSchema, type TagsRequest } from "./models/tags-request.js";
export { throttlingExceptionSchema, type ThrottlingException } from "./models/throttling-exception.js";
export {
  throttlingExceptionErrorSchema,
  type ThrottlingExceptionError,
} from "./models/throttling-exception-error.js";
export { timestampStructureSchema, type TimestampStructure } from "./models/timestamp-structure.js";
export {
  updateProfilingGroupResponseSchema,
  type UpdateProfilingGroupResponse,
} from "./models/update-profiling-group-response.js";
export { userFeedbackSchema, type UserFeedback } from "./models/user-feedback.js";
export { validationExceptionSchema, type ValidationException } from "./models/validation-exception.js";
export {
  validationExceptionErrorSchema,
  type ValidationExceptionError,
} from "./models/validation-exception-error.js";

export {
  CoreError as AmazonCodeguruProfilerError,
  ResponseError,
  DecodeError,
  EncodeError,
  ConnectionError,
  TimeoutError,
  AuthError,
  PaginationError,
  ConfigurationError,
} from "./core/errors.js";
export { ApiError } from "./core/api-error.js";
export { SchemaError } from "./core/validation/schema-error.js";
export {
  defaultLoggingOptions,
  type LoggingOptions,
  type RequestLoggingOptions,
  type Logger,
  type LogDetails,
  type HttpRequestDetails,
  type RequestHeadersDetails,
  type RequestBodyDetails,
  type HttpResponseDetails,
  type ResponseHeadersDetails,
  type HttpRetryingDetails,
  type HttpFailedDetails,
  type LogLevel,
} from "./core/logging.js";
export type { ApiPromise, ApiResult } from "./core/api-promise.js";
export type { Pageable, PageableApiResult } from "./core/pagination/pageable.js";
export type { HttpMethod, RequestOptions } from "./core/api-request.js";
export type { RetryOptions, RequestRetryOptions, RetryAttempt, RetryReason } from "./core/retry.js";
export type { HookOptions, BeforeRequestHook, AfterResponseHook, HookContext } from "./core/hooks.js";
export type { BinaryContent, BinaryData, BinaryErrorContent, FileData, FileInput } from "./core/binary.js";
export type { ErrorKind } from "./core/errors.js";
export type { Declared, Undeclared } from "./core/api-error.js";
export type { Schema, EnumSchema, Encoded, ValidationResult, JsonValue } from "./core/validation/schema.js";
