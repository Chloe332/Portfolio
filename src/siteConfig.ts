import raw from '../site.config.yaml?raw';
import { parseSiteConfig } from './parseSiteConfig';

export const siteConfig = parseSiteConfig(raw);
