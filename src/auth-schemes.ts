import type { ClientOptions } from "./client-options.js";
import type { AuthScheme } from "./core/api-request.js";
import { apiKeyHeaderAuth } from "./core/auth/schemes.js";
import { environmentVariable } from "./core/runtime-environment.js";

export type AuthSchemes = {
  readonly petstoreAuth: AuthScheme;
  readonly apiKey: AuthScheme;
};

export function buildAuthSchemes(options: ClientOptions): AuthSchemes {
  return {
    petstoreAuth: apiKeyHeaderAuth("petstoreAuth", {
      name: "Authorization",
      secret: options.petstoreAuth ?? environmentVariable("SWAGGER_PETSTORE_OPEN_API310_PETSTORE_AUTH"),
    }),
    apiKey: apiKeyHeaderAuth("apiKey", {
      name: "api_key",
      secret: options.apiKey ?? environmentVariable("SWAGGER_PETSTORE_OPEN_API310_API_KEY"),
    }),
  };
}
