export default {
  async fetch(req, env) {
    const res = await env.ASSETS.fetch(req);
    const host = new URL(req.url).hostname;
    const r = new Response(res.body, res);
    r.headers.set("X-Content-Type-Options", "nosniff");
    r.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
    if (host.endsWith(".workers.dev")) r.headers.set("X-Robots-Tag", "noindex");
    return r;
  }
};
