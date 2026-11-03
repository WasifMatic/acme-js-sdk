<!-- Generated file — do not edit; regenerated with the SDK. -->

# Store — operations

Accessor: `client.store` · Source: `src/resources/store.ts` · 7 operations · Request and error types: namespace `Store`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `automated-package-publishing`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### archivedOrders

- **Signature**: `archivedOrders(options?: RequestOptions): ApiPromise<Order[], ApiError>`
- **Wire**: `GET /store/archivedOrders`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Order[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `SwaggerPetstoreOpenApi3100Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

| Type | Schema value | Source |
| --- | --- | --- |
| `Order` | `orderSchema` | `src/models/order.ts` |

### deleteOrder

- **Signature**: `deleteOrder(request: Store.DeleteOrderRequest, options?: RequestOptions): ApiPromise<undefined, Store.DeleteOrderError>`
- **Wire**: `DELETE /store/order/{orderId}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `SwaggerPetstoreOpenApi3100Error` with `kind: "api"`, an instance of `Store.DeleteOrderError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Store.DeleteOrderRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `orderId` | `path` | `number` | yes |

### getInventory

- **Signature**: `getInventory(options?: RequestOptions): ApiPromise<Record<string, number>, ApiError>`
- **Wire**: `GET /store/inventory`
- **Auth**: `apiKey`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Record<string, number>` — a bare `application/json` map; the success type *is* the map
- **Error**: `SwaggerPetstoreOpenApi3100Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

### getOrderById

- **Signature**: `getOrderById(request: Store.GetOrderByIdRequest, options?: RequestOptions): ApiPromise<Order, Store.GetOrderByIdError>`
- **Wire**: `GET /store/order/{orderId}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Order`
- **Error**: `SwaggerPetstoreOpenApi3100Error` with `kind: "api"`, an instance of `Store.GetOrderByIdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Store.GetOrderByIdRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `orderId` | `path` | `number` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `Order` | `orderSchema` | `src/models/order.ts` |

### getStoreAnnouncements

- **Signature**: `getStoreAnnouncements(options?: RequestOptions): ApiPromise<StoreAnnouncement, ApiError>`
- **Wire**: `GET /store/announcements`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `StoreAnnouncement`
- **Error**: `SwaggerPetstoreOpenApi3100Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

| Type | Schema value | Source |
| --- | --- | --- |
| `StoreAnnouncement` | `storeAnnouncementSchema` | `src/models/store-announcement.ts` |

### getStoreStatus

- **Signature**: `getStoreStatus(options?: RequestOptions): ApiPromise<StoreStatus, ApiError>`
- **Wire**: `GET /store/status`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `StoreStatus`
- **Error**: `SwaggerPetstoreOpenApi3100Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

| Type | Schema value | Source |
| --- | --- | --- |
| `StoreStatus` | `storeStatusSchema` | `src/models/store-status.ts` |

### placeOrder

- **Signature**: `placeOrder(request?: Store.PlaceOrderRequest, options?: RequestOptions): ApiPromise<Order, Store.PlaceOrderError>`
- **Wire**: `POST /store/order`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Order`
- **Error**: `SwaggerPetstoreOpenApi3100Error` with `kind: "api"`, an instance of `Store.PlaceOrderError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error422"` [422] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Store.PlaceOrderRequest` (6):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `form` | `number` | no |
| `petId` | `form` | `number` | no |
| `quantity` | `form` | `number` | no |
| `shipDate` | `form` | `Date` (date-time) | no |
| `status` | `form` | `OrderStatus` | no |
| `complete` | `form` | `boolean` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `OrderStatus` | `orderStatusSchema` | `src/models/order-status.ts` |
| `Order` | `orderSchema` | `src/models/order.ts` |

