import { nav, site } from '@/lib/site';

export default function sitemap() {
  return ['/', '/apply', ...nav.map((item) => item.href)].map((path) => ({ url: new URL(path, site.url).href }));
}
