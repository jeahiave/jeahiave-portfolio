// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import icon from 'astro-icon';

// https://astro.build/config
export default defineConfig({
  site: 'https://jeahiave.promarketa.com',
  integrations: [
    icon(),
    sitemap({
      // Exclude printable /cv (contains direct-contact phone PII) and redirect routes from search sitemaps.
      filter: (page) =>
        !page.endsWith('/cv/') &&
        !page.endsWith('/cv') &&
        !page.endsWith('/resume/') &&
        !page.endsWith('/resume'),
    }),
  ],
  // PORTFOLIO-PROFILE §2: the "Full CV / Resume" CTA points to /resume.
  redirects: {
    '/resume': '/cv',
  },
  security: {
    csp: {
      algorithm: 'SHA-256',
      directives: [
        "default-src 'self'",
        "img-src 'self' data:",
        "font-src 'self'",
        "connect-src 'self'",
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'self'",
      ],
      scriptDirective: {
        resources: [{ resource: "'none'", kind: 'attribute' }],
      },
      styleDirective: {
        resources: [{ resource: "'unsafe-inline'", kind: 'attribute' }],
      },
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
