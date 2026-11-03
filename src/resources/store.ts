import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { noneAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { orderStatusSchema, type OrderStatus } from "../models/order-status.js";
import { orderSchema, type Order } from "../models/order.js";
import { storeAnnouncementSchema, type StoreAnnouncement } from "../models/store-announcement.js";
import { storeStatusSchema, type StoreStatus } from "../models/store-status.js";
import type { Servers } from "../servers.js";

/**
 * Access to Petstore orders
 */
export class Store {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get archived orders
   *
   * @remarks
   * Returns orders that have been archived by the store
   *
   * @returns successful operation
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link SwaggerPetstoreOpenApi3100Error} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  archivedOrders(options?: RequestOptions): ApiPromise<Order[], ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/store/archivedOrders"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.array(s.lazy(() => orderSchema)) },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Delete purchase order by identifier.
   *
   * @remarks
   * For valid response try integer IDs with value < 1000. Anything above 1000 or non-integers will
   * generate API errors.
   *
   * @returns order deleted
   *
   * @throws {@link Store.DeleteOrderError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link SwaggerPetstoreOpenApi3100Error} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  deleteOrder(
    request: Store.DeleteOrderRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Store.DeleteOrderError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/store/order/{orderId}"),
        auth: noneAuth,
        pathParams: [{ name: "orderId", value: request.orderId, schema: s.int() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Store.DeleteOrderError,
      },
      options,
    );
  }

  /**
   * Returns pet inventories by status.
   *
   * @remarks
   * Returns a map of status codes to quantities.
   *
   * @returns successful operation
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link SwaggerPetstoreOpenApi3100Error} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getInventory(options?: RequestOptions): ApiPromise<Record<string, number>, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/store/inventory"),
        auth: this.#auth.apiKey,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.int()) },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Find purchase order by ID.
   *
   * @remarks
   * For valid response try integer IDs with value <= 5 or > 10. Other values will generate
   * exceptions.
   *
   * @returns successful operation
   *
   * @throws {@link Store.GetOrderByIdError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link SwaggerPetstoreOpenApi3100Error} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getOrderById(
    request: Store.GetOrderByIdRequest,
    options?: RequestOptions,
  ): ApiPromise<Order, Store.GetOrderByIdError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/store/order/{orderId}"),
        auth: noneAuth,
        pathParams: [{ name: "orderId", value: request.orderId, schema: s.int() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: orderSchema },
        errorFactory: Store.GetOrderByIdError,
      },
      options,
    );
  }

  /**
   * Get store announcements
   *
   * @remarks
   * Returns the latest announcements published by the store
   *
   * @returns successful operation
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link SwaggerPetstoreOpenApi3100Error} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getStoreAnnouncements(options?: RequestOptions): ApiPromise<StoreAnnouncement, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/store/announcements"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: storeAnnouncementSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Get store status
   *
   * @remarks
   * Returns the current operational status of the store
   *
   * @returns successful operation
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link SwaggerPetstoreOpenApi3100Error} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getStoreStatus(options?: RequestOptions): ApiPromise<StoreStatus, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/store/status"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: storeStatusSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Place an order for a pet.
   *
   * @remarks
   * Place a new order in the store.
   *
   * @returns successful operation
   *
   * @throws {@link Store.PlaceOrderError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link SwaggerPetstoreOpenApi3100Error} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  placeOrder(
    request: Store.PlaceOrderRequest = {},
    options?: RequestOptions,
  ): ApiPromise<Order, Store.PlaceOrderError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/store/order"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "id", value: request.id, schema: s.optional(s.int()) },
            { name: "petId", value: request.petId, schema: s.optional(s.int()) },
            { name: "quantity", value: request.quantity, schema: s.optional(s.int()) },
            { name: "shipDate", value: request.shipDate, schema: s.optional(s.dateTime()) },
            { name: "status", value: request.status, schema: s.optional(s.lazy(() => orderStatusSchema)) },
            { name: "complete", value: request.complete, schema: s.optional(s.boolean()) },
          ],
        },
      },
      {
        success: { kind: "json", schema: orderSchema },
        errorFactory: Store.PlaceOrderError,
      },
      options,
    );
  }
}

export namespace Store {
  export type DeleteOrderRequest = {
    /** ID of the order that needs to be deleted */
    orderId: number;
  };

  export class DeleteOrderError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteOrderError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type GetOrderByIdRequest = {
    /** ID of order that needs to be fetched */
    orderId: number;
  };

  export class GetOrderByIdError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetOrderByIdError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type PlaceOrderRequest = {
    id?: number;
    petId?: number;
    quantity?: number;
    shipDate?: Date;
    /** Order Status */
    status?: OrderStatus;
    complete?: boolean;
  };

  export class PlaceOrderError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error422", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<PlaceOrderError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 422, kind: "error422", decode: { kind: "empty" } },
    ];
  }
}
