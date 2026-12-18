declare global {
  interface Window {
    __lenis?: { destroy(): void } | null;
    __lenisRafId?: number | null;
  }

  namespace App {
    interface Platform {
      env: {
        ASSETS: {
          fetch: typeof fetch;
        };
        HELP?: {
          fetch: typeof fetch;
        };
      };
      ctx: {
        waitUntil(promise: Promise<unknown>): void;
      };
    }
  }
}

export {};
