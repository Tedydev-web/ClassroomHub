import { readFileSync } from 'node:fs';

const TOKENS_REGEX =
  /(?:^|[\s"'`])((?:(?:hover|focus|focus-visible|group-hover|dark|active|disabled):)?(?:bg-background|bg-card|bg-muted|bg-primary|bg-secondary|bg-accent|bg-popover|bg-destructive|text-foreground|text-muted-foreground|text-primary|text-card-foreground|text-popover-foreground|text-accent-foreground|text-secondary-foreground|text-primary-foreground|border-border|border-input|ring-ring))(?:[\s"'`]|$)/;

const files = process.argv.slice(2).filter((file) => /\.(svelte|ts)$/.test(file));
const offences = [];

for (const file of files) {
  let source;
  try {
    source = readFileSync(file, 'utf8');
  } catch {
    continue;
  }

  source.split('\n').forEach((line, index) => {
    if (line.includes('ui:')) return;
    const match = line.match(TOKENS_REGEX);
    if (match) {
      offences.push(`${file}:${index + 1}  ${match[1]}`);
    }
  });
}

if (offences.length === 0) process.exit(0);

console.error('\nToken utilities in apps/dashboard must carry the ui: prefix, or they emit no CSS.\n');
for (const offence of offences) console.error(`  ${offence}`);
console.error(
  '\nWrite ui:text-muted-foreground, and for variants put the prefix outermost:\n' +
    'ui:hover:bg-accent — not hover:ui:bg-accent.\n'
);
process.exit(1);
