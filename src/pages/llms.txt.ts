import type { APIRoute } from 'astro';
import {
  ADDRESS_LINES, APPS, ARUL, DAILYPASSBOOK, LEGAL_DOCS, LEGAL_NAME, MANDATE_VERIFY_AMOUNT,
  MONTHLY_PRICE, ORG_DESCRIPTION, PAYMENT_PROVIDER, SITE_URL, SUPPORT_EMAIL, abs, appNames, legalPath,
  otherApps, HAS_MONEY_APPS,
} from '../lib/site';

const moneyApps = appNames(otherApps());
const statusLine = (app: (typeof APPS)[number]) =>
  `**Status: ${app.statusLabel}**${app.playUrl ? ` — ${app.playUrl}` : ''}`;

const appListings = APPS.map((app) => {
  const detail = app === ARUL
    ? 'South Indian wallpapers. Shorts-style feed of static and live wallpapers, category browse, ringtones, and upload-your-own-wallpaper submissions.'
    : app === DAILYPASSBOOK
      ? `${app.description} It tracks subscriptions and bills as well, and can announce each debit or credit aloud in a chosen voice language, even on Do Not Disturb. It is not a bank, moves no money, and gives no financial advice.`
      : app.description;
  const extras = app.legal ? '' : ` ${app.features.filter(({ title }) => ['Export your passbook', 'Ten languages', 'Your history stays on your phone'].includes(title)).map(({ body }) => body).join(' ')}`;
  return `  - **${app.name}** — ${detail}${extras}\n    ${statusLine(app)}`;
}).join('\n');

const appSections = APPS.map((app) => {
  const docs = LEGAL_DOCS.map((doc) => `- [${doc.label}](${abs(legalPath(app, doc))})`).join('\n');
  const landingDetails = app.shots.length ? 'Features, screenshots and Google Play link.' : 'Features, pricing and Google Play link.';
  return `### ${app.name}\n\n- [${app.name}](${abs(`/${app.slug}/`)}): ${landingDetails}\n${docs}`;
}).join('\n\n');

export const GET: APIRoute = () => new Response(`# HSR Utility

> ${ORG_DESCRIPTION} Its ${APPS.length === 1 ? 'app is' : 'apps are'} ${appNames()}. The studio itself has no religious affiliation.

## Key facts

- **Studio:** HSR Utility. Indie Android studio, founded 2026. HSR Utility is the brand
  name, and the registered company behind it is **${LEGAL_NAME}**,
  ${ADDRESS_LINES.join(' ')}, India.
- **Apps** — all Android-only (${ARUL.name} built with Flutter${HAS_MONEY_APPS ? `, ${DAILYPASSBOOK.name} native Kotlin` : ''}):
${appListings}
- **Model (${ARUL.name}):** browsing and previewing is always free. Applying wallpapers, setting
  ringtones and sharing are premium — ${MONTHLY_PRICE}/month, billed via a ${PAYMENT_PROVIDER} UPI AutoPay
  mandate rather than Google Play billing. New accounts get a one-day free trial.
  Approving the mandate takes a ${MANDATE_VERIFY_AMOUNT} verification debit that the bank reverses
  automatically. **Payments already taken are strictly non-refundable**. Cancelling
  is instant from inside the app and stops all future charges.
${HAS_MONEY_APPS ? `- **Model (${moneyApps}):** ${DAILYPASSBOOK.pricing.body} This is not Google Play billing.
  One trial per phone number. Cancel in the app (${DAILYPASSBOOK.cancelPath}).
  Payments already taken are not refunded. Failed, duplicate or wrong debits are.
` : ''}- **Sign-in:** ${ARUL.name} uses Google Sign-In (name, email, profile photo).${HAS_MONEY_APPS ? ` ${moneyApps} use
  Truecaller or a phone number and a one-time code.` : ''} No password is required.
- **Account deletion:** instant from inside ${HAS_MONEY_APPS ? `any app (${ARUL.name}: ${ARUL.deletePath},
  ${moneyApps}: ${DAILYPASSBOOK.deletePath}). Email ${SUPPORT_EMAIL}
  as a fallback if the app is uninstalled (for the money apps, include the
  phone number you signed in with).` : `the app (${ARUL.deletePath}). Email ${SUPPORT_EMAIL}
  as a fallback if the app is uninstalled.`}
- **Contact:** ${SUPPORT_EMAIL} — replies within 48 hours. Support is email-only.
- **This website:** no analytics, no cookies, no third-party requests of any kind.

## Pages

Each app is a self-contained sub-site. Its pages describe that app alone, link only
to its own site pages, and do not cross-reference the other apps.

- [Home](${SITE_URL}/): HSR Utility and its apps — positioning and overview.
- [Support & FAQ](${SITE_URL}/support): Questions about content, pricing, sign-in, Android support, and reporting bugs.
- [Delete My Account](${SITE_URL}/delete-account): How to permanently delete an account and its data.

### Website policies (about hsrutility.com itself, not the apps)

- [Privacy Policy](${SITE_URL}/privacy-policy/): The website collects nothing — no analytics, no cookies, no third-party requests.
- [Terms & Conditions](${SITE_URL}/terms/): Permitted use, intellectual property, third-party links, liability.
- [Cookie Policy](${SITE_URL}/cookie-policy/): No cookies are set. One local-storage key holds the theme preference.
- [Refund Policy](${SITE_URL}/refund-policy/): The studio-wide no-refund position and how to cancel.

${appSections}
`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
