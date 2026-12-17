---
name: deploy
description: Guides the build, commit, push to master and verification of the HSR Utility site on Cloudflare Pages. Use when asked to deploy, publish, ship, push live, release, or check whether a change is deployed.
disable-model-invocation: true
---

# Deploy hsrutility.com

Build, preview, commit, push to `master`, then confirm. Pushing `master` deploys the live site, so push only after the build and preview pass. Content changes are a separate task. For a status check, use only the confirmation steps.

## Release path

- Use the Git integration for Cloudflare Pages project `hsrutility`, linked to `github.com/anishjha12309/hsrutility`. The production branch and release checks are in [AGENTS.md](../../../AGENTS.md#development-and-release). Each production deployment is tied to its commit SHA.
- Release through Git, not `wrangler pages deploy`, because direct uploads bypass that link. The absence of a Wrangler config, deploy script and CI workflow is intentional.
- Rebuild tracked, non-ignored `dist/` before a release commit so shipped HTML agrees with source. Check the build exit code, not Astro's `Complete!` message.

```bash
set -o pipefail
npm run build \
  2>&1 | tail -3
echo "EXIT: $?"
```

- `astro preview` serves `dist/`. `astro dev` does not show what ships. Check the affected pages, including app legal pages that Google Play review reads. Record the preview server in the session scratchpad. Stop it by port with `lsof -ti tcp:<port> -sTCP:LISTEN | xargs kill`.
- `git add -A` sweeps in unrelated uncommitted work. Diff anything outside the task before staging.

## Confirm the release

```bash
npx wrangler pages deployment list --project-name hsrutility 2>&1 | grep -F "<sha>"
```

The row gives the SHA, immutable `*.pages.dev` URL and status. `Active` means current production. `npx` fetches Wrangler because it is not a dependency.

- Follow the [redirect body trap](../../../AGENTS.md#redirect-body-trap) before searching response content.
- Custom-domain propagation can lag or mix deployments across pages. Compare responses on `hsrutility.com` and the immutable deployment URL to distinguish release failure from propagation. For routing and contact changes, check the legacy passbook forwards (301 for a browser, 200 with `; wv)` in the user agent), the `/privacy` 301, `/terms` redirect, `/pakiza/` 404s and support-email markup. [Legacy redirects](../../../docs/site.md#legacy-redirects), [Pakiza exclusion](../../../docs/site.md#pakiza-exclusion)
- Cloudflare email rewriting can change live mailto links to `/cdn-cgi/l/email-protection#<hex>` and make a literal address grep miss. JSON-LD and `/llms.txt` are not rewritten. Check the source HTML for the email fences if a support address is obscured. [Email helper](../../../src/lib/email.ts)
- Committed `dist/` is not production proof. `git show HEAD:dist/...` shows the repo, and the HTML matches what shipped only if rebuilt before the shipped commit.

## Roll back

For the owner, promote an earlier immutable deployment in the dashboard, or revert the release commit and push. Revert-and-push keeps Git and deployment history aligned.
