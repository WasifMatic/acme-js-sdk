import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type StoreStatus = {
  open?: boolean;
  openingHour?: number;
  closingHour?: number;
};

export const storeStatusSchema: Schema<StoreStatus> = s.object<StoreStatus>({
  open: s.optional(s.boolean()),
  openingHour: s.optional(s.int()),
  closingHour: s.optional(s.int()),
});
