export const HELP_ORIGIN = 'https://cio-help.dat-donghieu.workers.dev';
export const SITE_ORIGIN = 'https://classroom.io.vn';

export type HelpServiceBinding = {
  fetch: typeof fetch;
};

export function fetchHelpAsset(
  pathnameWithSearch: string,
  init?: RequestInit,
  binding?: HelpServiceBinding
): Promise<Response> {
  const upstream = new URL(pathnameWithSearch, HELP_ORIGIN);

  return binding ? binding.fetch(upstream, init) : fetch(upstream, init);
}
