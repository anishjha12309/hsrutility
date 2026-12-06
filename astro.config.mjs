import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import { LEGAL_DOCS, PASSBOOK_CLONE, legalPath } from './src/lib/site.ts';

const placeholderLegalRoutes = {
  name: 'placeholder-legal-routes',
  hooks: {
    'astro:config:setup': ({ injectRoute }) => {
      // Astro skips underscore-prefixed directories in src/pages. Register the
      // literal placeholder URLs until a normal slug allows filesystem routing.
      if (!PASSBOOK_CLONE.slug.startsWith('_')) return;
      for (const doc of LEGAL_DOCS) {
        injectRoute({
          pattern: legalPath(PASSBOOK_CLONE, doc).slice(0, -1),
          entrypoint: new URL(`./src/pages/${PASSBOOK_CLONE.slug}/${doc.slug}.astro`, import.meta.url),
        });
      }
    },
  },
};

export default defineConfig({
  // Canonical origin. Required by @astrojs/sitemap and by the canonical/OG tags in
  // Layout.astro — without it, Astro.site is undefined and both break.
  site: 'https://hsrutility.com',

  integrations: [placeholderLegalRoutes, sitemap()],

  // Astro emits meta-refresh fallbacks for local preview and other hosts.
  // Keep these in sync with the Cloudflare 301s in public/_redirects. See docs/site.md.
  redirects: {
    '/privacy': '/privacy-policy',
    '/awaazpay': '/dailypassbook/',
    '/awaazpay/privacy-policy': '/dailypassbook/privacy-policy/',
    '/awaazpay/terms': '/dailypassbook/terms/',
    '/awaazpay/refund-policy': '/dailypassbook/refund-policy/',
    '/awaazpay/how-to-delete-account': '/dailypassbook/how-to-delete-account/',
    '/alertpaisa': '/dailypassbook/',
    '/alertpaisa/privacy-policy': '/dailypassbook/privacy-policy/',
    '/alertpaisa/terms': '/dailypassbook/terms/',
    '/alertpaisa/refund-policy': '/dailypassbook/refund-policy/',
    '/alertpaisa/how-to-delete-account': '/dailypassbook/how-to-delete-account/',
  },


  // Use Tailwind 4's Vite plugin rather than the deprecated @astrojs/tailwind integration.
  vite: {
    plugins: [tailwindcss()],
  },

  build: {
    // Inline the stylesheet rather than shipping a separate render-blocking <link>.
    // Astro's default ('auto') only inlines under 4kB; ours is larger but still small
    // enough that inlining beats an extra round trip on a throttled mobile connection.
    inlineStylesheets: 'always',
  },

  image: {
    // Provide responsive app icons and screenshots. AVIF first, WebP fallback.
    responsiveStyles: true,
  },
});
