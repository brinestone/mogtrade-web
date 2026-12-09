import { defineConfig } from 'orval';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const openApiPath = join(__dirname, '..', 'backend', 'openapi', 'api', 'openapi', 'Api.openapi.json');

export default defineConfig({
  mogtrade: {
    output: {
      mode: 'tags-split',
      clean: true,
      client: 'angular',
      target: 'src/app/core/api',
      indexFiles: true,
      namingConvention: 'kebab-case',
      operationSchemas: 'src/app/core/api/operations',
      schemas: 'src/app/core/api/schemas',
      override: {
        angular: {
          runtimeValidation: false,
          queryObjectSerialization: 'spec',
          provideIn: 'root',
        },
      },
    },
    input: {
      target: 'http://localhost:5000/api/docs/agent',
    },
  },
});
