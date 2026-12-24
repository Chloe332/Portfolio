export type HeroStyle = 'cloud-ledge' | 'mini-ascii-robot';
export type SiteConfig = { intro: boolean; introSeconds: number; hero: HeroStyle };

// Reads the simple "key: value" lines in site.config.yaml (no nesting or lists).
// Missing or invalid values fall back to the defaults.
export function parseSiteConfig(yaml: string): SiteConfig {
  const values: Record<string, string> = {};
  for (const line of yaml.split(/\r?\n/)) {
    const match = line.replace(/#.*$/, '').match(/^\s*(\w+)\s*:\s*(.*?)\s*$/);
    if (match) values[match[1]] = match[2].replace(/^(['"])(.*)\1$/, '$2').toLowerCase();
  }
  const seconds = Number(values.intro_seconds);
  return {
    intro: !['off', 'false', 'no'].includes(values.intro),
    introSeconds: seconds > 0 ? seconds : 5,
    hero: values.hero === 'mini-ascii-robot' ? 'mini-ascii-robot' : 'cloud-ledge',
  };
}
