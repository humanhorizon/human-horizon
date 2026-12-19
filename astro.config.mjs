import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';

// Read the Insights and glossary frontmatter so the sitemap leaves out pages that are noindex
// (an empty hub, a type listing below its minimum, an empty glossary) and carries a real lastmod.
const MIN_TYPE_ITEMS = 3; // keep in step with src/data/insightsTaxonomy.ts
const read = (dir) => {
  const base = new URL(`./src/content/${dir}/`, import.meta.url);
  return readdirSync(base).filter((f) => f.endsWith('.md')).map((f) => {
    const fm = readFileSync(new URL(f, base), 'utf8').split('---')[1] ?? '';
    const get = (k) => fm.match(new RegExp(`^${k}:\\s*"?([^"\\n]+)"?`, 'm'))?.[1]?.trim();
    return { slug: f.replace(/\.md$/, ''), type: get('type'), lastmod: get('updated') ?? get('date') };
  });
};
const articles = read('insights');
const terms = read('glossary');
const hidden = new Set([
  ...(articles.length ? [] : ['/insights']),
  ...(articles.filter((a) => a.type === 'blog').length >= MIN_TYPE_ITEMS ? [] : ['/insights/blog']),
  ...(articles.filter((a) => a.type === 'guide').length >= MIN_TYPE_ITEMS ? [] : ['/insights/guides']),
  ...(terms.length ? [] : ['/insights/glossary']),
  '/contact/thanks',
  '/academy/thanks',
]);
const lastmod = new Map([
  ...articles.map((a) => [`/insights/${a.slug}`, a.lastmod]),
  ...terms.map((t) => [`/insights/glossary/${t.slug}`, t.lastmod]),
]);
const path = (url) => new URL(url).pathname.replace(/\/$/, '') || '/';

// Articles are paced one a day by date (src/lib/insights.ts), so a piece dated after today is not built yet.
// Links to it from other pages render as plain text until its date, instead of pointing at a missing page.
const todaySgt = new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Singapore' });
const unpublished = new Set(articles.filter((a) => (a.lastmod && readDate(a.slug) > todaySgt)).map((a) => `/insights/${a.slug}`));
function readDate(slug) {
  const fm = readFileSync(new URL(`./src/content/insights/${slug}.md`, import.meta.url), 'utf8').split('---')[1] ?? '';
  return (fm.match(/^date:\s*"?([0-9-]+)/m)?.[1] ?? '');
}
// An /insights/<slug> link to a piece with no file yet (held back or not approved) is treated the same way.
const listings = new Set(['blog', 'guides', 'glossary', 'topics']);
const known = new Set(articles.map((a) => a.slug));
const isMissingArticle = (href) => {
  const m = href.match(/^\/insights\/([^/]+)$/);
  return !!m && !listings.has(m[1]) && !known.has(m[1]);
};
function unlinkUnpublished() {
  const walk = (node) => {
    if (!node.children) return;
    node.children = node.children.flatMap((child) => {
      if (child.type === 'element' && child.tagName === 'a') {
        const href = String(child.properties?.href ?? '').replace(/[#?].*$/, '').replace(/\/$/, '');
        if (unpublished.has(href) || isMissingArticle(href)) return child.children ?? [];
      }
      walk(child);
      return [child];
    });
  };
  return walk;
}

// Pages are served with a trailing slash and Netlify redirects the address without it, so every link written as
// /contact would cost a redirect. After the build, add the slash to internal links and to the addresses in the
// structured data, only where that page was really built. Source files can keep writing /contact.
const SITE = 'https://humanhorizon.io';
function trailingSlashLinks() {
  return {
    name: 'trailing-slash-links',
    hooks: {
      'astro:build:done': ({ dir }) => {
        const slash = (url) => {
          const [, origin, pathname, rest] = url.match(/^(https:\/\/humanhorizon\.io)?(\/[^?#]*)?(.*)$/);
          if (!pathname || pathname.startsWith('//') || pathname.endsWith('/')) return url;
          return existsSync(new URL(`.${pathname}/index.html`, dir)) ? `${origin ?? ''}${pathname}/${rest}` : url;
        };
        for (const f of readdirSync(dir, { recursive: true })) {
          if (!f.endsWith('.html')) continue;
          const file = new URL(f, dir);
          const html = readFileSync(file, 'utf8');
          const out = html
            .replace(/(<a\b[^>]*?\shref=")([^"]+)(")/g, (_, a, url, b) => a + slash(url) + b)
            .replace(/(<script type="application\/ld\+json"[^>]*>)([\s\S]*?)(<\/script>)/g, (_, a, json, b) =>
              a + json.replace(/"(https:\/\/humanhorizon\.io\/[^"\s]*)"/g, (_m, url) => `"${slash(url)}"`) + b);
          if (out !== html) writeFileSync(file, out);
        }
      },
    },
  };
}

export default defineConfig({
  site: SITE,
  markdown: { rehypePlugins: [unlinkUnpublished] },
  integrations: [sitemap({
    filter: (page) => !hidden.has(path(page)),
    serialize: (item) => {
      const d = lastmod.get(path(item.url));
      return d ? { ...item, lastmod: new Date(d).toISOString() } : item;
    },
  }), trailingSlashLinks()],
});
