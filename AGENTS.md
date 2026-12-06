# AGENTS.md — HSR Utility

Astro 5 static site for `hsrutility.com`. The app registry lists Arul and Daily Passbook as released and AlertPassbook as coming soon.

## Development and release

- Develop with `npm run dev`. [All npm commands](package.json)
- Before pushing `master`, run `npm run build` and `npm run preview`. Check the built pages locally because Cloudflare Pages builds and promotes every push to `master`. [Release checks](.claude/skills/deploy/SKILL.md)
- Commit and push to the current branch, `master` included, when the task is finished and its checks pass. A push to `master` redeploys the live site, so push it only after `npm run build` and `npm run preview` pass. Use a one-line commit message. Never force-push. Teammates open pull requests and only the owner merges.

## Site rules

- Change shared studio and app facts in [site.ts](src/lib/site.ts), not page copy, so pages, JSON-LD and the [/llms.txt endpoint](src/pages/llms.txt.ts) use the same facts.
- Pass `Layout` its `scope` on every app page so nav, footer and legal links stay within that app. Keep app-to-app links and links back to the studio off scoped pages. [Layout](src/layouts/Layout.astro)
- Check the [site reference](docs/site.md) for legacy redirects, app and policy routing, media, and the Pakiza exclusion before changing those areas.

## Redirect body trap

- `/terms` redirects with a 308 to `/terms/`. Use `curl -L` before grepping the body so the empty redirect does not look like a missing change.
