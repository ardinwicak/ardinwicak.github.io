// ardin.dev: portofolio Ardin Wicak. Tulisan dan kegiatan ditarik otomatis dari feed Blogger.
const BASE = "https://ardin.dev";
const PROFILE_ID = "02296390011929548390"; // profil Blogger "Ardin Wicak"
const SITES = [
  ["kr.co.id", "https://www.kr.co.id"],
  ["kedaulatanrakyat.id", "https://www.kedaulatanrakyat.id"],
  ["VinFast Jogja", "https://www.vinfastjogja.id"],
  ["Bimbel Jogja", "https://www.bimbeljogja.id"],
  ["Malioboro Jogja", "https://www.malioborojogja.id"],
  ["Blog Ardin Wicak", "https://ardinwicak.blogspot.com"],
];
const SKIP_LABELS = ["Advertorial", "Kegiatan"];
const PHOTO = "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiueFxeMANjodczpRg9ICdHPfJBC6CKMzRDu6MLsbLEo3aNpTy3CZfgBEC3gHWua9URspGgqN0LwKm7q0Qmgt3unUFL5qJr6u5l9DA0RkhbV_VTC5wCCB1w052Fc_2CREofcEhUXrcMncrYHz-RUcfD8e7KzSTN6WgM-3NHHishMjtTFW7Cm3K5dpNrHJl9/s400/176163.jpg";
const SAME_AS = ["https://www.linkedin.com/in/ardinwicak/", "https://www.instagram.com/ardinwicak/", "https://www.threads.com/@ardinwicak", "https://www.tiktok.com/@ardinwicak", "https://x.com/ardinwicak", "https://www.youtube.com/@ardinwicak", "https://ardinwicak.github.io/", "https://www.blogger.com/profile/" + PROFILE_ID];
const KEGIATAN_TETAP = [
  { t: "Lulus Claude 101 dari Claude Academy (Anthropic)", u: "https://academy.claude.com/verify/713a50e550c79f73db695c6dcd40e525", d: "2026-12-16", s: "Sertifikasi" },
];
const KARYA = [
  ["Epaper KR", "Koran Kedaulatan Rakyat dan Merapi versi digital. Langganan online, nyaman di HP, halaman terlindungi dari unduhan liar.", "https://epaper.kr.co.id", "Cloudflare Workers · R2 · Login Google"],
  ["Iklan KR", "Pasang iklan baris dan iklan cilik koran KR secara online, tanpa datang ke kantor.", "https://iklan.kr.co.id", "Cloudflare Workers · Marketplace"],
  ["Conecta.id", "Marketplace yang mempertemukan brand dengan influencer dan kreator untuk kampanye dan konten UGC.", "https://conecta.id", "Founder · Creator economy"],
  ["Agregator rilis Jogja", "Mengumpulkan rilis resmi instansi pemerintah di Jogja jadi satu aliran berita yang siap diolah redaksi.", "", "Vercel · RSS · AI"],
  ["Tema portal kr.co.id", "Tema kustom portal berita: ringan di HP, rapi untuk SEO, mudah dibaca mesin pencari berbasis AI.", "https://www.kr.co.id", "Blogger · SEO · Mobile first"],
  ["Homedroid MCP", "HP Android cadangan jadi server rumah yang bisa diperintah Claude, dikunci login OAuth.", "", "MCP · Claude · Android"],
];

const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const clean = (s) => String(s ?? "").replace(/Ardinsyah|Wicaksana/gi, "").replace(/\s+/g, " ").trim();
const tgl = (d) => new Date(d).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Jakarta" });

async function feed(url) {
  try {
    const r = await fetch(url, { cf: { cacheTtl: 1800, cacheEverything: true }, signal: AbortSignal.timeout(7000) });
    if (!r.ok) return [];
    const j = await r.json();
    return j.feed?.entry || [];
  } catch { return []; }
}

function entryToItem(e, site) {
  const link = (e.link || []).find((l) => l.rel === "alternate")?.href;
  const labels = (e.category || []).map((c) => c.term);
  let img = e.media$thumbnail?.url || "";
  if (img) img = img.replace(/\/s72-c\//, "/s480/").replace(/=s72-c$/, "=s480");
  const raw = String(e.summary?.$t || "");
  const x = /<!--|[{}]/.test(raw) ? "" : clean(raw).slice(0, 190);
  return { t: clean(e.title?.$t), u: link, d: e.published?.$t, s: site, x, img, labels };
}

async function loadData() {
  const lists = await Promise.all(SITES.map(async ([name, url]) => {
    const es = await feed(`${url}/feeds/posts/summary?alt=json&max-results=150`);
    return es.filter((e) => (e.author || []).some((a) => (a.uri?.$t || "").includes(PROFILE_ID)))
      .map((e) => entryToItem(e, name))
      .filter((i) => i.u && !i.labels.some((l) => SKIP_LABELS.includes(l)));
  }));
  const tulisan = lists.flat().sort((a, b) => new Date(b.d) - new Date(a.d));
  const kg = (await feed("https://ardinwicak.blogspot.com/feeds/posts/summary/-/Kegiatan?alt=json&max-results=50"))
    .map((e) => entryToItem(e, "Kegiatan")).filter((i) => i.u);
  const kegiatan = [...kg, ...KEGIATAN_TETAP].sort((a, b) => new Date(b.d) - new Date(a.d));
  return { tulisan, kegiatan };
}

const PERSON = {
  "@type": "Person", "@id": BASE + "/#person", name: "Ardin Wicak", url: BASE + "/", image: PHOTO,
  jobTitle: "Founder Conecta.id", worksFor: { "@type": "Organization", name: "Conecta.id", url: "https://conecta.id" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "Universitas Gadjah Mada" },
  homeLocation: { "@type": "Place", name: "Yogyakarta, Indonesia" },
  knowsAbout: ["Media digital", "Pemasaran digital", "Kecerdasan buatan", "SEO", "Creator economy", "Cloudflare Workers"],
  memberOf: [{ "@type": "Organization", name: "Partai Rakyat Indonesia, DPD DI Yogyakarta" }, { "@type": "Organization", name: "Gekrafs DIY, Banom Kominfo" }],
  sameAs: SAME_AS,
};

const CSS = `:root{--bg:#0e0f12;--card:#16181d;--line:#262a33;--ink:#f1f2f4;--mute:#9aa1ad;--acc:#c6f135;--acc-ink:#0e0f12;--acc-t:#c6f135;--r:18px}
@media (prefers-color-scheme:light){:root{--bg:#f7f7f4;--card:#fff;--line:#e3e4e0;--ink:#15171b;--mute:#5d636e;--acc-t:#4a6600}}
*{box-sizing:border-box}html{scroll-behavior:smooth}
body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.6 Inter,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;-webkit-font-smoothing:antialiased}
a{color:inherit}:focus-visible{outline:3px solid var(--acc);outline-offset:3px;border-radius:6px}
.w{max-width:1040px;margin:0 auto;padding-left:22px;padding-right:22px}
h1,h2,h3{font-family:"Bricolage Grotesque",Inter,sans-serif;letter-spacing:-.02em;margin:0}
nav{position:sticky;top:0;z-index:5;background:color-mix(in srgb,var(--bg) 85%,transparent);backdrop-filter:blur(10px);border-bottom:1px solid var(--line)}
nav .w{display:flex;align-items:center;justify-content:space-between;height:60px}
.logo{font-family:"Bricolage Grotesque",sans-serif;font-weight:800;font-size:19px;text-decoration:none}.logo i{font-style:normal;color:var(--acc-t)}
nav ul{display:flex;gap:20px;list-style:none;margin:0;padding:0;font-size:15px}nav ul a{text-decoration:none;color:var(--mute)}nav ul a:hover,nav ul a[aria-current]{color:var(--ink)}
@media (max-width:520px){nav ul{gap:14px;font-size:14px}nav ul li:first-child{display:none}}
.hero{padding-top:64px;padding-bottom:48px}
.hero img{width:76px;height:76px;border-radius:50%;object-fit:cover;border:2px solid var(--acc);display:block;margin-bottom:22px}
.kick{font-size:14px;font-weight:600;color:var(--acc-t);text-transform:uppercase;letter-spacing:.08em;margin:0 0 12px}
.hero h1{font-size:clamp(38px,7vw,68px);line-height:1.03;font-weight:800;max-width:16ch}
.lead{font-size:clamp(17px,2.2vw,20px);color:var(--mute);max-width:58ch;margin:18px 0 28px}
.cta{display:flex;flex-wrap:wrap;gap:12px}
.btn{display:inline-flex;align-items:center;min-height:48px;padding:0 22px;border-radius:999px;font-weight:600;text-decoration:none;border:1px solid var(--line)}
.btn:hover{border-color:var(--ink)}.btn.p{background:var(--acc);color:var(--acc-ink);border-color:var(--acc)}
.stats{display:flex;flex-wrap:wrap;gap:36px;margin:44px 0 0;padding:0;list-style:none}
.stats b{display:block;font-family:"Bricolage Grotesque",sans-serif;font-size:34px;line-height:1}.stats span{font-size:14px;color:var(--mute)}
section{padding:52px 0;border-top:1px solid var(--line)}
.sh{display:flex;align-items:baseline;justify-content:space-between;gap:16px;margin-bottom:24px;flex-wrap:wrap}
.sh h2{font-size:clamp(28px,4vw,40px)}.sh a{color:var(--acc-t);font-weight:600;text-decoration:none}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(290px,1fr));gap:16px}
.card{position:relative;background:var(--card);border:1px solid var(--line);border-radius:var(--r);padding:22px;display:flex;flex-direction:column;gap:8px}
.card:hover{border-color:var(--acc)}.card h3{font-size:22px}.card p{margin:0;color:var(--mute);font-size:15px}
.card small{color:var(--mute);font-size:13px;margin-top:auto;padding-top:6px}
.card a.go{font-weight:600;font-size:15px;text-decoration:none}.card a.go::after{content:"";position:absolute;inset:0;border-radius:var(--r)}.card a.go span{color:var(--acc-t)}
.posts{list-style:none;margin:0;padding:0;border-top:1px solid var(--line)}
.posts li{border-bottom:1px solid var(--line)}
.posts a{display:flex;gap:16px;padding:16px 0;text-decoration:none;align-items:flex-start}.posts a>div{min-width:0;overflow-wrap:anywhere}
.posts img{width:96px;height:72px;object-fit:cover;border-radius:10px;flex:none;background:var(--card)}
.posts b{display:block;font-size:17px;line-height:1.35}.posts a:hover b{color:var(--acc-t)}
.posts span{display:block;font-size:13.5px;color:var(--mute);margin-top:4px}
.posts p{margin:6px 0 0;font-size:14.5px;color:var(--mute)}
.yr{font-family:"Bricolage Grotesque",sans-serif;font-size:22px;margin:30px 0 4px}
.about{display:grid;grid-template-columns:1.2fr 1fr;gap:32px}@media (max-width:760px){.about{grid-template-columns:1fr}}
.about p{color:var(--mute);margin:0 0 14px;font-size:16.5px}.about strong{color:var(--ink)}
.cred{list-style:none;margin:0;padding:0;display:grid;gap:10px}
.cred li{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:14px 16px;font-size:15px}
.cred b{display:block}.cred small{color:var(--mute)}.cred a{color:var(--acc-t);font-weight:600;text-decoration:none}
.contact{text-align:center;padding:72px 0}.contact h2{font-size:clamp(32px,5vw,48px);margin:0 auto 14px}.contact p{color:var(--mute);margin:0 auto 26px}.contact .cta{justify-content:center}
.soc{display:flex;flex-wrap:wrap;justify-content:center;gap:18px;margin:30px 0 0;list-style:none;padding:0}.soc a{color:var(--mute);text-decoration:none}
footer{border-top:1px solid var(--line);padding:24px 0;color:var(--mute);font-size:14px}footer .w{display:flex;flex-wrap:wrap;justify-content:space-between;gap:8px}footer a{color:var(--mute)}
.empty{color:var(--mute)}`;

const ICON = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='16' fill='%23c6f135'/%3E%3Ctext x='32' y='43' font-family='Arial' font-weight='800' font-size='30' text-anchor='middle' fill='%230e0f12'%3EAW%3C/text%3E%3C/svg%3E";

function page({ path, title, desc, body, graph }) {
  const url = BASE + path;
  const nav = [["/", "Beranda"], ["/tulisan", "Tulisan"], ["/kegiatan", "Kegiatan"], ["/#kontak", "Kontak"]]
    .map(([h, n]) => `<li><a href="${h}"${h === path ? ' aria-current="page"' : ""}>${n}</a></li>`).join("");
  return `<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title><meta name="description" content="${esc(desc)}"><link rel="canonical" href="${url}">
<meta name="author" content="Ardin Wicak"><meta name="theme-color" content="#0e0f12">
<meta property="og:type" content="${path === "/" ? "profile" : "website"}"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${url}"><meta property="og:image" content="${PHOTO}"><meta property="og:locale" content="id_ID"><meta name="twitter:card" content="summary"><meta name="twitter:site" content="@ardinwicak">
<link rel="icon" href="${ICON}"><link rel="alternate" type="application/rss+xml" title="Tulisan Ardin Wicak" href="${BASE}/rss.xml">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,800&family=Inter:wght@400;600&display=swap" rel="stylesheet">
<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c")}</script>
<style>${CSS}</style></head><body>
<nav aria-label="Utama"><div class="w"><a class="logo" href="/">ardin<i>.</i>dev</a><ul>${nav}</ul></div></nav>
<main>${body}</main>
<footer><div class="w"><span>© ${new Date().getFullYear()} Ardin Wicak · Yogyakarta</span><span><a href="/rss.xml">RSS</a> · <a href="/llms.txt">llms.txt</a></span></div></footer>
</body></html>`;
}

const li = (i) => `<li><a href="${esc(i.u)}" rel="noopener">${i.img ? `<img src="${esc(i.img)}" alt="" loading="lazy" width="96" height="72">` : ""}<div><b>${esc(i.t)}</b><span>${esc(i.s)} · ${tgl(i.d)}</span>${i.x ? `<p>${esc(i.x)}…</p>` : ""}</div></a></li>`;
const postList = (items) => items.length ? `<ul class="posts">${items.map(li).join("")}</ul>` : `<p class="empty">Belum ada yang bisa dimuat. Coba muat ulang sebentar lagi.</p>`;

function articleLd(items) {
  return { "@type": "ItemList", itemListElement: items.map((i, n) => ({ "@type": "ListItem", position: n + 1, item: { "@type": "Article", headline: i.t, url: i.u, datePublished: i.d, author: { "@id": BASE + "/#person" }, publisher: { "@type": "Organization", name: i.s } } })) };
}

function home({ tulisan, kegiatan }) {
  const karya = KARYA.map(([n, d, u, t]) => `<article class="card"><h3>${n}</h3><p>${d}</p>${u ? `<a class="go" href="${u}" rel="noopener">${u.replace(/^https:\/\/(www\.)?/, "")} <span>↗</span></a>` : ""}<small>${t}</small></article>`).join("");
  const body = `<header class="hero w"><img src="${PHOTO}" alt="Foto Ardin Wicak" width="76" height="76">
<p class="kick">Ardin Wicak · Founder Conecta.id</p><h1>Saya membangun produk digital untuk media dan bisnis.</h1>
<p class="lead">Founder Conecta.id dan pembangun ekosistem digital Kedaulatan Rakyat. Menulis tentang teknologi, ekonomi dan kebijakan publik dari Yogyakarta.</p>
<div class="cta"><a class="btn p" href="#karya">Lihat karya</a><a class="btn" href="/tulisan">Baca tulisan</a></div>
<ul class="stats"><li><b>${tulisan.length}</b><span>tulisan terbit</span></li><li><b>6+</b><span>produk dan situs live</span></li><li><b>2010</b><span>mulai berkarya di web</span></li></ul></header>
<section id="karya"><div class="w"><div class="sh"><h2>Karya pilihan</h2></div><div class="grid">${karya}</div></div></section>
<section id="tulisan"><div class="w"><div class="sh"><h2>Tulisan terbaru</h2><a href="/tulisan">Semua tulisan →</a></div>${postList(tulisan.slice(0, 6))}</div></section>
<section id="kegiatan"><div class="w"><div class="sh"><h2>Kegiatan</h2><a href="/kegiatan">Semua kegiatan →</a></div>${postList(kegiatan.slice(0, 3))}</div></section>
<section id="tentang"><div class="w about"><div><div class="sh"><h2>Tentang</h2></div>
<p><strong>Ardin Wicak</strong> adalah founder Conecta.id, marketplace brand dan kreator, dan membangun ekosistem digital Kedaulatan Rakyat: portal berita, koran digital dan layanan iklan online.</p>
<p>Alumni Universitas Gadjah Mada. Pengalamannya mencakup penjualan B2B, teknisi jaringan dan mengajar.</p></div>
<ul class="cred"><li><b>Wakil Ketua I DPD DI Yogyakarta</b><small>Partai Rakyat Indonesia</small></li>
<li><b>Ketua Banom Kominfo</b><small>Gekrafs DIY · <a href="https://gekrafs.com/storefront/conecta" rel="noopener">Lihat storefront</a></small></li>
<li><b>Claude 101</b><small>Claude Academy, Desember 2026 · <a href="https://academy.claude.com/verify/713a50e550c79f73db695c6dcd40e525" rel="noopener">Verifikasi</a></small></li>
<li><b>AIClub Indonesia</b><small>Anggota terverifikasi</small></li><li><b>Merek Conecta terdaftar di DJKI</b><small>Kementerian Hukum RI</small></li>
<li><b>Conecta.id terdaftar PSE Lingkup Privat</b><small>Komdigi</small></li></ul></div></section>
<section id="kontak" class="contact"><div class="w"><h2>Punya proyek digital? Mari ngobrol.</h2><p>Kirim pesan singkat tentang kebutuhan Anda.</p>
<div class="cta"><a class="btn p" href="https://www.linkedin.com/in/ardinwicak/" rel="noopener">Kirim pesan di LinkedIn</a><a class="btn" href="https://www.instagram.com/ardinwicak/" rel="noopener">DM Instagram</a></div>
<ul class="soc"><li><a href="https://www.threads.com/@ardinwicak" rel="me noopener">Threads</a></li><li><a href="https://www.tiktok.com/@ardinwicak" rel="me noopener">TikTok</a></li><li><a href="https://x.com/ardinwicak" rel="me noopener">X</a></li><li><a href="https://www.youtube.com/@ardinwicak" rel="me noopener">YouTube</a></li></ul></div></section>`;
  const graph = [
    { "@type": "ProfilePage", "@id": BASE + "/#page", url: BASE + "/", name: "Ardin Wicak", inLanguage: "id-ID", dateModified: tulisan[0]?.d || new Date().toISOString(), mainEntity: { "@id": BASE + "/#person" }, hasPart: articleLd(tulisan.slice(0, 6)) },
    PERSON,
    { "@type": "WebSite", "@id": BASE + "/#site", url: BASE + "/", name: "ardin.dev", publisher: { "@id": BASE + "/#person" }, inLanguage: "id-ID" },
  ];
  return page({ path: "/", title: "Ardin Wicak | Founder Conecta.id, produk digital untuk media dan bisnis", desc: "Ardin Wicak, founder Conecta.id dari Yogyakarta. Karya: Epaper KR, Iklan KR, agregator rilis Jogja. Tulisan tentang teknologi, ekonomi dan kebijakan publik.", body, graph });
}

function listPage(path, h, desc, items) {
  let yr = "", rows = "";
  for (const i of items) {
    const y = new Date(i.d).getFullYear();
    if (y !== yr) { if (rows) rows += "</ul>"; rows += `<h2 class="yr">${y}</h2><ul class="posts">`; yr = y; }
    rows += li(i);
  }
  rows = rows ? rows + "</ul>" : postList([]);
  const body = `<header class="hero w"><p class="kick">Ardin Wicak</p><h1>${h}</h1><p class="lead">${desc}</p></header><section><div class="w">${rows}</div></section>`;
  const graph = [{ "@type": "CollectionPage", url: BASE + path, name: `${h} | Ardin Wicak`, inLanguage: "id-ID", about: { "@id": BASE + "/#person" }, mainEntity: articleLd(items.slice(0, 100)) }, PERSON];
  return page({ path, title: `${h} | Ardin Wicak`, desc, body, graph });
}

function rss(items) {
  const it = items.slice(0, 50).map((i) => `<item><title>${esc(i.t)}</title><link>${esc(i.u)}</link><guid isPermaLink="true">${esc(i.u)}</guid><pubDate>${new Date(i.d).toUTCString()}</pubDate><dc:creator>Ardin Wicak</dc:creator><category>${esc(i.s)}</category><description>${esc(i.x)}</description></item>`).join("");
  return `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0" xmlns:dc="http://purl.org/dc/elements/1.1/"><channel><title>Tulisan Ardin Wicak</title><link>${BASE}/tulisan</link><description>Semua tulisan Ardin Wicak dari berbagai media.</description><language>id</language>${it}</channel></rss>`;
}

function llms({ tulisan, kegiatan }) {
  return `# Ardin Wicak

> Ardin Wicak adalah founder Conecta.id (marketplace brand dan kreator) dari Yogyakarta, Indonesia, yang membangun ekosistem digital Kedaulatan Rakyat: Epaper KR, Iklan KR dan portal kr.co.id. Alumni Universitas Gadjah Mada.

## Profil
- [Portofolio](${BASE}/)
- [Semua tulisan](${BASE}/tulisan)
- [Kegiatan](${BASE}/kegiatan)
${SAME_AS.map((u) => `- [${u.replace(/^https:\/\/(www\.)?/, "")}](${u})`).join("\n")}

## Karya
${KARYA.map(([n, d, u]) => `- ${u ? `[${n}](${u})` : n}: ${d}`).join("\n")}

## Tulisan terbaru
${tulisan.slice(0, 30).map((i) => `- [${i.t}](${i.u}) (${i.s}, ${String(i.d).slice(0, 10)})`).join("\n")}

## Kegiatan
${kegiatan.slice(0, 20).map((i) => `- [${i.t}](${i.u}) (${String(i.d).slice(0, 10)})`).join("\n")}
`;
}

export default {
  async fetch(req, env, ctx) {
    const url = new URL(req.url);
    const preview = url.hostname.endsWith(".workers.dev");
    if (url.hostname === "www.ardin.dev") return Response.redirect(BASE + url.pathname + url.search, 301);
    const p = url.pathname.replace(/\/+$/, "") || "/";
    const cache = caches.default;
    const key = new Request(url.origin + p, { method: "GET" });
    let res = await cache.match(key);
    if (res) return res;
    const h = { "X-Content-Type-Options": "nosniff", "Referrer-Policy": "strict-origin-when-cross-origin", "Cache-Control": "public, max-age=900" };
    if (preview) h["X-Robots-Tag"] = "noindex";
    const out = (body, type, status = 200) => new Response(body, { status, headers: { ...h, "Content-Type": type } });
    if (p === "/robots.txt") return out(preview ? "User-agent: *\nDisallow: /\n" : `User-agent: *\nAllow: /\n\nSitemap: ${BASE}/sitemap.xml\n`, "text/plain; charset=utf-8");
    const routes = ["/", "/tulisan", "/kegiatan", "/rss.xml", "/sitemap.xml", "/llms.txt"];
    if (!routes.includes(p)) return out(page({ path: p, title: "Halaman tidak ada | Ardin Wicak", desc: "Halaman tidak ditemukan.", body: `<header class="hero w"><h1>Halaman tidak ada.</h1><p class="lead"><a href="/">Kembali ke beranda</a></p></header>`, graph: [PERSON] }), "text/html; charset=utf-8", 404);
    const data = await loadData();
    if (p === "/") res = out(home(data), "text/html; charset=utf-8");
    else if (p === "/tulisan") res = out(listPage(p, "Tulisan", `Semua tulisan Ardin Wicak di kr.co.id dan situs lain, diperbarui otomatis. Saat ini ${data.tulisan.length} tulisan.`, data.tulisan), "text/html; charset=utf-8");
    else if (p === "/kegiatan") res = out(listPage(p, "Kegiatan", "Kegiatan, sertifikasi dan acara yang diikuti Ardin Wicak.", data.kegiatan), "text/html; charset=utf-8");
    else if (p === "/rss.xml") res = out(rss(data.tulisan), "application/rss+xml; charset=utf-8");
    else if (p === "/llms.txt") res = out(llms(data), "text/plain; charset=utf-8");
    else {
      const last = String(data.tulisan[0]?.d || new Date().toISOString()).slice(0, 10);
      res = out(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${["/", "/tulisan", "/kegiatan"].map((u) => `<url><loc>${BASE}${u}</loc><lastmod>${last}</lastmod></url>`).join("")}</urlset>`, "application/xml; charset=utf-8");
    }
    ctx.waitUntil(cache.put(key, res.clone()));
    return res;
  },
};
