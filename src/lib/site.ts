/**
 * Shared facts for pages, JSON-LD and llms.txt. Use APPS, appNames() and
 * allAppsPhrase() so the app count and name list follow the registry.
 *
 * HSR Utility is the brand for nav, hero, footer, page titles and meta. Use the
 * registered name and postal address on legal pages and in Organization JSON-LD.
 * Play review requires the legal identity and reachable contact on policy pages.
 *
 * Verify features in the app repos before adding claims such as saved favourites.
 * For Daily Passbook marketing use the full release description in
 * ~/DailyPassbook/docs/play-store/03-listing-text.md. Keep policy text app-specific.
 */

export const SITE_URL = 'https://hsrutility.com';
export const SUPPORT_EMAIL = 'support@hsrutility.com';
export const COPYRIGHT_YEAR = 2026;

/** Registered company. Use only in legal pages and Organization JSON-LD. */
export const LEGAL_NAME = 'HSR Utility Apps Private Limited';

/**
 * Play review and the payment aggregator need a reachable number on policies.
 * Display it as plain text, without a tel: link or JSON-LD telephone. Scrapers and
 * one-tap dialling can turn a compliance contact into an unwanted support hotline.
 */
export const SUPPORT_PHONE = '+91 8009191175';

/** Registered address. Field names mirror schema.org PostalAddress. */
export const ADDRESS = {
  streetAddress: 'A3002, Adonia Hiranandani, Garden, South AvenuePowai, Mumbai, Mumbai',
  addressLocality: 'Mumbai',
  addressRegion: 'Maharashtra',
  postalCode: '400076',
  addressCountry: 'IN',
};

/**
 * One entry per rendered line, so pages never hand-assemble the address.
 *
 * Every line but the last carries a trailing comma. The address is one continuous
 * string broken across lines, not a list of independent items — without the comma
 * the street line's final "Mumbai" runs straight into the next line's "Mumbai" and
 * reads as "Mumbai Mumbai". Display-only: ADDRESS itself stays punctuation-free so
 * the schema.org PostalAddress fields are clean.
 */
export const ADDRESS_LINES = [
  `${ADDRESS.streetAddress},`,
  `${ADDRESS.addressLocality}, ${ADDRESS.addressRegion}, ${ADDRESS.postalCode}`,
];

export const abs = (path: string) => new URL(path, SITE_URL).href;

export type AppStatus = 'live' | 'coming-soon';

export interface Shot {
  /** Filename in /assets, without extension — see src/lib/media.ts */
  file: string;
  /** Short caption shown under the card. */
  caption: string;
  /** Full alt text. These graphics have text baked in, so describe it. */
  alt: string;
}

export interface AppFact {
  slug: string;
  /** Eyebrow on the app's landing page, after "HSR Utility — ". */
  category: string;
  /** schema.org applicationCategory for the app's JSON-LD. */
  applicationCategory: string;
  name: string;
  /** Android applicationId. Named in the app's own legal pages, the way a Play
   *  reviewer expects a policy to identify which package it governs. */
  packageId: string;
  /** Sits under the name in nav and hero. Short. */
  tagline: string;
  /** One sentence. Used for meta description, schema, and the home card. */
  description: string;
  status: AppStatus;
  statusLabel: string;
  /** Kept in code but left out of the built site. Its pages live under src/pages/_<slug>/. */
  hidden?: boolean;
  playUrl?: string;
  icon: string;
  iconAlt: string;
  /** Accent wash behind the app's icon and hero — drawn from the icon art. */
  hue: string;
  /** Section heading on the app's own page. Written to appeal, not to recite specs. */
  featuresHeading: string;
  features: { title: string; body: string }[];
  /** Short chips under the hero. Every one must be verifiable in the app repo. */
  chips: string[];
  shots: Shot[];
  /** The closing slab on the app's landing page: how the app is paid for. */
  pricing: { heading: string; body: string };
  /** Where the in-app delete button lives, for the studio pages' per-app lines. */
  deletePath: string;
  /** Where the in-app cancel route lives. */
  cancelPath: string;
  /**
   * The app's own 1200x630 share card in public/, used by every page under /<slug>/.
   * Without it those pages share the studio card (/og.png). Use false to omit
   * the card while app-specific artwork is unavailable.
   */
  ogImage?: string | false;
  /**
   * Only the wallpaper apps have this: it feeds the shared legal templates in
   * src/pages/[app]/. An app without it writes its own
   * legal pages under src/pages/<slug>/. Use `wallpaperApps()` to iterate the
   * apps that have it.
   */
  legal?: LegalFacts;
}

/** An app that renders through the shared wallpaper legal templates. */
export type WallpaperApp = AppFact & { legal: LegalFacts };

/**
 * The handful of facts where the apps genuinely differ, pulled out so the legal
 * templates can stay app-agnostic instead of branching on `slug`.
 *
 * Verify fields against the app repo so a shared policy does not describe a
 * feature the app does not have.
 */
export interface LegalFacts {
  /** What the in-app upload screen accepts. Check the upload screen. */
  submissions: string;
  /** What the offline reminder scheduler actually produces. Absent where the app has none. */
  reminders?: string;
  /** True where the app offers an invite-and-reward scheme. */
  referrals: boolean;
  /**
   * Privacy-policy items only this app has, audited against the app repo. The
   * policy template appends them only for the app that needs the disclosures.
   */
  privacy?: {
    /** Month the policy text last changed, when later than the shared template's. */
    updated: string;
    collected: { title: string; body: string }[];
    /** Replaces the reminder-based "Not collected" line. */
    notCollected: string;
    /** Extra clause for the "Internet" permission row. */
    loads: string;
    /** Lead-in to the permission list, where one is asked without a user action. */
    permissionsIntro: string;
    /** Why the pre-Android-10 storage permission exists. */
    media: string;
    /** Why the notification permission is asked, and when. */
    notifications: string;
    /** Why the app runs at startup. */
    startup: string;
    permissions: [string, string][];
    thirdParties: { name: string; purpose: string; url: string }[];
    /** What PostHog measures in this app. */
    posthog: string;
    uses: string[];
  };
  /** How a wallpaper gets applied — the target-sheet vs system-chooser split. */
  applyBehaviour: string;
  /** Localisations, spelled out for prose. */
  languages: string;
  /**
   * True where the app fetches a display face from Google's font CDN on first
   * launch, which discloses the device IP before sign-in. Arul bundles its faces
   * and makes no such request.
   */
  googleFontsCdn: boolean;
  /** What the catalogue consists of, for the refund policy's free-tier line. */
  catalogue: string;
}

/* ── Billing ──────────────────────────────────────────────────────────────────
   Keep shared prices here so pages agree. Check Arul's Worker payment routes and
   PhonePe mandate, not database seed prices. A first-time subscriber gets the
   auto-reversed ₹2 PENNY_DROP and a one-day trial. A returning subscriber pays the
   full amount as a TRANSACTION with no trial.

   Daily Passbook uses the same figures: an auto-reversed ₹2 one-day UPI AutoPay
   trial and ₹199 monthly on a PhonePe mandate capped at ₹199. Use app-specific
   constants if its pricing diverges. */

export const MONTHLY_PRICE = '₹199';
export const TRIAL_DAYS = 1;

/** The mandate-setup debit. Named on every page that mentions the trial: the user
 *  SEES ₹2 leave the account on a screen that said "free", and an unexplained
 *  debit reads as a scam however well the rest of the page is written. */
export const MANDATE_VERIFY_AMOUNT = '₹2';

export const PAYMENT_PROVIDER = 'PhonePe';
export const SHARED_MESSAGE_RETENTION_DAYS = 90;

/**
 * The freemium line, worded identically wherever it appears.
 *
 * Two words are load-bearing. "Sharing" is scoped to wallpapers because ringtone
 * sharing is not a gated action — it does not exist. And it says "new accounts get
 * a free trial" rather than "after a free trial", because the trial is once per
 * user: someone who subscribed before is charged straight away with no trial.
 */
export const FREEMIUM_LINE =
  `Browsing and previewing is always free. Applying wallpapers, sharing them and setting ringtones are premium — ${MONTHLY_PRICE} a month, billed through UPI Autopay. New accounts get a free trial; setting up the mandate takes a ${MANDATE_VERIFY_AMOUNT} verification debit that is reversed automatically.`;

export const FREEMIUM_SHORT = 'Free to browse, premium to apply.';

export const ARUL: AppFact = {
  slug: 'arul',
  name: 'Arul',
  category: 'South Indian wallpapers',
  applicationCategory: 'LifestyleApplication',
  packageId: 'com.hsrutility.arul',
  tagline: 'Six collections, endlessly scrollable',
  description:
    'Arul is an Android app for South Indian devotional wallpapers — a shorts-style feed of still and live wallpapers across six collections, plus ringtones and a place to send in your own.',
  status: 'live',
  statusLabel: 'Live on Google Play',
  playUrl: 'https://play.google.com/store/apps/details?id=com.hsrutility.arul',
  icon: 'arul.png',
  iconAlt: 'Arul app icon — a gold gopuram temple tower on deep crimson',
  hue: '158 26 40',
  featuresHeading: 'Built around the feed.',
  chips: ['Six collections', '6 Indian languages', 'Free to browse'],
  features: [
    {
      title: 'A feed, not a grid',
      body: 'A vertical feed of South Indian devotional wallpapers — stills and live video together. Scroll, stop, apply.',
    },
    {
      title: 'Six collections',
      body: 'Amman, Ayyappan, Murugan, Perumal, Sivan and Temples. When you know what you came for, skip the feed and go straight to it.',
    },
    {
      // Still wallpapers use the app's own target sheet; LIVE wallpapers hand off
      // to Android's chooser, which decides the target itself. Do not flatten this.
      title: 'Home screen, lock screen, or both',
      body: 'Pick where a still wallpaper lands before you apply it. Live wallpapers hand off to Android’s own chooser, which asks you there.',
    },
    {
      title: 'Ringtones alongside',
      body: 'The same library approach as the wallpapers: browse, preview, set. No hunting through file managers.',
    },
    {
      title: 'Send one in',
      body: 'Have a wallpaper worth sharing? Submit it from inside the app. Every submission is reviewed by hand before it can appear.',
    },
    {
      title: 'Reminders that stay on your device',
      body: 'Weekly and festival reminders run fully offline. No location, no push service — nothing leaves the phone to make them work.',
    },
    {
      title: 'Reads in your language',
      body: 'Localised into six Indian languages, so the app speaks the language the art belongs to.',
    },
  ],
  pricing: { heading: 'Free to browse, premium to apply', body: FREEMIUM_LINE },
  deletePath: 'Settings → Delete account',
  cancelPath: 'Settings → your plan → Cancel',
  legal: {
    submissions: 'a wallpaper',
    referrals: false,
    // Verify against Arul's merged manifest, Worker rashifal, geo and push routes,
    // and analytics docs so the policy describes what the shipped app does.
    privacy: {
      updated: 'November 2026',
      collected: [
        {
          title: 'Rashifal birth details',
          body: 'If you use Rashifal: the birth date, birth time (optional) and birth place you enter, the time zone of that place, and the moon sign worked out from them. They are used only to show your daily rashifal, never appear in analytics, and are deleted with your account.',
        },
        {
          title: 'Notifications',
          body: 'A push-notification token and an app-installation ID from Firebase Cloud Messaging, linked to your account, so we can send you devotional updates and offers. You can switch notifications off in Android settings at any time.',
        },
        {
          title: 'Approximate region',
          body: 'Your country and state, worked out from your IP address when the app first opens. It picks the artwork you see first and is read in aggregate analytics. Never your city, coordinates or postcode.',
        },
      ],
      notCollected:
        'No precise location — the app never requests the location permission. No phone number, no contacts. Jaap counts are not stored on our servers.',
      loads: 'Loading wallpapers, ringtones, status clips, jaap chants, your rashifal and your account.',
      permissionsIntro:
        'Notifications are asked once, after you first sign in. Every other permission is requested when you choose an action that needs it. None is asked at launch:',
      media:
        'Registering a ringtone you set, saving a status clip to your gallery, and picking a file when you submit a wallpaper. Unused on Android 10 and newer.',
      notifications:
        'Devotional updates and offers we send, the Quick Access shortcut bar, and the playback control while a jaap chant plays. Asked once, after you first sign in, never at launch.',
      startup: 'Putting the Quick Access shortcut bar back after a restart.',
      permissions: [
        [
          'Foreground service (media playback)',
          'Keeping a jaap chant you started playing, with its notification control, after you leave the app. It stops when the chant stops.',
        ],
      ],
      thirdParties: [
        {
          name: 'Google Firebase — Cloud Messaging',
          purpose: 'Delivering push notifications.',
          url: 'https://firebase.google.com/support/privacy',
        },
      ],
      posthog: 'Product analytics for sign-in, the free trial and the main features.',
      uses: [
        'Showing your daily rashifal from the birth details you give.',
        'Sending notifications about new content and offers.',
      ],
    },
    applyBehaviour:
      'Still wallpapers let you pick home screen, lock screen or both before you apply; live wallpapers hand off to Android’s own wallpaper chooser, which asks you there.',
    languages: 'six Indian languages',
    googleFontsCdn: false,
    catalogue: 'South Indian devotional wallpapers, live video wallpapers and ringtones',
  },
  shots: [
    {
      file: 'arul-sacred-wallpaper-collections',
      caption: 'Six collections',
      alt: 'Arul promotional graphic: "Six sacred collections — Amman, Ayyappan, Murugan, Perumal, Sivan, Temples", showing two phones browsing devotional wallpapers with the apply-wallpaper sheet open.',
    },
    {
      file: 'arul-full-hd-live-wallpapers',
      caption: 'Full HD live wallpapers',
      alt: 'Arul promotional graphic for full HD live wallpapers, showing phones playing high-definition moving wallpapers.',
    },
    {
      file: 'arul-devotional-live-wallpapers',
      caption: 'Devotional live wallpapers',
      alt: 'Arul promotional graphic for devotional live wallpapers, showing animated deity wallpapers on phone screens.',
    },
    {
      file: 'arul-temple-night-wallpapers',
      caption: 'Temple wallpapers',
      alt: 'Arul promotional graphic for temple wallpapers, showing illuminated South Indian temple imagery on phone screens.',
    },
    {
      file: 'arul-wallpaper-preview-and-apply',
      caption: 'Preview, then apply',
      alt: 'Arul promotional graphic for wallpaper preview and apply, showing the sheet that lets you choose home screen, lock screen or both.',
    },
    {
      file: 'arul-sacred-ringtones',
      caption: 'Ringtone library',
      alt: 'Arul promotional graphic for its devotional ringtone library, showing the browse-and-preview screen.',
    },
    {
      file: 'arul-language-and-community-uploads',
      caption: 'Languages & uploads',
      alt: 'Arul promotional graphic for language selection and community uploads, showing localisation options and the wallpaper submission screen.',
    },
  ],
};


const passbookFeatures = {
  passbook: {
    title: 'One passbook',
    body: 'Every debit and credit from your bank messages, grouped by account, with search and dates. Nothing to type in.',
  },
  voice: {
    title: 'Hear every debit and credit',
    body: 'Each debit or credit is announced as it happens, in your chosen voice language. It works even when your phone is on Do Not Disturb, and you can turn it off.',
  },
  export: {
    title: 'Export your passbook',
    body: 'Share your passbook as a PDF file whenever you need it.',
  },
  languages: {
    title: 'Ten languages',
    body: 'English, Hindi, Bengali, Tamil, Telugu, Marathi, Gujarati, Kannada, Malayalam and Punjabi.',
  },
  privacy: {
    title: 'Your history stays on your phone',
    body: 'Reading, parsing and your payment history stay on your phone, and the app has no ads. Personal messages are ignored, and one-time passcode messages are never sent.',
  },
};

export const DAILYPASSBOOK: AppFact = {
  slug: 'dailypassbook',
  hidden: true,
  name: 'AutoPay Tracker',
  category: 'Money management',
  applicationCategory: 'FinanceApplication',
  packageId: 'app.awaazpay.android',
  // Every word below comes from the Play listing's full description. It is
  // SMS-based money management: never call it an "SMS reader", "SMS alerts" or
  // "text to voice" (Play's SMS policy). The release build hides the widget,
  // summaries, categories, backup and Alert Reliability — do not mention them.
  tagline: 'Your money, tracked without typing',
  description:
    'AutoPay Tracker is an Android app that builds a passbook of your bank debits and credits from the transaction messages on your phone, tracks your UPI autopays and EMIs, and reminds you before each one is due.',
  status: 'live',
  statusLabel: 'Live on Google Play',
  playUrl: 'https://play.google.com/store/apps/details?id=app.awaazpay.android',
  icon: 'dailypassbook.png',
  iconAlt:
    'AutoPay Tracker app icon — a white chat bubble with a green rupee sign, sound waves and a calendar check, on green',
  hue: '38 198 218',
  featuresHeading: 'Every payment, accounted for.',
  chips: ['10 languages', 'No ads', 'History stays on your phone'],
  features: [
    passbookFeatures.passbook,
    {
      title: 'Autopays and EMIs',
      body: 'Your UPI autopay mandates, EMIs and subscriptions in one place, each with its due date.',
    },
    {
      title: 'Reminders before every due date',
      body: 'Alerts before autopay, EMI and bill due dates, including the reminder messages your bank sends — so a payment never surprises you.',
    },
    passbookFeatures.voice,
    passbookFeatures.export,
    passbookFeatures.languages,
    passbookFeatures.privacy,
  ],
  pricing: {
    heading: 'A plan, from day one',
    body: `A plan is required to use the app, and you sign in with Truecaller or your phone number. Start with a ${TRIAL_DAYS}-day trial for ${MANDATE_VERIFY_AMOUNT} — the ${MANDATE_VERIFY_AMOUNT} is refunded — then ${MONTHLY_PRICE} a month by UPI AutoPay through ${PAYMENT_PROVIDER}. Cancel any time in the app.`,
  },
  deletePath: 'Settings → Need Help → Delete Account',
  cancelPath: 'Settings → Premium → Cancel Plan',
  ogImage: '/dailypassbook-og.png',
  shots: [
    {
      file: 'dailypassbook-passbook',
      caption: 'One passbook',
      alt: 'AutoPay Tracker screenshot: "A passbook that fills itself — Every debit and credit from your bank messages, by account", showing the Passbook screen with total credits and debits, account cards and a list of transactions.',
    },
    {
      file: 'dailypassbook-autopays',
      caption: 'All your autopays',
      alt: 'AutoPay Tracker screenshot: "All your AutoPays in one place — UPI mandates and subscriptions with due dates", showing the Your Autopays screen with voice settings, a monthly total, an upcoming-payments banner and each autopay with its due date.',
    },
    {
      file: 'dailypassbook-transaction',
      caption: 'Full details',
      alt: 'AutoPay Tracker screenshot: "Every detail, one tap away — Amount, reference and date for each payment", showing a Transaction Details dialog over the passbook.',
    },
    {
      file: 'dailypassbook-upcoming',
      caption: 'Reminders before dues',
      alt: 'AutoPay Tracker screenshot: "Reminded before every due date — No AutoPay, EMI or bill catches you off guard", showing the Upcoming Payments screen with a total, due dates, days left, and Dismiss and Mark Paid buttons.',
    },
    {
      file: 'dailypassbook-voice',
      caption: 'Spoken alerts',
      alt: 'AutoPay Tracker screenshot: "Hear your money move — Each debit and credit spoken in your language", showing the Voice settings sheet with switches for credit, debit and upcoming-payment announcements and a voice language picker.',
    },
    {
      file: 'dailypassbook-languages',
      caption: '10 languages',
      alt: 'AutoPay Tracker screenshot: "In your own language — The app and its voice in 10 Indian languages", showing the Select Language sheet with English, Hindi, Bengali, Tamil, Telugu, Marathi, Gujarati, Kannada, Malayalam and Punjabi.',
    },
  ],
};

const passbookCloneSlug = 'alertpassbook';
const passbookCloneName = 'Daily Passbook';
const passbookClonePackageId = 'com.hsrutility.alertpassbook';

export const PASSBOOK_CLONE: AppFact = {
  slug: passbookCloneSlug,
  hidden: true,
  name: passbookCloneName,
  category: DAILYPASSBOOK.category,
  applicationCategory: DAILYPASSBOOK.applicationCategory,
  packageId: passbookClonePackageId,
  tagline: DAILYPASSBOOK.tagline,
  description: `${passbookCloneName} is an Android app that builds a passbook of your bank debits and credits from the transaction messages on your phone, and can announce each debit or credit in your chosen voice language.`,
  status: 'live',
  statusLabel: 'Live on Google Play',
  playUrl: `https://play.google.com/store/apps/details?id=${passbookClonePackageId}`,
  icon: `${passbookCloneSlug}.png`,
  iconAlt: `${passbookCloneName} app icon — a white passbook with a cyan rupee sign, bookmark and sound waves, on navy`,
  hue: DAILYPASSBOOK.hue,
  featuresHeading: DAILYPASSBOOK.featuresHeading,
  chips: DAILYPASSBOOK.chips,
  features: Object.values(passbookFeatures),
  pricing: DAILYPASSBOOK.pricing,
  deletePath: DAILYPASSBOOK.deletePath,
  cancelPath: DAILYPASSBOOK.cancelPath,
  // The existing app's promotional art depicts its own branding and features.
  shots: [],
  ogImage: false,
};

export const ALL_APPS: AppFact[] = [ARUL, DAILYPASSBOOK, PASSBOOK_CLONE];

/** The apps the built site shows. */
export const APPS: AppFact[] = ALL_APPS.filter((a) => !a.hidden);

/** False while every money app is hidden, so studio copy drops money-app lines. */
export const HAS_MONEY_APPS = APPS.some((a) => a.legal === undefined);

/** Canonical descriptor. Reused verbatim in copy and schema — entity resolution
 *  rewards exact repetition, and it keeps the two from drifting. */
export const ORG_DESCRIPTION = HAS_MONEY_APPS
  ? 'HSR Utility is an indie Android studio making wallpaper, ringtone and money-management apps for specific audiences.'
  : 'HSR Utility is an indie Android studio making wallpaper and ringtone apps for specific audiences.';

/* ── Copy helpers ─────────────────────────────────────────────────────────────
   Everything that would otherwise bake the app count into a sentence. */

const NUMBER_WORDS = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven'];

/** "one" / "two" / "three" … falls back to digits past seven. */
export const numberWord = (n: number) => NUMBER_WORDS[n] ?? String(n);

/** Joins app names as a conjunction. */
export const appNames = (apps: AppFact[] = APPS) =>
  new Intl.ListFormat('en', { style: 'long', type: 'conjunction' }).format(apps.map((a) => a.name));

/** "Both apps" while there are exactly two; "All our apps" once there are more. */
export const allAppsPhrase = (apps: AppFact[] = APPS) =>
  apps.length === 2 ? 'Both apps' : 'All our apps';

/** Lowercase form for mid-sentence use. */
export const allAppsPhraseLower = (apps: AppFact[] = APPS) =>
  apps.length === 2 ? 'both apps' : 'all our apps';

/** Names the Android apps for the legal pages' defined term. */
export const appsLegalPhrase = (apps: AppFact[] = APPS) =>
  `our Android ${apps.length === 1 ? 'application' : 'applications'} ${appNames(apps)}`;

export const liveApps = () => APPS.filter((a) => a.status === 'live');
export const upcomingApps = () => APPS.filter((a) => a.status === 'coming-soon');

/** The apps that render through the shared wallpaper legal templates in src/pages/[app]/. */
export const wallpaperApps = (): WallpaperApp[] =>
  APPS.filter((a): a is WallpaperApp => a.legal !== undefined);

/** The apps that do not — each writes its own legal pages under src/pages/<slug>/. */
export const otherApps = () => APPS.filter((a) => a.legal === undefined);

/** Joins app names as a disjunction. */
export const appNamesOr = (apps: AppFact[] = APPS) =>
  new Intl.ListFormat('en', { style: 'long', type: 'disjunction' }).format(apps.map((a) => a.name));

/* ── Per-app legal pages ──────────────────────────────────────────────────────
   The app sub-site treats its landing page and four policies as one scoped set.
   Keep privacy first in the footer and related links because a Play reviewer
   opens it first. See AGENTS.md for app-page isolation. */

export interface LegalDoc {
  /** Path segment under /<app-slug>/. Matches the slugs the Play Console fields
   *  and store listings point at — spell them out, never abbreviate. */
  slug: string;
  label: string;
  /** Used in <title> and the related-links row. */
  short: string;
}

export const LEGAL_DOCS: LegalDoc[] = [
  { slug: 'privacy-policy', label: 'Privacy Policy', short: 'Privacy' },
  { slug: 'terms', label: 'Terms & Conditions', short: 'Terms' },
  { slug: 'refund-policy', label: 'Refund Policy', short: 'Refunds' },
  { slug: 'how-to-delete-account', label: 'How to Delete Your Account', short: 'Delete account' },
];

/** Trailing slash on purpose. Astro serves these as directories and 308s the
 *  slash-less form — an in-app WebView that follows the redirect shows the user a
 *  URL that is not the one the app asked for, and `curl` without `-L` finds
 *  nothing at all. Every reference to these paths goes through this helper. */
export const legalPath = (app: AppFact, doc: LegalDoc | string) =>
  `/${app.slug}/${typeof doc === 'string' ? doc : doc.slug}/`;

/** The related-links row at the foot of one legal page: its siblings, never itself. */
export const legalSiblings = (app: AppFact, current: string) =>
  LEGAL_DOCS.filter((d) => d.slug !== current).map((d) => ({
    label: d.label,
    href: legalPath(app, d),
  }));
