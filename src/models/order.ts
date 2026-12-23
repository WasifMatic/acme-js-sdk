import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { orderStatusSchema, type OrderStatus } from "./order-status.js";

export type Order = {
  id?: number;
  petId?: number;
  quantity?: number;
  shipDate?: Date;
  /** Order Status */
  status?: OrderStatus;
  complete?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const orderSchema: Schema<Order> = s.object<Order>(
  {
    id: s.optional(s.int()),
    petId: s.optional(s.int()),
    quantity: s.optional(s.int()),
    shipDate: s.optional(s.dateTime()),
    status: s.optional(s.lazy(() => orderStatusSchema)),
    complete: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
