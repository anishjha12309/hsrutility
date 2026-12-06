# Site reference

## App routes and assets

- Register each app in `APPS` so the studio home card and unscoped nav and footer follow the roster. The studio home, support, refund, account deletion, terms, privacy, cookie policy, 404 and `/llms.txt` use the app registry or its helpers. [App facts](../src/lib/site.ts)
- Use `AppFact.category` for the app landing eyebrow and `pricing` for its closing section. The studio pricing strip groups all of `APPS` by `app.pricing.body`. The support FAQ still uses `wallpaperApps()` for wallpaper names. [App landing](../src/pages/%5Bapp%5D/index.astro), [studio home](../src/pages/index.astro), [support FAQ](../src/pages/support.astro)
- Use each app's `applicationCategory` in JSON-LD. The studio home uses `APPS.map(appSchema)` so new apps join the same graph. [Schema](../src/lib/schema.ts)
- Daily Passbook (`DAILYPASSBOOK`) covers spoken bank-payment alerts and autopay and EMI reminders. Keep `dailypassbook` as the slug and `app.awaazpay.android` in both `packageId` and the Play URL because a published ID is immutable. AlertPassbook is `/alertpassbook/` and uses `com.hsrutility.alertpassbook`. It is not the legacy `/alertpaisa/` slug. [App facts](../src/lib/site.ts)
- Resolve app media through the media registry. The Daily Passbook icon is [dailypassbook.png](../assets/dailypassbook.png) and the share card is [dailypassbook-og.png](../public/dailypassbook-og.png). When replacing screenshots, review `featuresHeading` and gallery alt text together. The gallery includes [dailypassbook-languages](../assets/dailypassbook-languages.png). [Media registry](../src/lib/media.ts), [gallery facts](../src/lib/site.ts)
- Set the optional `AppFact.ogImage` for a sub-site's share card. `Layout` uses `scope.ogImage` across that sub-site. Arul and studio pages use `/og.png`. The icon generator makes the studio card and keeps the subline “Wallpapers, live wallpapers and ringtones.” Use the shared studio stylesheet and self-hosted Instrument Serif, Instrument Sans and IBM Plex Mono for Daily Passbook. [Layout](../src/layouts/Layout.astro), [icon generator](../scripts/generate-icons.mjs), [styles](../src/styles/global.css), [fonts](../src/styles/fonts.css)

## Policies

- Use the app-specific public policies on `hsrutility.com`. The app server at `awaazpay-api.hsrutility.com` is separate. The Daily Passbook app repo's `web/wrangler.toml` assigns the custom domain to its production Worker `awaazpay-dev`, not this site.
- Use `WallpaperApp` and `wallpaperApps()` for apps with `AppFact.legal`. The four shared legal templates under `src/pages/[app]/` use `wallpaperApps()` in `getStaticPaths` and `WallpaperApp` props. Keep `FREEMIUM_LINE` with shared billing facts for wallpaper pricing. Use `otherApps()` for apps without `legal`, `appNamesOr()` for a disjunctive list, and the app's `deletePath` and `cancelPath` for the in-app routes. [App facts](../src/lib/site.ts), [wallpaper templates](../src/pages/%5Bapp%5D/)
- Keep the Daily Passbook landing page at `/dailypassbook/` and its `privacy-policy`, `terms`, `refund-policy` and `how-to-delete-account` pages under its own slug. As a money app without `AppFact.legal`, it uses app-specific policy text, not the shared wallpaper templates. Arul and Daily Passbook use `LegalContact` for `support@hsrutility.com`, the legal name, postal address and phone. [Daily Passbook policies](../src/pages/dailypassbook/), [shared contact](../src/components/LegalContact.astro)

## Legacy redirects

- Keep all 20 `/awaazpay` and `/alertpaisa` variants. For each slug, the landing and four policy paths with and without a trailing slash use direct Cloudflare Pages 301s to the matching `/dailypassbook/` destinations. Astro provides static meta-refresh fallbacks for local preview and other hosts. Installed builds, the Play listing, Truecaller and Meta can still use these URLs. On a rename, repoint every existing line to the new slug and add the outgoing slug's paths to both files. Never remove a legacy path or chain redirects. [Pages rules](../public/_redirects), [Astro fallback](../astro.config.mjs)
- Keep `/privacy` and `/privacy/` resolving to the studio privacy policy for installed Arul and Pakiza builds. This keeps legacy in-app policy readers working without restoring removed app pages. [Pages rules](../public/_redirects), [Astro fallback](../astro.config.mjs)

## Pakiza exclusion

- Keep Pakiza out of `APPS`, assets and media, schema, studio home, support and account-deletion copy, `/llms.txt`, the share card and built app pages. The owner does not endorse it and does not want the studio to present an Islamic and a Hindu app side by side. Leave `/pakiza/` URLs at 404 unless the owner decides to redirect them. Check the built pages and [app registry](../src/lib/site.ts).
