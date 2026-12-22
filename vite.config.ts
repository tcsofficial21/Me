import { defineConfig, loadEnv, type HtmlTagDescriptor, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

/** Public site URL: SITE_URL if set, otherwise what Vercel or Netlify expose at build time. */
function resolveSiteUrl(env: Record<string, string>): string | undefined {
  const raw =
    env.SITE_URL || env.VERCEL_PROJECT_PRODUCTION_URL || (env.NETLIFY ? env.URL : undefined);
  if (!raw) return undefined;
  const absolute = /^https?:\/\//.test(raw) ? raw : `https://${raw}`;
  return new URL(absolute.endsWith('/') ? absolute : `${absolute}/`).href;
}

/** Link previews need absolute URLs, so these tags can only be written once the domain is known. */
function socialMeta(siteUrl: string | undefined): Plugin {
  return {
    name: 'social-meta',
    apply: 'build',
    transformIndexHtml() {
      if (!siteUrl) {
        console.warn('\n[social-meta] SITE_URL is not set: og:image, og:url and canonical omitted.');
        return [];
      }
      const image = new URL('og-image.jpg', siteUrl).href;
      const og = (property: string, content: string): HtmlTagDescriptor => ({
        tag: 'meta',
        attrs: { property, content },
        injectTo: 'head',
      });
      return [
        { tag: 'link', attrs: { rel: 'canonical', href: siteUrl }, injectTo: 'head' },
        og('og:url', siteUrl),
        og('og:image', image),
        og('og:image:width', '1200'),
        og('og:image:height', '630'),
        og('og:image:alt', 'Paul Cespedes — Mobile Developer, React Native & TypeScript'),
      ];
    },
  };
}

export default defineConfig(({ mode }) => ({
  plugins: [react(), socialMeta(resolveSiteUrl(loadEnv(mode, process.cwd(), '')))],
  base: './',
}));
