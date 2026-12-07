import { defineConfig } from 'orval';
export default defineConfig({
  mogtrade: {
    output: {
      clean: true,
      mode: 'tags-split',
      target: 'libs/sdk/mogtrade/services',
      schemas: {
        type: 'zod',
        path: 'libs/sdk/mogtrade/schemas/models',
      },
      operationSchemas: 'libs/sdk/mogtrade/schemas/payloads',
      client: 'angular',
      override: {
        angular: {
          provideIn: false,
          runtimeValidation: true,
          retrievalClient: 'both',
        },
      },
    },
    input: {
      target:
        'https://github.com/brinestone/mogtrade-engine/raw/refs/heads/master/openapi/api/openapi/Api.openapi.json',
    },
  },
});
