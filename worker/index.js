// Cloudflare Worker for surrealdev.com. The site itself is static files (dist/), served by
// Workers static assets. This code only runs on staging (run_worker_first in wrangler.jsonc).
export default {
  async fetch(request, env) {
    let response = await env.ASSETS.fetch(request);
    // Staging must never show up in search results
    if (env.NOINDEX === '1') {
      response = new Response(response.body, response);
      response.headers.set('X-Robots-Tag', 'noindex, nofollow');
    }
    return response;
  },
};
