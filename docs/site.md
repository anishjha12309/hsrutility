# Site reference

## App routes and assets

- Set `AppFact.hidden` to keep an app in code but out of the build. `APPS` drops hidden apps, and the app's own pages move to `src/pages/_<slug>/` so Astro skips them. To restore an app, remove the flag and rename its folder back.
- Register each app in `APPS` so the studio home card and unscoped nav and footer follow the roster. The studio home, support, refund, account deletion, terms, privacy, cookie policy, 404 and `/llms.txt` use the app registry or its helpers. [App facts](../src/lib/site.ts)
- Use `AppFact.category` for the app landing eyebrow and `pricing` for its closing section. The studio pricing strip groups all of `APPS` by `app.pricing.body`. The support FAQ still uses `wallpaperApps()` for wallpaper names. [App landing](../src/pages/%5Bapp%5D/index.astro), [studio home](../src/pages/index.astro), [support FAQ](../src/pages/support.astro)
- Use each app's `applicationCategory` in JSON-LD. The studio home uses `APPS.map(appSchema)` so new apps join the same graph. [Schema](../src/lib/schema.ts)
- Resolve app media through the media registry. When replacing screenshots, review `featuresHeading` and gallery alt text together. [Media registry](../src/lib/media.ts), [gallery facts](../src/lib/site.ts)
- Set the optional `AppFact.ogImage` for a sub-site's share card. `Layout` uses `scope.ogImage` across that sub-site. Arul and studio pages use `/og.png`. The icon generator makes the studio card and keeps the subline “Wallpapers, live wallpapers and ringtones.” Use the shared studio stylesheet and self-hosted Instrument Serif, Instrument Sans and IBM Plex Mono. [Layout](../src/layouts/Layout.astro), [icon generator](../scripts/generate-icons.mjs), [styles](../src/styles/global.css), [fonts](../src/styles/fonts.css)

## Policies

- The app server at `awaazpay-api.hsrutility.com` is separate from this site.
- Use `WallpaperApp` and `wallpaperApps()` for apps with `AppFact.legal`. The four shared legal templates under `src/pages/[app]/` use `wallpaperApps()` in `getStaticPaths` and `WallpaperApp` props. Keep `FREEMIUM_LINE` with shared billing facts for wallpaper pricing. Use `appNamesOr()` for a disjunctive list, and the app's `deletePath` and `cancelPath` for the in-app routes. [App facts](../src/lib/site.ts), [wallpaper templates](../src/pages/%5Bapp%5D/)
- Arul uses `LegalContact` for `support@hsrutility.com`, the legal name, postal address and phone. [Shared contact](../src/components/LegalContact.astro)

## Legacy redirects

- The Pages Function `functions/[[path]].js` forwards `/dailypassbook`, `/alertpassbook`, `/alertpaisa` and `/awaazpay` and every path below them to `passbookapps.co`, with the route list in `public/_routes.json`. A browser gets a 301 to the matching new page. A WebView gets the new page itself, because installed app versions accept only `hsrutility.com`. Never remove any of these paths. [Function](../functions/[[path]].js), [routes](../public/_routes.json)
- After a release, check both cases: `curl -sI https://hsrutility.com/dailypassbook/privacy-policy/` as a normal browser expects 301, and the same request with `-A 'Mozilla/5.0 (Linux; Android 14; wv) AppleWebKit/537.36'` (which contains `; wv)`) expects 200.
- Before changing legacy routing, check the app's Play listing and Data safety URLs, the Truecaller website and legal URLs, and the Meta App Settings URLs. Old console links must keep working. [Function](../functions/[[path]].js)
- Keep `/privacy` and `/privacy/` resolving to the studio privacy policy for installed Arul and Pakiza builds. This keeps legacy in-app policy readers working. [Pages rules](../public/_redirects), [Astro fallback](../astro.config.mjs)

## Pakiza exclusion

- Keep Pakiza out of `APPS`, assets and media, schema, studio home, support and account-deletion copy, `/llms.txt`, the share card and built app pages. The owner does not endorse it and does not want the studio to present an Islamic and a Hindu app side by side. Leave `/pakiza/` URLs at 404 unless the owner decides to redirect them. Check the built pages and [app registry](../src/lib/site.ts).
