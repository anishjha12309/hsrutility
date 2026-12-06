/**
 * Shared JSON-LD (schema.org) builders.
 *
 * Use @id links so search and answer engines resolve one entity graph. The
 * organization publishes the website and each app. Pages reference the entities
 * they describe. Use the brand for Organization.name and the registered identity
 * for legalName and address.
 *
 * Omit Organization.telephone so lead scrapers and knowledge-panel Call buttons
 * do not turn the policy contact into a hotline. Add sameAs only for verified
 * social profiles and aggregateRating or review only with real Play Store data.
 */

import {
  SITE_URL,
  SUPPORT_EMAIL,
  LEGAL_NAME,
  ADDRESS,
  ORG_DESCRIPTION,
  abs,
  ARUL,
  DAILYPASSBOOK,
  type AppFact,
} from './site';

const ORG_ID = `${SITE_URL}/#organization`;
const SITE_ID = `${SITE_URL}/#website`;

export { SITE_URL, ORG_DESCRIPTION, abs };

export const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': ORG_ID,
  name: 'HSR Utility',
  legalName: LEGAL_NAME,
  url: `${SITE_URL}/`,
  logo: abs('/icon-512.png'),
  email: SUPPORT_EMAIL,
  address: {
    '@type': 'PostalAddress',
    ...ADDRESS,
  },
  foundingDate: '2026',
  description: ORG_DESCRIPTION,
};

export const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': SITE_ID,
  url: `${SITE_URL}/`,
  name: 'HSR Utility',
  description: ORG_DESCRIPTION,
  publisher: { '@id': ORG_ID },
  inLanguage: 'en',
};

/**
 * Describe each app as an entity. `offers` describes the free download, not the
 * in-app premium tier or plan. Use each app's applicationCategory and omit ratings
 * rather than inventing data to qualify for rich results.
 */
export const appSchema = (app: AppFact) => ({
  '@context': 'https://schema.org',
  '@type': 'MobileApplication',
  '@id': `${abs(`/${app.slug}`)}#app`,
  name: app.name,
  url: abs(`/${app.slug}`),
  description: app.description,
  applicationCategory: app.applicationCategory,
  operatingSystem: 'ANDROID',
  publisher: { '@id': ORG_ID },
  author: { '@id': ORG_ID },
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'INR',
  },
  ...(app.playUrl ? { installUrl: app.playUrl, downloadUrl: app.playUrl } : {}),
});

export const arulAppSchema = appSchema(ARUL);
export const dailypassbookAppSchema = appSchema(DAILYPASSBOOK);

type Crumb = { name: string; path?: string };

/** Breadcrumbs. Google's guidance: the last item may omit `item` (it's the current page). */
export const breadcrumbSchema = (crumbs: Crumb[]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: crumbs.map((crumb, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: crumb.name,
    ...(crumb.path ? { item: abs(crumb.path) } : {}),
  })),
});

export const webPageSchema = (opts: { path: string; name: string; description: string }) => ({
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  '@id': `${abs(opts.path)}#webpage`,
  url: abs(opts.path),
  name: opts.name,
  description: opts.description,
  isPartOf: { '@id': SITE_ID },
  about: { '@id': ORG_ID },
  inLanguage: 'en',
});

/**
 * Build FAQPage from the array that renders the visible FAQ. The text must match
 * for search guidelines, and it gives answer engines the same source as readers.
 */
export const faqPageSchema = (faqs: { q: string; a: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((faq) => ({
    '@type': 'Question',
    name: faq.q,
    acceptedAnswer: { '@type': 'Answer', text: faq.a },
  })),
});
