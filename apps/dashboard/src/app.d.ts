import type { TUser, TSession, TProfile, TOrganization, TOrganizationmember, TOrganizationPlan } from '@cio/db/types';
import type { HTMLAttributes } from 'svelte/elements';

type AccountOrganization = TOrganization & {
  member: TOrganizationmember | null;
  plan:
    | (Pick<TOrganizationPlan, 'planName' | 'isActive' | 'provider' | 'subscriptionId'> & { customerId: string })
    | null;
};

type ZapierDisplay = 'show' | 'hide';

// src/app.d.ts
declare global {
  namespace App {
    interface Locals {
      user: TUser | null;
      session: TSession | null;
      profile?: TProfile | null;
      organizations?: AccountOrganization[];
      orgRoles: Record<string, number>;
      fromSessions?: boolean;
      orgTheme?: string;
      // getAccount: () =>
    }
    // interface PageData {}
    // interface Error {}
    // interface Platform {}
  }
}

declare module 'svelte/elements' {
  export interface SvelteHTMLElements {
    /** Zapier's Workflow Element, loaded from Zapier's CDN by `loadZapierElements`. */
    'zapier-workflow': HTMLAttributes<HTMLElement> & {
      'client-id'?: string;
      theme?: 'light' | 'dark' | 'auto';
      'intro-copy-display'?: ZapierDisplay;
      'app-search-bar-display'?: ZapierDisplay;
      'manage-zaps-display'?: ZapierDisplay;
      'guess-zap-display'?: ZapierDisplay;
      'template-ids'?: string;
      'template-limit'?: number;
      'template-cta-display'?: ZapierDisplay;
      'sign-up-email'?: string;
      'sign-up-first-name'?: string;
      'sign-up-last-name'?: string;
    };
  }
}

export {};
