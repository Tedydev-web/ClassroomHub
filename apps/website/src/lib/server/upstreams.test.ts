import assert from 'node:assert/strict';
import test from 'node:test';

import { fetchHelpAsset, HELP_ORIGIN } from './upstreams.ts';

test('fetchHelpAsset routes through the HELP service binding when available', async () => {
  const calls: Array<{ url: string; init?: RequestInit }> = [];
  const binding = {
    fetch: async (input: RequestInfo | URL, init?: RequestInit) => {
      calls.push({ url: String(input), init });
      return new Response('ok', { status: 200 });
    }
  } as { fetch: typeof fetch };

  const response = await fetchHelpAsset(
    '/help/manage-learners/understand-cohorts?tab=1',
    { redirect: 'manual' },
    binding
  );

  assert.equal(response.status, 200);
  assert.equal(calls.length, 1);
  assert.equal(calls[0]?.url, `${HELP_ORIGIN}/help/manage-learners/understand-cohorts?tab=1`);
  assert.equal(calls[0]?.init?.redirect, 'manual');
});

test('fetchHelpAsset falls back to global fetch against HELP_ORIGIN when binding is absent', async () => {
  const originalFetch = globalThis.fetch;
  const calls: Array<{ url: string; init?: RequestInit }> = [];
  globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    calls.push({ url: String(input), init });
    return new Response('fallback', { status: 200 });
  }) as typeof fetch;

  try {
    const response = await fetchHelpAsset('/help/llms.txt', { redirect: 'manual' });
    assert.equal(response.status, 200);
    assert.equal(await response.text(), 'fallback');
    assert.equal(calls[0]?.url, `${HELP_ORIGIN}/help/llms.txt`);
  } finally {
    globalThis.fetch = originalFetch;
  }
});
