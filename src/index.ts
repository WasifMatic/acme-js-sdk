export { SwaggerPetstoreOpenApi3100Client } from "./client.js";
export type { ClientOptions } from "./client-options.js";

export type { TokenProvider } from "./core/auth/credentials.js";

export { PetApi } from "./resources/pet-api.js";
export { Store } from "./resources/store.js";
export { UserApi } from "./resources/user-api.js";

export { apiResponseSchema, type ApiResponse } from "./models/api-response.js";
export { categorySchema, type Category } from "./models/category.js";
export { orderSchema, type Order } from "./models/order.js";
export { OrderStatus, orderStatusSchema } from "./models/order-status.js";
export { petSchema, type Pet } from "./models/pet.js";
export { PetStatus, petStatusSchema } from "./models/pet-status.js";
export { storeAnnouncementSchema, type StoreAnnouncement } from "./models/store-announcement.js";
export { storeStatusSchema, type StoreStatus } from "./models/store-status.js";
export { tagSchema, type Tag } from "./models/tag.js";
export { userSchema, type User } from "./models/user.js";

export {
  CoreError as SwaggerPetstoreOpenApi3100Error,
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
export type { BinaryContent, BinaryData, BinaryErrorContent, FileData, FileInput } from "./core/binary.js";
export type { ErrorKind } from "./core/errors.js";
export type { Declared, Undeclared } from "./core/api-error.js";
export type { Schema, EnumSchema, Encoded } from "./core/validation/schema.js";
