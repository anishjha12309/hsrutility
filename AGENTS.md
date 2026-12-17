# AGENTS.md — HSR Utility

Astro 5 static site for `hsrutility.com`. The app registry lists Arul as the only app. AutoPay Tracker and Daily Passbook live at `passbookapps.co`, in the passbookapps repo.

## Development and release

- Develop with `npm run dev`. [All npm commands](package.json)
- Under the global production exception named in [CLAUDE.md](CLAUDE.md), push `master` only after `npm run build` and `npm run preview` pass and you check the built pages locally. Cloudflare Pages promotes every push to `master`. [Release checks](.claude/skills/deploy/SKILL.md)
- Commit and push to the current branch, `master` included, when the task is finished and its checks pass. Use a one-line commit message. Never force-push. Teammates open pull requests and only the owner merges.

## Site rules

- Change shared studio and app facts in [site.ts](src/lib/site.ts), not page copy, so pages, JSON-LD and the [/llms.txt endpoint](src/pages/llms.txt.ts) use the same facts.
- Pass `Layout` its `scope` on every app page so nav, footer and legal links stay within that app. Keep app-to-app links and links back to the studio off scoped pages. [Layout](src/layouts/Layout.astro)
- Check the [site reference](docs/site.md) for legacy redirects, app and policy routing, media, and the Pakiza exclusion before changing those areas.

## Redirect body trap

- `/terms` redirects with a 308 to `/terms/`. Use `curl -L` before grepping the body so the empty redirect does not look like a missing change.
