import { describe, expect, it, vi } from 'vitest';
import type { Context, Next } from 'hono';
import { generateSpecs } from 'hono-openapi';
import { Hono } from '@api/utils/hono';

vi.mock('@api/middlewares/rate-limiter', () => ({
  createAuthenticationFailureRateLimiter: () => async (_c: Context, next: Next) => next(),
  createRateLimiter: () => async (_c: Context, next: Next) => next()
}));

import { v1Router } from '@api/routes/v1';
import { OPERATION_SUMMARIES, enrichPublicApiOpenApiSpec } from '@cio/utils/openapi/public-api';

const HTTP_METHODS = new Set(['get', 'post', 'put', 'patch', 'delete', 'options', 'head']);

type Operation = { summary?: string; tags?: string[] };
type Spec = {
  paths: Record<string, Record<string, Operation>>;
  tags?: Array<{ name: string }>;
};

async function generateSpec(): Promise<Spec> {
  const app = new Hono().route('/public-api/v1', v1Router);

  return enrichPublicApiOpenApiSpec((await generateSpecs(app)) as never) as Spec;
}

describe('public API OpenAPI metadata', () => {
  it('summarizes every generated operation', async () => {
    const spec = await generateSpec();
    const missing = Object.entries(spec.paths).flatMap(([publicPath, pathItem]) =>
      Object.entries(pathItem)
        .filter(([method]) => HTTP_METHODS.has(method))
        .filter(([, operation]) => !operation.summary)
        .map(([method]) => `${method.toUpperCase()} ${publicPath}`)
    );

    expect(missing).toEqual([]);
  });

  it('keeps every summary key pointed at a real operation', async () => {
    const spec = await generateSpec();
    const stale = Object.keys(OPERATION_SUMMARIES).filter((key) => {
      const [method, publicPath] = key.split(' ');
      const operation = spec.paths[publicPath]?.[method.toLowerCase()];

      return !operation || !HTTP_METHODS.has(method.toLowerCase());
    });

    expect(stale).toEqual([]);
  });
});
