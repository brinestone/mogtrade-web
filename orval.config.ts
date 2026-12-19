import { defineConfig } from 'orval';
export default defineConfig({
  mogtrade: {
    output: {
      mode: 'tags-split',
      clean: true,
      client: 'angular',
      target: 'libs/mogtrade/services',
      indexFiles: true,
      namingConvention: 'kebab-case',
      operationSchemas: 'libs/mogtrade/operations',
      schemas: {
        path: 'libs/mogtrade/schemas',
        type: 'zod',
      },
      override: {
        angular: {
          runtimeValidation: true,
          queryObjectSerialization: 'spec',
          provideIn: false,
        },
      },
    },
    input: {
      target: 'http://localhost:5000/api/v1/docs',
      filters: {
        tags: ['Admin'],
        mode: 'exclude',
        operationIds: ['GetRealtimeWebSocket'],
      },
    },
  },
});
