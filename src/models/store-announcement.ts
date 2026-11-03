import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type StoreAnnouncement = {
  id?: number;
  title?: string;
  message?: string;
  active?: boolean;
};

export const storeAnnouncementSchema: Schema<StoreAnnouncement> = s.object<StoreAnnouncement>({
  id: s.optional(s.int()),
  title: s.optional(s.string()),
  message: s.optional(s.string()),
  active: s.optional(s.boolean()),
});
