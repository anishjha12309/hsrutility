/**
 * AutoPay Tracker and Daily Passbook live at passbookapps.co. Browsers, search engines and store
 * reviewers get a permanent redirect there.
 *
 * App versions already on phones open their policies in a WebView that accepts only hsrutility.com, so a
 * redirect leaves that screen loading forever. A WebView gets the new page here instead, with its links
 * kept on the address the app knows. Remove this once no supported version asks for these paths.
 *
 * public/_routes.json lists the paths that run this; every other page stays static.
 */
const SITE = 'https://passbookapps.co';

/** Every address the apps, Play, Meta or Truecaller have ever used. Never remove one. */
const APPS = {
  dailypassbook: 'autopay-tracker',
  alertpaisa: 'autopay-tracker',
  awaazpay: 'autopay-tracker',
  alertpassbook: 'daily-passbook',
};

/** Android puts "; wv)" in the user agent of every WebView, and no browser does. */
const isWebView = (request) => /;\s*wv\)/.test(request.headers.get('user-agent') ?? '');

export async function onRequest({ request, env, next }) {
  const url = new URL(request.url);
  const [, root, page = ''] = url.pathname.split('/');
  const slug = APPS[root];
  if (!slug) return next();

  const target = `${env.PASSBOOK_SITE ?? SITE}/${slug}/${page ? `${page}/` : ''}`;
  if (!isWebView(request)) return Response.redirect(target + url.search, 301);

  const source = await fetch(target);
  if (!source.ok) return new Response('Not available', { status: source.status });

  const here = `${url.origin}${url.pathname}`;
  return new HTMLRewriter()
    .on('head', { element: (head) => void head.prepend(`<base href="${target}">`, { html: true }) })
    .on('a[href]', {
      element(link) {
        const href = link.getAttribute('href');
        if (href.startsWith('#')) link.setAttribute('href', here + href);
        else if (href.startsWith(`/${slug}/`)) link.setAttribute('href', `${url.origin}/${root}/${href.slice(slug.length + 2)}`);
      },
    })
    .transform(
      new Response(source.body, {
        headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'private, max-age=300', 'x-robots-tag': 'noindex' },
      }),
    );
}
