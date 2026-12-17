import { configDefaults, defineConfig } from 'vitest/config';
import { apiAliases } from './vitest.aliases';

export default defineConfig({
  resolve: {
    alias: apiAliases
  },
  test: {
    globals: true,
    environment: 'node',
    env: { NODE_ENV: 'test', SCORM_CONTENT_DOMAIN: 'content.test' },
    exclude: [...configDefaults.exclude, '**/__tests__/db/**'],
    globalSetup: ['./src/__tests__/global-setup.ts'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html'],
      exclude: ['node_modules/', 'dist/']
    }
  }
});
