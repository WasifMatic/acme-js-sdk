<!-- Generated file — do not edit; regenerated with the SDK. -->

# UserApi — operations

Accessor: `client.userApi` · Source: `src/resources/user-api.ts` · 7 operations · Request and error types: namespace `UserApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `automated-package-publishing`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createUser

- **Signature**: `createUser(request?: UserApi.CreateUserRequest, options?: RequestOptions): ApiPromise<User, ApiError>`
- **Wire**: `POST /user`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `User`
- **Error**: `SwaggerPetstoreOpenApi310Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `UserApi.CreateUserRequest` (8):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `form` | `number` | no |
| `username` | `form` | `string` | no |
| `firstName` | `form` | `string` | no |
| `lastName` | `form` | `string` | no |
| `email` | `form` | `string` | no |
| `password` | `form` | `string` | no |
| `phone` | `form` | `string` | no |
| `userStatus` | `form` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `User` | `userSchema` | `src/models/user.ts` |

### createUsersWithListInput

- **Signature**: `createUsersWithListInput(request?: UserApi.CreateUsersWithListInputRequest, options?: RequestOptions): ApiPromise<User, ApiError>`
- **Wire**: `POST /user/createWithList`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field, a bare top-level JSON array. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `User`
- **Error**: `SwaggerPetstoreOpenApi310Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `UserApi.CreateUsersWithListInputRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `User[]` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `User` | `userSchema` | `src/models/user.ts` |

### deleteUser

- **Signature**: `deleteUser(request: UserApi.DeleteUserRequest, options?: RequestOptions): ApiPromise<undefined, UserApi.DeleteUserError>`
- **Wire**: `DELETE /user/{usersname}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `SwaggerPetstoreOpenApi310Error` with `kind: "api"`, an instance of `UserApi.DeleteUserError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `UserApi.DeleteUserRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `currentUsername` | `path` | `usersname` | `string` | yes |

### getUserByName

- **Signature**: `getUserByName(request: UserApi.GetUserByNameRequest, options?: RequestOptions): ApiPromise<User, UserApi.GetUserByNameError>`
- **Wire**: `GET /user/{usersname}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `User`
- **Error**: `SwaggerPetstoreOpenApi310Error` with `kind: "api"`, an instance of `UserApi.GetUserByNameError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `UserApi.GetUserByNameRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `currentUsername` | `path` | `usersname` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `User` | `userSchema` | `src/models/user.ts` |

### loginUser

- **Signature**: `loginUser(request?: UserApi.LoginUserRequest, options?: RequestOptions): ApiPromise<string, UserApi.LoginUserError>`
- **Wire**: `GET /user/login`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `SwaggerPetstoreOpenApi310Error` with `kind: "api"`, an instance of `UserApi.LoginUserError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `UserApi.LoginUserRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `username` | `query` | `string` | no |
| `password` | `query` | `string` | no |

### logoutUser

- **Signature**: `logoutUser(options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `GET /user/logout`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `SwaggerPetstoreOpenApi310Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

### updateUser

- **Signature**: `updateUser(request: UserApi.UpdateUserRequest, options?: RequestOptions): ApiPromise<undefined, UserApi.UpdateUserError>`
- **Wire**: `PUT /user/{usersname}`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `SwaggerPetstoreOpenApi310Error` with `kind: "api"`, an instance of `UserApi.UpdateUserError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `UserApi.UpdateUserRequest` (9):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `currentUsername` | `path` | `usersname` | `string` | yes |
| `id` | `form` | — | `number` | no |
| `username` | `form` | — | `string` | no |
| `firstName` | `form` | — | `string` | no |
| `lastName` | `form` | — | `string` | no |
| `email` | `form` | — | `string` | no |
| `password` | `form` | — | `string` | no |
| `phone` | `form` | — | `string` | no |
| `userStatus` | `form` | — | `number` | no |

