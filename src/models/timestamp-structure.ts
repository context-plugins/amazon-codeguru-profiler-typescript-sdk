import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TimestampStructure = {
  /**
   * A Timestamp. This is specified using the ISO 8601 format. For example, 2020-06-01T13:15:02.001Z
   * represents 1 millisecond past June 1, 2020 1:15:02 PM UTC.
   */
  value: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const timestampStructureSchema: Schema<TimestampStructure> = s.object<TimestampStructure>(
  {
    value: s.dateTime(),
  },
  { additionalProperties: s.json() },
);
