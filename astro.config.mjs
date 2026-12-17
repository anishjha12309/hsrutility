import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  // Canonical origin. Required by @astrojs/sitemap and by the canonical/OG tags in
  // Layout.astro — without it, Astro.site is undefined and both break.
  site: 'https://hsrutility.com',

  integrations: [sitemap()],

  // Astro emits meta-refresh fallbacks for local preview and other hosts.
  // Keep these in sync with the Cloudflare 301s in public/_redirects. See docs/site.md.
  redirects: {
    '/privacy': '/privacy-policy',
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
