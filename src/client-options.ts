import type { SecretProvider } from "./core/auth/credentials.js";
import type { CoreClientOptions } from "./core/client-options.js";

export type ClientOptions = SdkClientOptions & CoreClientOptions;

type SdkClientOptions = ServerOptions & {
  /** Unset, it is read from `SWAGGER_PETSTORE_OPEN_API310_PETSTORE_AUTH`. */
  readonly petstoreAuth?: SecretProvider | undefined;
  /** Unset, it is read from `SWAGGER_PETSTORE_OPEN_API310_API_KEY`. */
  readonly apiKey?: SecretProvider | undefined;
};

type ServerOptions = {
  readonly serverOptions?: {
    default?: {
      baseUrl?: string;
    };
    authServer?: {
      baseUrl?: string;
    };
  };
};
