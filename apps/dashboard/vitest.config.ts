import { defineConfig } from 'vitest/config';
import { svelte } from '@sveltejs/vite-plugin-svelte';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default defineConfig({
  root: __dirname,
  plugins: [svelte()],
  resolve: {
    alias: [
      { find: '$lib', replacement: path.resolve(__dirname, 'src/lib') },
      { find: '$features', replacement: path.resolve(__dirname, 'src/lib/features') },
      { find: '$mail', replacement: path.resolve(__dirname, 'src/mail') },
      { find: '$app/state', replacement: path.resolve(__dirname, 'src/test/app-state.ts') },
      { find: /^@cio\/ui$/, replacement: path.resolve(__dirname, '../../packages/ui/src') },
      { find: '@cio/ui/tools', replacement: path.resolve(__dirname, '../../packages/ui/src/tools/index.ts') },
      {
        find: /^@cio\/ui\/hooks\/(.*)$/,
        replacement: `${path.resolve(__dirname, '../../packages/ui/src/hooks')}/$1`
      },
      {
        find: /^@cio\/utils\/validation\/auth\/(.*)$/,
        replacement: `${path.resolve(__dirname, '../../packages/utils/src/validation/auth')}/$1`
      },
      // Plain-TypeScript helpers the landing-page suites import. Mapped one by one
      // because a blanket @cio/ui rule would also route .svelte modules here, which
      // this node-environment runner cannot compile.
      {
        find: /^@cio\/ui\/custom\/org-landing-page\/(landing-page-link-icons|footer-social-platform|theme-style|types)$/,
        replacement: `${path.resolve(__dirname, '../../packages/ui/src/custom/org-landing-page')}/$1.ts`
      },
      {
        find: '@cio/ui/custom/ai-client-badge/ai-client',
        replacement: path.resolve(__dirname, '../../packages/ui/src/custom/ai-client-badge/ai-client.ts')
      },
      {
        find: /^(@cio\/ui\/custom\/moving-icons|@lucide\/svelte\/icons\/.+)$/,
        replacement: path.resolve(__dirname, 'src/lib/test-support/moving-icons-stub.ts')
      },
      {
        find: /^@cio\/ui\/(.*)$/,
        replacement: `${path.resolve(__dirname, '../../packages/ui/src')}/$1`
      },
      {
        find: /^@cio\/question-types$/,
        replacement: path.resolve(__dirname, '../../packages/question-types/src/index.ts')
      },
      {
        find: /^@cio\/question-types\/(.*)$/,
        replacement: `${path.resolve(__dirname, '../../packages/question-types/src')}/$1`
      },
      {
        find: '$env/dynamic/public',
        replacement: path.resolve(__dirname, 'src/lib/test-support/env-dynamic-public-stub.ts')
      },
      { find: /^@cio\/utils$/, replacement: path.resolve(__dirname, '../../packages/utils/src/index.ts') },
      { find: /^@cio\/utils\/(.*)$/, replacement: `${path.resolve(__dirname, '../../packages/utils/src')}/$1` },
      {
        find: /^@cio\/certificates$/,
        replacement: path.resolve(__dirname, '../../packages/certificates/src/index.ts')
      },
      {
        find: /^@cio\/certificates\/(.*)$/,
        replacement: `${path.resolve(__dirname, '../../packages/certificates/src')}/$1`
      }
    ]
  },
  test: {
    environment: 'node',
    globals: true,
    include: ['src/**/*.test.{ts,tsx}']
  }
});
