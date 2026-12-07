import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  addNotificationChannelsResponseSchema,
  type AddNotificationChannelsResponse,
} from "../models/add-notification-channels-response.js";
import {
  batchGetFrameMetricDataResponseSchema,
  type BatchGetFrameMetricDataResponse,
} from "../models/batch-get-frame-metric-data-response.js";
import {
  configureAgentResponseSchema,
  type ConfigureAgentResponse,
} from "../models/configure-agent-response.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  createProfilingGroupResponseSchema,
  type CreateProfilingGroupResponse,
} from "../models/create-profiling-group-response.js";
import {
  describeProfilingGroupResponseSchema,
  type DescribeProfilingGroupResponse,
} from "../models/describe-profiling-group-response.js";
import {
  getNotificationConfigurationResponseSchema,
  type GetNotificationConfigurationResponse,
} from "../models/get-notification-configuration-response.js";
import { getPolicyResponseSchema, type GetPolicyResponse } from "../models/get-policy-response.js";
import { getProfileResponseSchema, type GetProfileResponse } from "../models/get-profile-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listProfileTimesResponseSchema,
  type ListProfileTimesResponse,
} from "../models/list-profile-times-response.js";
import {
  listProfilingGroupsResponseSchema,
  type ListProfilingGroupsResponse,
} from "../models/list-profiling-groups-response.js";
import {
  profilingGroupsConfigureAgentRequestSchema,
  type ProfilingGroupsConfigureAgentRequest,
} from "../models/profiling-groups-configure-agent-request.js";
import {
  profilingGroupsFramesMetricsRequestSchema,
  type ProfilingGroupsFramesMetricsRequest,
} from "../models/profiling-groups-frames-metrics-request.js";
import {
  profilingGroupsNotificationConfigurationRequestSchema,
  type ProfilingGroupsNotificationConfigurationRequest,
} from "../models/profiling-groups-notification-configuration-request.js";
import {
  profilingGroupsPolicyRequestSchema,
  type ProfilingGroupsPolicyRequest,
} from "../models/profiling-groups-policy-request.js";
import {
  profilingGroupsRequestUpdateProfilingGroupSchema,
  type ProfilingGroupsRequestUpdateProfilingGroup,
} from "../models/profiling-groups-request-update-profiling-group.js";
import {
  profilingGroupsRequestSchema,
  type ProfilingGroupsRequest,
} from "../models/profiling-groups-request.js";
import {
  putPermissionResponseSchema,
  type PutPermissionResponse,
} from "../models/put-permission-response.js";
import {
  removeNotificationChannelResponseSchema,
  type RemoveNotificationChannelResponse,
} from "../models/remove-notification-channel-response.js";
import {
  removePermissionResponseSchema,
  type RemovePermissionResponse,
} from "../models/remove-permission-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import {
  updateProfilingGroupResponseSchema,
  type UpdateProfilingGroupResponse,
} from "../models/update-profiling-group-response.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class ProfilingGroups {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Add Notification Channels
   *
   * @remarks
   * Add up to 2 anomaly notifications channels for a profiling group.
   *
   * @returns Success
   *
   * @throws {@link ProfilingGroups.AddNotificationChannelsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodeguruProfilerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  addNotificationChannels(
    request: ProfilingGroups.AddNotificationChannelsRequest,
    options?: RequestOptions,
  ): ApiPromise<AddNotificationChannelsResponse, ProfilingGroups.AddNotificationChannelsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/profilingGroups/{profilingGroupName}/notificationConfiguration"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "profilingGroupName", value: request.profilingGroupName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => profilingGroupsNotificationConfigurationRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: addNotificationChannelsResponseSchema },
        errorFactory: ProfilingGroups.AddNotificationChannelsError,
      },
      options,
    );
  }

  /**
   * Batch Get Frame Metric Data
   *
   * @remarks
   * Returns the time series of values for a requested list of frame metrics from a time period.
   *
   * @returns Success
   *
   * @throws {@link ProfilingGroups.BatchGetFrameMetricDataError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodeguruProfilerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  batchGetFrameMetricData(
    request: ProfilingGroups.BatchGetFrameMetricDataRequest,
    options?: RequestOptions,
  ): ApiPromise<BatchGetFrameMetricDataResponse, ProfilingGroups.BatchGetFrameMetricDataError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/profilingGroups/{profilingGroupName}/frames/-/metrics"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "profilingGroupName", value: request.profilingGroupName, schema: s.string() }],
        query: [
          { name: "startTime", value: request.startTime, schema: s.optional(s.dateTime()) },
          { name: "endTime", value: request.endTime, schema: s.optional(s.dateTime()) },
          { name: "period", value: request.period, schema: s.optional(s.string()) },
          { name: "targetResolution", value: request.targetResolution, schema: s.optional(s.string()) },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => profilingGroupsFramesMetricsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: batchGetFrameMetricDataResponseSchema },
        errorFactory: ProfilingGroups.BatchGetFrameMetricDataError,
      },
      options,
    );
  }

  /**
   * Configure Agent
   *
   * @remarks
   * Used by profiler agents to report their current state and to receive remote configuration
   * updates. For example, ConfigureAgent can be used to tell an agent whether to profile or not and
   * for how long to return profiling data.
   *
   * @returns Success
   *
   * @throws {@link ProfilingGroups.ConfigureAgentError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodeguruProfilerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  configureAgent(
    request: ProfilingGroups.ConfigureAgentRequest,
    options?: RequestOptions,
  ): ApiPromise<ConfigureAgentResponse, ProfilingGroups.ConfigureAgentError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/profilingGroups/{profilingGroupName}/configureAgent"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "profilingGroupName", value: request.profilingGroupName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => profilingGroupsConfigureAgentRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: configureAgentResponseSchema },
        errorFactory: ProfilingGroups.ConfigureAgentError,
      },
      options,
    );
  }

  /**
   * Create Profiling Group
   *
   * @remarks
   * Creates a profiling group.
   *
   * @returns Success
   *
   * @throws {@link ProfilingGroups.CreateProfilingGroupError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodeguruProfilerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createProfilingGroup(
    request: ProfilingGroups.CreateProfilingGroupRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateProfilingGroupResponse, ProfilingGroups.CreateProfilingGroupError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/profilingGroups"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [{ name: "clientToken", value: request.clientToken, schema: s.string() }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => profilingGroupsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createProfilingGroupResponseSchema },
        errorFactory: ProfilingGroups.CreateProfilingGroupError,
      },
      options,
    );
  }

  /**
   * Delete Profiling Group
   *
   * @remarks
   * Deletes a profiling group.
   *
   * @returns Success
   *
   * @throws {@link ProfilingGroups.DeleteProfilingGroupError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodeguruProfilerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteProfilingGroup(
    request: ProfilingGroups.DeleteProfilingGroupRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, ProfilingGroups.DeleteProfilingGroupError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/profilingGroups/{profilingGroupName}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "profilingGroupName", value: request.profilingGroupName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: ProfilingGroups.DeleteProfilingGroupError,
      },
      options,
    );
  }

  /**
   * Describe Profiling Group
   *
   * @remarks
   * Returns a ProfilingGroupDescription object that contains information about the requested
   * profiling group.
   *
   * @returns Success
   *
   * @throws {@link ProfilingGroups.DescribeProfilingGroupError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodeguruProfilerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeProfilingGroup(
    request: ProfilingGroups.DescribeProfilingGroupRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeProfilingGroupResponse, ProfilingGroups.DescribeProfilingGroupError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/profilingGroups/{profilingGroupName}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "profilingGroupName", value: request.profilingGroupName, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeProfilingGroupResponseSchema },
        errorFactory: ProfilingGroups.DescribeProfilingGroupError,
      },
      options,
    );
  }

  /**
   * Get Notification Configuration
   *
   * @remarks
   * Get the current configuration for anomaly notifications for a profiling group.
   *
   * @returns Success
   *
   * @throws {@link ProfilingGroups.GetNotificationConfigurationError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodeguruProfilerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getNotificationConfiguration(
    request: ProfilingGroups.GetNotificationConfigurationRequest,
    options?: RequestOptions,
  ): ApiPromise<GetNotificationConfigurationResponse, ProfilingGroups.GetNotificationConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/profilingGroups/{profilingGroupName}/notificationConfiguration"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "profilingGroupName", value: request.profilingGroupName, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getNotificationConfigurationResponseSchema },
        errorFactory: ProfilingGroups.GetNotificationConfigurationError,
      },
      options,
    );
  }

  /**
   * Get Policy
   *
   * @remarks
   * Returns the JSON-formatted resource-based policy on a profiling group.
   *
   * @returns Success
   *
   * @throws {@link ProfilingGroups.GetPolicyError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodeguruProfilerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getPolicy(
    request: ProfilingGroups.GetPolicyRequest,
    options?: RequestOptions,
  ): ApiPromise<GetPolicyResponse, ProfilingGroups.GetPolicyError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/profilingGroups/{profilingGroupName}/policy"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "profilingGroupName", value: request.profilingGroupName, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getPolicyResponseSchema },
        errorFactory: ProfilingGroups.GetPolicyError,
      },
      options,
    );
  }

  /**
   * Get Profile
   *
   * @remarks
   * Gets the aggregated profile of a profiling group for a specified time range. Amazon CodeGuru
   * Profiler collects posted agent profiles for a profiling group into aggregated profiles. Because
   * aggregated profiles expire over time GetProfile is not idempotent. Specify the time range for
   * the requested aggregated profile using 1 or 2 of the following parameters: startTime, endTime,
   * period. The maximum time range allowed is 7 days. If you specify all 3 parameters, an exception
   * is thrown. If you specify only period, the latest aggregated profile is returned. Aggregated
   * profiles are available with aggregation periods of 5 minutes, 1 hour, and 1 day, aligned to
   * UTC. The aggregation period of an aggregated profile determines how long it is retained. For
   * more information, see AggregatedProfileTime . The aggregated profile's aggregation period
   * determines how long it is retained by CodeGuru Profiler. If the aggregation period is 5
   * minutes, the aggregated profile is retained for 15 days. If the aggregation period is 1 hour,
   * the aggregated profile is retained for 60 days. If the aggregation period is 1 day, the
   * aggregated profile is retained for 3 years. There are two use cases for calling GetProfi
   *
   * @returns Success
   *
   * @throws {@link ProfilingGroups.GetProfileError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodeguruProfilerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getProfile(
    request: ProfilingGroups.GetProfileRequest,
    options?: RequestOptions,
  ): ApiPromise<GetProfileResponse, ProfilingGroups.GetProfileError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/profilingGroups/{profilingGroupName}/profile"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "profilingGroupName", value: request.profilingGroupName, schema: s.string() }],
        query: [
          { name: "startTime", value: request.startTime, schema: s.optional(s.dateTime()) },
          { name: "period", value: request.period, schema: s.optional(s.string()) },
          { name: "endTime", value: request.endTime, schema: s.optional(s.dateTime()) },
          { name: "maxDepth", value: request.maxDepth, schema: s.optional(s.int()) },
        ],
        headers: [{ name: "Accept", value: request.accept, schema: s.optional(s.string()) }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getProfileResponseSchema },
        errorFactory: ProfilingGroups.GetProfileError,
      },
      options,
    );
  }

  /**
   * List Profile Times
   *
   * @remarks
   * Lists the start times of the available aggregated profiles of a profiling group for an
   * aggregation period within the specified time range.
   *
   * @returns Success
   *
   * @throws {@link ProfilingGroups.ListProfileTimesError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodeguruProfilerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listProfileTimes(
    request: ProfilingGroups.ListProfileTimesRequest,
    options?: RequestOptions,
  ): ApiPromise<ListProfileTimesResponse, ProfilingGroups.ListProfileTimesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/profilingGroups/{profilingGroupName}/profileTimes"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "profilingGroupName", value: request.profilingGroupName, schema: s.string() }],
        query: [
          { name: "startTime", value: request.startTime, schema: s.dateTime() },
          { name: "endTime", value: request.endTime, schema: s.dateTime() },
          { name: "period", value: request.period, schema: s.string() },
          { name: "orderBy", value: request.orderBy, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listProfileTimesResponseSchema },
        errorFactory: ProfilingGroups.ListProfileTimesError,
      },
      options,
    );
  }

  /**
   * List Profiling Groups
   *
   * @remarks
   * Returns a list of profiling groups. The profiling groups are returned as
   * ProfilingGroupDescription objects.
   *
   * @returns Success
   *
   * @throws {@link ProfilingGroups.ListProfilingGroupsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodeguruProfilerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listProfilingGroups(
    request: ProfilingGroups.ListProfilingGroupsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListProfilingGroupsResponse, ProfilingGroups.ListProfilingGroupsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/profilingGroups"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "includeDescription", value: request.includeDescription, schema: s.optional(s.boolean()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listProfilingGroupsResponseSchema },
        errorFactory: ProfilingGroups.ListProfilingGroupsError,
      },
      options,
    );
  }

  /**
   * Post Agent Profile
   *
   * @remarks
   * Submits profiling data to an aggregated profile of a profiling group. To get an aggregated
   * profile that is created with this profiling data, use GetProfile .
   *
   * @returns Success
   *
   * @throws {@link ProfilingGroups.PostAgentProfileError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodeguruProfilerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  postAgentProfile(
    request: ProfilingGroups.PostAgentProfileRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, ProfilingGroups.PostAgentProfileError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/profilingGroups/{profilingGroupName}/agentProfile"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "profilingGroupName", value: request.profilingGroupName, schema: s.string() }],
        query: [{ name: "profileToken", value: request.profileToken, schema: s.optional(s.string()) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.string()) },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: ProfilingGroups.PostAgentProfileError,
      },
      options,
    );
  }

  /**
   * Put Permission
   *
   * @remarks
   * Adds permissions to a profiling group's resource-based policy that are provided using an action
   * group. If a profiling group doesn't have a resource-based policy, one is created for it using
   * the permissions in the action group and the roles and users in the principals parameter. The
   * one supported action group that can be added is agentPermission which grants ConfigureAgent and
   * PostAgent permissions. For more information, see Resource-based policies in CodeGuru Profiler
   * in the Amazon CodeGuru Profiler User Guide, ConfigureAgent , and PostAgentProfile . The first
   * time you call PutPermission on a profiling group, do not specify a revisionId because it
   * doesn't have a resource-based policy. Subsequent calls must provide a revisionId to specify
   * which revision of the resource-based policy to add the permissions to. The response contains
   * the profiling group's JSON-formatted resource policy.
   *
   * @returns Success
   *
   * @throws {@link ProfilingGroups.PutPermissionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodeguruProfilerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  putPermission(
    request: ProfilingGroups.PutPermissionRequest,
    options?: RequestOptions,
  ): ApiPromise<PutPermissionResponse, ProfilingGroups.PutPermissionError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/profilingGroups/{profilingGroupName}/policy/{actionGroup}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "profilingGroupName", value: request.profilingGroupName, schema: s.string() },
          { name: "actionGroup", value: request.actionGroup, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => profilingGroupsPolicyRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: putPermissionResponseSchema },
        errorFactory: ProfilingGroups.PutPermissionError,
      },
      options,
    );
  }

  /**
   * Remove Notification Channel
   *
   * @remarks
   * Remove one anomaly notifications channel for a profiling group.
   *
   * @returns Success
   *
   * @throws {@link ProfilingGroups.RemoveNotificationChannelError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodeguruProfilerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  removeNotificationChannel(
    request: ProfilingGroups.RemoveNotificationChannelRequest,
    options?: RequestOptions,
  ): ApiPromise<RemoveNotificationChannelResponse, ProfilingGroups.RemoveNotificationChannelError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default(
          "/profilingGroups/{profilingGroupName}/notificationConfiguration/{channelId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "profilingGroupName", value: request.profilingGroupName, schema: s.string() },
          { name: "channelId", value: request.channelId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: removeNotificationChannelResponseSchema },
        errorFactory: ProfilingGroups.RemoveNotificationChannelError,
      },
      options,
    );
  }

  /**
   * Remove Permission
   *
   * @remarks
   * Removes permissions from a profiling group's resource-based policy that are provided using an
   * action group. The one supported action group that can be removed is agentPermission which
   * grants ConfigureAgent and PostAgent permissions. For more information, see Resource-based
   * policies in CodeGuru Profiler in the Amazon CodeGuru Profiler User Guide, ConfigureAgent , and
   * PostAgentProfile .
   *
   * @returns Success
   *
   * @throws {@link ProfilingGroups.RemovePermissionError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodeguruProfilerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  removePermission(
    request: ProfilingGroups.RemovePermissionRequest,
    options?: RequestOptions,
  ): ApiPromise<RemovePermissionResponse, ProfilingGroups.RemovePermissionError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/profilingGroups/{profilingGroupName}/policy/{actionGroup}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "profilingGroupName", value: request.profilingGroupName, schema: s.string() },
          { name: "actionGroup", value: request.actionGroup, schema: s.string() },
        ],
        query: [{ name: "revisionId", value: request.revisionId, schema: s.string() }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: removePermissionResponseSchema },
        errorFactory: ProfilingGroups.RemovePermissionError,
      },
      options,
    );
  }

  /**
   * Update Profiling Group
   *
   * @remarks
   * Updates a profiling group.
   *
   * @returns Success
   *
   * @throws {@link ProfilingGroups.UpdateProfilingGroupError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodeguruProfilerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateProfilingGroup(
    request: ProfilingGroups.UpdateProfilingGroupRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateProfilingGroupResponse, ProfilingGroups.UpdateProfilingGroupError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/profilingGroups/{profilingGroupName}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "profilingGroupName", value: request.profilingGroupName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => profilingGroupsRequestUpdateProfilingGroupSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateProfilingGroupResponseSchema },
        errorFactory: ProfilingGroups.UpdateProfilingGroupError,
      },
      options,
    );
  }
}

export namespace ProfilingGroups {
  export type AddNotificationChannelsRequest = {
    /** The name of the profiling group that we are setting up notifications for. */
    profilingGroupName: string;
    body?: ProfilingGroupsNotificationConfigurationRequest;
  };

  export class AddNotificationChannelsError extends ApiError {
    declare readonly payload:
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<AddNotificationChannelsError> = [
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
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
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type BatchGetFrameMetricDataRequest = {
    /**
     * The name of the profiling group associated with the the frame metrics used to return the time
     * series values.
     */
    profilingGroupName: string;
    /**
     * The start time of the time period for the frame metrics used to return the time series
     * values. This is specified using the ISO 8601 format. For example, 2020-06-01T13:15:02.001Z
     * represents 1 millisecond past June 1, 2020 1:15:02 PM UTC.
     */
    startTime?: Date;
    /**
     * The end time of the time period for the returned time series values. This is specified using
     * the ISO 8601 format. For example, 2020-06-01T13:15:02.001Z represents 1 millisecond past June
     * 1, 2020 1:15:02 PM UTC.
     */
    endTime?: Date;
    /**
     * The duration of the frame metrics used to return the time series values. Specify using the
     * ISO 8601 format. The maximum period duration is one day (PT24H or P1D).
     */
    period?: string;
    /**
     * The requested resolution of time steps for the returned time series of values. If the
     * requested target resolution is not available due to data not being retained we provide a best
     * effort result by falling back to the most granular available resolution after the target
     * resolution. There are 3 valid values. P1D — 1 day PT1H — 1 hour PT5M — 5 minutes
     */
    targetResolution?: string;
    body?: ProfilingGroupsFramesMetricsRequest;
  };

  export class BatchGetFrameMetricDataError extends ApiError {
    declare readonly payload:
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<BatchGetFrameMetricDataError> = [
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

  export type ConfigureAgentRequest = {
    /**
     * The name of the profiling group for which the configured agent is collecting profiling data.
     */
    profilingGroupName: string;
    body?: ProfilingGroupsConfigureAgentRequest;
  };

  export class ConfigureAgentError extends ApiError {
    declare readonly payload:
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ConfigureAgentError> = [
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

  export type CreateProfilingGroupRequest = {
    /**
     * Amazon CodeGuru Profiler uses this universally unique identifier (UUID) to prevent the
     * accidental creation of duplicate profiling groups if there are failures and retries.
     */
    clientToken: string;
    body?: ProfilingGroupsRequest;
  };

  export class CreateProfilingGroupError extends ApiError {
    declare readonly payload:
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateProfilingGroupError> = [
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type DeleteProfilingGroupRequest = {
    /** The name of the profiling group to delete. */
    profilingGroupName: string;
  };

  export class DeleteProfilingGroupError extends ApiError {
    declare readonly payload:
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteProfilingGroupError> = [
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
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

  export type DescribeProfilingGroupRequest = {
    /** The name of the profiling group to get information about. */
    profilingGroupName: string;
  };

  export class DescribeProfilingGroupError extends ApiError {
    declare readonly payload:
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeProfilingGroupError> = [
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

  export type GetNotificationConfigurationRequest = {
    /** The name of the profiling group we want to get the notification configuration for. */
    profilingGroupName: string;
  };

  export class GetNotificationConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetNotificationConfigurationError> = [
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

  export type GetPolicyRequest = {
    /** The name of the profiling group. */
    profilingGroupName: string;
  };

  export class GetPolicyError extends ApiError {
    declare readonly payload:
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetPolicyError> = [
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
    ];
  }

  export type GetProfileRequest = {
    /** The name of the profiling group to get. */
    profilingGroupName: string;
    /**
     * The start time of the profile to get. Specify using the ISO 8601 format. For example,
     * 2020-06-01T13:15:02.001Z represents 1 millisecond past June 1, 2020 1:15:02 PM UTC. If you
     * specify startTime, then you must also specify period or endTime, but not both.
     */
    startTime?: Date;
    /**
     * Used with startTime or endTime to specify the time range for the returned aggregated profile.
     * Specify using the ISO 8601 format. For example, P1DT1H1M1S. To get the latest aggregated
     * profile, specify only period.
     */
    period?: string;
    /**
     * The end time of the requested profile. Specify using the ISO 8601 format. For example,
     * 2020-06-01T13:15:02.001Z represents 1 millisecond past June 1, 2020 1:15:02 PM UTC. If you
     * specify endTime, then you must also specify period or startTime, but not both.
     */
    endTime?: Date;
    /**
     * The maximum depth of the stacks in the code that is represented in the aggregated profile.
     * For example, if CodeGuru Profiler finds a method A, which calls method B, which calls method
     * C, which calls method D, then the depth is 4. If the maxDepth is set to 2, then the
     * aggregated profile contains representations of methods A and B.
     */
    maxDepth?: number;
    /**
     * The format of the returned profiling data. The format maps to the Accept and Content-Type
     * headers of the HTTP request. You can specify one of the following: or the default .
     * application/json — standard JSON format application/x-amzn-ion — the Amazon Ion data format.
     * For more information, see Amazon Ion.
     */
    accept?: string;
  };

  export class GetProfileError extends ApiError {
    declare readonly payload:
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetProfileError> = [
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

  export type ListProfileTimesRequest = {
    /** The name of the profiling group. */
    profilingGroupName: string;
    /** The start time of the time range from which to list the profiles. */
    startTime: Date;
    /** The end time of the time range from which to list the profiles. */
    endTime: Date;
    /**
     * The aggregation period. This specifies the period during which an aggregation profile
     * collects posted agent profiles for a profiling group. There are 3 valid values. P1D — 1 day
     * PT1H — 1 hour PT5M — 5 minutes
     */
    period: string;
    /**
     * The order (ascending or descending by start time of the profile) to use when listing
     * profiles. Defaults to TIMESTAMP_DESCENDING.
     */
    orderBy?: string;
    /**
     * The maximum number of profile time results returned by ListProfileTimes in paginated output.
     * When this parameter is used, ListProfileTimes only returns maxResults results in a single
     * page with a nextToken response element. The remaining results of the initial request can be
     * seen by sending another ListProfileTimes request with the returned nextToken value.
     */
    maxResults?: number;
    /**
     * The nextToken value returned from a previous paginated ListProfileTimes request where
     * maxResults was used and the results exceeded the value of that parameter. Pagination
     * continues from the end of the previous results that returned the nextToken value. This token
     * should be treated as an opaque identifier that is only used to retrieve the next items in a
     * list and not for other programmatic purposes.
     */
    nextToken?: string;
  };

  export class ListProfileTimesError extends ApiError {
    declare readonly payload:
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListProfileTimesError> = [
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

  export type ListProfilingGroupsRequest = {
    /**
     * The nextToken value returned from a previous paginated ListProfilingGroups request where
     * maxResults was used and the results exceeded the value of that parameter. Pagination
     * continues from the end of the previous results that returned the nextToken value. This token
     * should be treated as an opaque identifier that is only used to retrieve the next items in a
     * list and not for other programmatic purposes.
     */
    nextToken?: string;
    /**
     * The maximum number of profiling groups results returned by ListProfilingGroups in paginated
     * output. When this parameter is used, ListProfilingGroups only returns maxResults results in a
     * single page along with a nextToken response element. The remaining results of the initial
     * request can be seen by sending another ListProfilingGroups request with the returned
     * nextToken value.
     */
    maxResults?: number;
    /**
     * A Boolean value indicating whether to include a description. If true, then a list of
     * ProfilingGroupDescription objects that contain detailed information about profiling groups is
     * returned. If false, then a list of profiling group names is returned.
     */
    includeDescription?: boolean;
  };

  export class ListProfilingGroupsError extends ApiError {
    declare readonly payload:
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListProfilingGroupsError> = [
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type PostAgentProfileRequest = {
    /**
     * The name of the profiling group with the aggregated profile that receives the submitted
     * profiling data.
     */
    profilingGroupName: string;
    /**
     * Amazon CodeGuru Profiler uses this universally unique identifier (UUID) to prevent the
     * accidental submission of duplicate profiling data if there are failures and retries.
     */
    profileToken?: string;
    body?: string;
  };

  export class PostAgentProfileError extends ApiError {
    declare readonly payload:
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<PostAgentProfileError> = [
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

  export type PutPermissionRequest = {
    /** The name of the profiling group to grant access to. */
    profilingGroupName: string;
    /**
     * Specifies an action group that contains permissions to add to a profiling group resource. One
     * action group is supported, agentPermissions, which grants permission to perform actions
     * required by the profiling agent, ConfigureAgent and PostAgentProfile permissions.
     */
    actionGroup: string;
    body?: ProfilingGroupsPolicyRequest;
  };

  export class PutPermissionError extends ApiError {
    declare readonly payload:
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutPermissionError> = [
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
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

  export type RemoveNotificationChannelRequest = {
    /** The name of the profiling group we want to change notification configuration for. */
    profilingGroupName: string;
    /** The id of the channel that we want to stop receiving notifications. */
    channelId: string;
  };

  export class RemoveNotificationChannelError extends ApiError {
    declare readonly payload:
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<RemoveNotificationChannelError> = [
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

  export type RemovePermissionRequest = {
    /** The name of the profiling group. */
    profilingGroupName: string;
    /**
     * Specifies an action group that contains the permissions to remove from a profiling group's
     * resource-based policy. One action group is supported, agentPermissions, which grants
     * ConfigureAgent and PostAgentProfile permissions.
     */
    actionGroup: string;
    /**
     * A universally unique identifier (UUID) for the revision of the resource-based policy from
     * which you want to remove permissions.
     */
    revisionId: string;
  };

  export class RemovePermissionError extends ApiError {
    declare readonly payload:
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<RemovePermissionError> = [
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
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

  export type UpdateProfilingGroupRequest = {
    /** The name of the profiling group to update. */
    profilingGroupName: string;
    body?: ProfilingGroupsRequestUpdateProfilingGroup;
  };

  export class UpdateProfilingGroupError extends ApiError {
    declare readonly payload:
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateProfilingGroupError> = [
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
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
