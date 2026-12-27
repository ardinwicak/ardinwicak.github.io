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

// Kedaulatan Rakyat: portofolio terbesar.
const KR_PERAN = [
  ["Pemegang saham", "PT BP Kedaulatan Rakyat"],
  ["Ketua Arsip dan Epaper", "Litbang Kedaulatan Rakyat"],
  ["Staf Direktur R&D", "KR Group, berbasis proyek, sejak April 2026"],
];
const KR_KARYA = [
  ["Epaper KR", "Koran KR dan Merapi versi digital dengan langganan online.", "https://epaper.kr.co.id"],
  ["Iklan KR", "Pasang iklan baris dan iklan cilik koran KR secara online.", "https://iklan.kr.co.id"],
  ["Portal kr.co.id", "Infrastruktur website dikembangkan dari hulu ke hilir.", "https://www.kr.co.id"],
  ["Charger kendaraan listrik", "Memimpin pengadaan dan instalasi sampai beroperasi.", ""],
  ["Riset diversifikasi bisnis", "Riset pasar dan analisis kelayakan usaha baru KR.", ""],
];

// Klien dan mitra, dikelompokkan per sektor (dari kolase logo).
const KLIEN = [
  ["Kuliner dan kafe", ["Syedep.id", "Moisan Coffee", "Rejih", "Qhome Food Cafe", "Boulevard Coffee and Eatery", "Davilla Kitchen", "Bakso Tel_kom", "La Barka by Raminten", "LaVana"]],
  ["Properti dan perumahan", ["Izpal Investama Properti", "Bukit Omah Sedayu", "Tjokro", "Adisukma Land Development", "PT Cahyo Griya Inti Santoso", "Amerta Residences", "Tenaya Casilla", "Habit at Seruma", "Griyo Santun Regency", "Graha Wijaya Land"]],
  ["Pemerintah, perbankan dan lembaga", ["Bank BPD DIY", "Pemda DIY", "Dinas Pertanahan dan Tata Ruang Kabupaten Gunungkidul", "Balai Pendidikan Menengah Kabupaten Bantul", "RS Islam Yogyakarta PDHI"]],
  ["Event, ritel dan lainnya", ["Jogja Expo Center", "Pictniq Top of Jogja", "ECSA", "Qhomemart", "PT Jogja Graha Selaras (JGS)", "Muncul Grup"]],
];
// Situs resmi klien yang sudah dicek; nama tanpa entri tampil tanpa tautan.
const KLIEN_URL = {
  "Pemda DIY": "https://jogjaprov.go.id/",
  "Dinas Pertanahan dan Tata Ruang Kabupaten Gunungkidul": "https://tataruang.gunungkidulkab.go.id/",
  "Balai Pendidikan Menengah Kabupaten Bantul": "https://baldikbantul.jogjaprov.go.id/",
  "RS Islam Yogyakarta PDHI": "https://rsiypdhi.com/",
};
const klienNama = (x) => KLIEN_URL[x] ? `<a href="${KLIEN_URL[x]}" rel="noopener">${esc(x)} ↗</a>` : esc(x);
const KLIEN_JUMLAH = KLIEN.reduce((n, [, l]) => n + l.length, 0);

// Linimasa biografi + CV. Tahun yang tidak pasti ditulis apa adanya.
const LINIMASA = [
  ["1990-an", "Lahir di Yogyakarta", "Dari pihak ayah, Ardin adalah keturunan Samawi, salah satu pendiri Kedaulatan Rakyat. Dari pihak ibu, garisnya bersambung ke Nitisemito, pengusaha kretek legendaris dari Kudus, meski Ardin sendiri tidak merokok."],
  ["Sampai sekitar 2001", "Masa kecil di Semarang", "Tumbuh di Sampangan dan Bukit Kencana Jaya. Bersekolah di TK Puspa dan TK Ar Ridho, lalu SD Hidayatullah Banyumanik (kelas 1 dan 2) dan SDN Meteseh (kelas 3 sampai 6)."],
  ["Masa SMP", "Nyantri di Pondok Pesantren Islamic Center Bin Baz, Yogyakarta", "Sempat di SMP 27 Semarang dan SMP Muhammadiyah Gamping, lalu menetap di SMP Bin Baz sampai lulus dengan peringkat kelas selalu di kisaran 1 sampai 4. Ponsel pertamanya Ericsson C25, disusul Nokia 5210: awal ketertarikannya pada teknologi."],
  ["2006–2007", "Mengajar bahasa Arab sejak SMP", "Di kelas 2 SMP terpilih sebagai satu dari dua santri yang mengajar kelas takhassus (akselerasi) bahasa Arab untuk siswa SMP dan SMA Bin Baz selama setahun. Di kelas yang sama meraih Juara 1 Harapan tahfidz se-Bin Baz."],
  ["2007–2008", "Admin gudang proyek restorasi Pasar Gabusan", "Bekerja sebagai admin gudang PT SAMDEMA di proyek restorasi Pasar Gabusan."],
  ["Masa SMA, 2009", "Mendirikan komunitas basket Tilmidz", "Di kelas 1 SMA Bin Baz, bersama teman mendirikan organisasi basket Tilmidz, lalu membawa timnya bertanding di LA Lights Streetball DIY 2009."],
  ["Setelah SMA", "Teknisi komputer dan jaringan", "Setahun mengikuti sertifikasi teknisi komputer dan jaringan di IMDKOM sambil bekerja di sana sebagai teknisi. Setelah itu masuk Sastra Arab Universitas Gadjah Mada lewat SNMPTN jalur ujian dengan ijazah Paket C."],
  ["Sejak 2010", "Menulis dan mengoprek web", "Mulai serius di dunia komputer dan membuka blog di Blogger yang masih aktif sampai sekarang. Sebelumnya ia sudah akrab dengan Friendster, Yahoo Messenger dan mIRC, serta memakai Facebook sejak awal hadir. Ia juga ikut mengawali era Android dengan Galaxy Young: root dan ganti ROM, belajar dari Kaskus dan XDA Developers."],
  ["Masa kuliah", "Basket dan organisasi di UGM", "Kuliah Sastra Arab UGM sampai semester 7. Aktif di UKM basket dan meraih Juara 2 Psycocup (sekitar 2012), serta di IMABA UGM dan LATANSA UGM."],
  ["2012", "Menikah dan menjadi guru", "Menikah di usia muda. Mulai menjadi guru tetap agama di Homeschooling Bustanul Ulum Grojogan (2012–2014)."],
  ["2013", "Dua juara hafalan Al-Qur'an", "Juara 3 MHQ Mahasiswa se-Indonesia cabang Juz 30 dalam rangkaian ulang tahun UNY, dan Juara 1 MTQ Kabupaten Sleman cabang hafalan 30 juz dan tafsir bahasa Arab."],
  ["2014–2016", "Keuangan proyek perumahan, KR Group", "Di PT Jogja Graha Selaras (KR Group) mengatur arus kas, kas utama, pembayaran tukang dan pemasok, anggaran pemasaran, serta IT kantor. Melapor langsung ke Direktur BP Kedaulatan Rakyat."],
  ["2016–2018", "Digital marketer ritel smartphone", "Sebagai freelancer, merancang kampanye digital untuk menaikkan visibilitas dan penjualan smartphone di Yogyakarta."],
  ["2018–2021", "National Sales Officer, Muncul Grup", "Konsultan, trainer dan teknisi ringan mesin fotokopi untuk pembeli ritel dan grosir B2B di seluruh Indonesia."],
  ["2020", "Kelas pengembangan diri", "Mengikuti kelas Dedy Susanto."],
  ["2021–2026", "Sales B2B Project, Qhomemart", "Ujung tombak penjualan proyek material bangunan untuk kontraktor, developer perumahan dan instansi di Yogyakarta dan sekitarnya. Key account officer konsumen VIP sekaligus product specifier."],
  ["2022", "Umrah", "Menunaikan ibadah umrah."],
  ["2026", "R&D dan ekosistem digital Kedaulatan Rakyat", "Sejak April menjadi Staf Direktur R&D KR Group: riset diversifikasi bisnis, charger kendaraan listrik dan pengembangan kr.co.id. Menuntaskan sertifikasi Content Creator TikTok dari KR (Januari sampai Juni), bergabung dengan Gekrafs DIY dan lulus Claude 101 dari Claude Academy."],
  ["Kini", "Founder Conecta.id", "Membangun Conecta.id, marketplace brand dan kreator, sekaligus ekosistem digital KR sebagai pemegang saham dan Ketua Arsip dan Epaper Litbang KR. Masih menempuh S1 Sastra Inggris di Universitas Terbuka."],
];
const SEKILAS = [
  ["Pendidikan", ["S1 Sastra Inggris, Universitas Terbuka (sedang berjalan)", "Sastra Arab, Universitas Gadjah Mada (sampai semester 7)", "SMP dan SMA Pondok Pesantren Islamic Center Bin Baz, Yogyakarta"]],
  ["Pelatihan dan sertifikasi", ["Claude 101, Claude Academy (2026)", "Content Creator TikTok, Kedaulatan Rakyat (2026)", "Teknisi komputer, laptop dan jaringan, IMDKOM", "Pemasaran online, Gapura Digital Google", "Produksi, distribusi dan pemasaran UMKM, Dinas Koperasi DIY", "Pelatihan karakter ESQ"]],
  ["Keahlian", ["Sales B2B dan negosiasi proyek", "Pemasaran digital, offline dan media sosial", "Public speaking dan kepemimpinan", "Iklan digital, dokumen, Excel dan presentasi", "Android, Windows dan Linux", "HTML, Blogger, hosting dan Cloudflare Workers"]],
  ["Organisasi", ["Gekrafs DIY, Ketua Banom Kominfo", "Partai Rakyat Indonesia, DPD DI Yogyakarta", "Relawan Peduli Muslim", "Radio Antar Penduduk Indonesia (RAPI)", "IMABA UGM dan LATANSA UGM"]],
];
const PENGHARGAAN = ["Juara 1 MTQ Kabupaten Sleman cabang hafalan 30 juz dan tafsir bahasa Arab (2013)", "Juara 3 MHQ Mahasiswa se-Indonesia cabang Juz 30 (2013)", "Juara 2 Psycocup basket (sekitar 2012)", "Juara 1 Harapan tahfidz se-Bin Baz"];
const SERTIFIKASI = [
  ["Content Creator TikTok", "Kedaulatan Rakyat", "Januari sampai Juni 2026", "2026", "https://www.kr.co.id/"],
  ["The Amazing You 2020", "ESQ Leadership Center", "Desember 2020", "2020-12", "https://esqtraining.com/"],
  ["ESQ Training Online", "ESQ Leadership Center", "2020", "2020", "https://esqtraining.com/"],
  ["Gapura Digital Yogyakarta, kelas pemasaran online", "Google", "April 2020", "2020-04"],
  ["Produksi, distribusi dan pemasaran UMKM", "Dinas Koperasi DIY", "", ""],
  ["Teknisi komputer, laptop dan jaringan", "IMDKOM", "setahun selepas SMA", ""],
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
  jobTitle: "Founder Conecta.id", worksFor: [{ "@type": "Organization", name: "Conecta.id", url: "https://conecta.id" }, { "@type": "NewsMediaOrganization", name: "Kedaulatan Rakyat", url: "https://www.kr.co.id" }],
  hasOccupation: [{ "@type": "Occupation", name: "Founder Conecta.id" }, { "@type": "Occupation", name: "Ketua Arsip dan Epaper, Litbang Kedaulatan Rakyat" }, { "@type": "Occupation", name: "Staf Direktur R&D, KR Group" }],
  alumniOf: [{ "@type": "CollegeOrUniversity", name: "Universitas Gadjah Mada" }, { "@type": "CollegeOrUniversity", name: "Universitas Terbuka" }, { "@type": "EducationalOrganization", name: "Pondok Pesantren Islamic Center Bin Baz, Yogyakarta" }],
  homeLocation: { "@type": "Place", name: "Yogyakarta, Indonesia" },
  knowsAbout: ["Media digital", "Pemasaran digital", "Kecerdasan buatan", "SEO", "Creator economy", "Cloudflare Workers", "Sales B2B", "Material bangunan", "Koran digital", "Bahasa Arab", "Kendaraan listrik"],
  knowsLanguage: ["id", "ar", "en"],
  description: "Pengusaha digital Indonesia asal Yogyakarta, pendiri Conecta.id, pemegang saham PT BP Kedaulatan Rakyat dan Ketua Arsip dan Epaper Litbang Kedaulatan Rakyat.",
  nationality: { "@type": "Country", name: "Indonesia" },
  birthPlace: { "@type": "Place", name: "Yogyakarta, Indonesia" },
  award: PENGHARGAAN,
  hasCredential: [
    { "@type": "EducationalOccupationalCredential", name: "Claude 101", credentialCategory: "certificate", dateCreated: "2026-12-16", url: "https://academy.claude.com/verify/713a50e550c79f73db695c6dcd40e525", recognizedBy: { "@type": "Organization", name: "Anthropic", url: "https://www.anthropic.com" } },
    ...SERTIFIKASI.map(([name, org, , d, u]) => ({ "@type": "EducationalOccupationalCredential", name, credentialCategory: "certificate", ...(d ? { dateCreated: d } : {}), recognizedBy: { "@type": "Organization", name: org, ...(u ? { url: u } : {}) } })),
  ],
  memberOf: [{ "@type": "Organization", name: "Partai Rakyat Indonesia, DPD DI Yogyakarta" }, { "@type": "Organization", name: "Gekrafs DIY, Banom Kominfo" }, { "@type": "Organization", name: "Relawan Peduli Muslim" }, { "@type": "Organization", name: "Radio Antar Penduduk Indonesia (RAPI)" }],
  sameAs: SAME_AS,
};

const CSS = `:root{--bg:#0e0f12;--card:#16181d;--line:#262a33;--ink:#f1f2f4;--mute:#9aa1ad;--acc:#c6f135;--acc-ink:#0e0f12;--acc-t:#c6f135;--r:18px}
@media (prefers-color-scheme:light){:root{--bg:#f7f7f4;--card:#fff;--line:#e3e4e0;--ink:#15171b;--mute:#5d636e;--acc-t:#4a6600}}
*{box-sizing:border-box}html{scroll-behavior:smooth}
body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.6 Inter,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;-webkit-font-smoothing:antialiased}
a{color:inherit}:focus-visible{outline:3px solid var(--acc);outline-offset:3px;border-radius:6px}
.w{max-width:1040px;margin:0 auto;padding-left:22px;padding-right:22px}
h1,h2,h3{font-family:"Bricolage Grotesque",Inter,sans-serif;letter-spacing:-.02em;margin:0}
body>nav{position:sticky;top:0;z-index:5;background:color-mix(in srgb,var(--bg) 85%,transparent);backdrop-filter:blur(10px);border-bottom:1px solid var(--line)}
body>nav .w{display:flex;align-items:center;justify-content:space-between;min-height:60px;flex-wrap:wrap;column-gap:12px}
.logo{font-family:"Bricolage Grotesque",sans-serif;font-weight:800;font-size:19px;text-decoration:none}.logo i{font-style:normal;color:var(--acc-t)}
body>nav ul{display:flex;gap:20px;list-style:none;margin:0;padding:0;font-size:15px}body>nav ul a{text-decoration:none;color:var(--mute)}body>nav ul a:hover,body>nav ul a[aria-current]{color:var(--ink)}
@media (max-width:520px){body>nav ul{gap:14px;font-size:14px}body>nav ul li:first-child{display:none}}@media (max-width:400px){body>nav ul{gap:10px;font-size:13.5px}.logo{font-size:17px}}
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
section{padding:52px 0;border-top:1px solid var(--line);scroll-margin-top:60px}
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
.empty{color:var(--mute)}
.kr{display:grid;grid-template-columns:200px 1fr;gap:32px;align-items:start}@media (max-width:760px){.kr{grid-template-columns:1fr;gap:20px}}
.kr>img{width:200px;height:200px;object-fit:contain;background:#fff;border-radius:24px;padding:16px;border:1px solid var(--line)}@media (max-width:760px){.kr>img{width:120px;height:120px;padding:10px}}
.kr .lead{margin:10px 0 20px}.kr .cred{grid-template-columns:repeat(auto-fill,minmax(220px,1fr));margin-bottom:16px}
.kr h2{font-size:clamp(28px,4vw,40px)}.tags{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:10px;list-style:none;margin:0;padding:0}.tags small{display:block;margin-top:2px}
.tags li{border:1px solid var(--line);border-radius:14px;padding:8px 14px;font-size:14.5px;background:var(--card)}.tags a{text-decoration:none;font-weight:600}.tags a:hover{color:var(--acc-t)}.tags small{color:var(--mute)}
.klien{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:16px}
.klien h3{font-size:19px;display:flex;justify-content:space-between;gap:8px}.klien h3 span{color:var(--acc-t);font-size:15px}
.klien ul{margin:4px 0 0;padding:0 0 0 18px;color:var(--mute);font-size:15px}.klien li{margin:3px 0}.klien a{color:var(--acc-t);text-decoration-thickness:1px;text-underline-offset:2px}
figure{margin:24px 0 0}figure img{width:100%;height:auto;border-radius:var(--r);border:1px solid var(--line);background:#fff;display:block}figcaption{font-size:13.5px;color:var(--mute);margin-top:8px}
.tl{list-style:none;margin:0;padding:0;border-left:2px solid var(--line);margin-left:6px}
.tl li{position:relative;padding:0 0 26px 26px}.tl li::before{content:"";position:absolute;left:-8px;top:6px;width:14px;height:14px;border-radius:50%;background:var(--bg);border:3px solid var(--acc)}
.tl time,.tl .t{display:block;font-size:13.5px;font-weight:600;color:var(--acc-t);text-transform:uppercase;letter-spacing:.06em}
.tl h3{font-size:20px;margin:2px 0 4px}.tl p{margin:0;color:var(--mute);font-size:15.5px;max-width:68ch}
.sek{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:16px}.sek ul{margin:4px 0 0;padding:0 0 0 18px;color:var(--mute);font-size:15px}.sek li{margin:4px 0}
.more{display:inline-block;margin-top:14px;color:var(--acc-t);font-weight:600;text-decoration:none}
.wiki{display:grid;grid-template-columns:minmax(0,1fr) 300px;column-gap:40px;padding-top:44px;padding-bottom:40px}
.wlead{grid-column:1;grid-row:1}.wlead h1{font-size:clamp(36px,6vw,56px);line-height:1.05}.wlead>p:not(.kick):not(.upd){font-size:17.5px;margin:0 0 14px;max-width:68ch}.wlead a{color:var(--acc-t)}
.upd{font-size:13.5px;color:var(--mute);margin:8px 0 18px;padding-bottom:14px;border-bottom:1px solid var(--line)}
.ibox{grid-column:2;grid-row:1/span 2;align-self:start;position:sticky;top:76px;max-height:calc(100vh - 92px);overflow:auto;background:var(--card);border:1px solid var(--line);border-radius:var(--r);padding:16px;font-size:14px}
.ib-t{display:block;text-align:center;font-family:"Bricolage Grotesque",sans-serif;font-size:20px;margin-bottom:10px}
.ibox img{display:block;width:100%;height:auto;aspect-ratio:1;object-fit:cover;border-radius:12px;margin-bottom:10px}
.ibox table{width:100%;border-collapse:collapse}.ibox th,.ibox td{text-align:left;vertical-align:top;padding:7px 4px;border-top:1px solid var(--line)}.ibox th{width:38%;font-weight:600}.ibox td{color:var(--mute)}.ibox a{color:var(--acc-t)}
.ib-cta{display:grid;gap:8px;margin-top:12px}.ib-cta .btn{justify-content:center;min-height:44px;font-size:14.5px;color:inherit}.ib-cta .btn.p{color:var(--acc-ink)}
.wbody{grid-column:1;grid-row:2;min-width:0}
.wbody h2{font-size:clamp(24px,3.4vw,30px);margin:40px 0 12px;padding-bottom:6px;border-bottom:1px solid var(--line);scroll-margin-top:70px}
.wbody>h3{font-size:19px;margin:24px 0 8px;scroll-margin-top:70px}.wbody>p,.wbody>ul:not([class])>li,.refs li,.wkr p{color:var(--mute);font-size:16px;max-width:72ch}.wbody>p,.wkr p{margin:0 0 14px}
.wbody a{color:var(--acc-t)}.wbody .tl h3{margin:2px 0 4px}.wbody .cred,.wbody .tags{margin:12px 0}.wbody .cred{grid-template-columns:repeat(auto-fill,minmax(220px,1fr))}
.toc{display:inline-block;background:var(--card);border:1px solid var(--line);border-radius:14px;padding:14px 20px;margin:6px 0 4px;font-size:15px}
.toc ol{list-style:none;margin:6px 0 0;padding:0}.toc ol ol{padding-left:22px;margin:0}.toc li{margin:3px 0}.toc a{text-decoration:none;color:var(--ink)}.toc a:hover{color:var(--acc-t)}.toc span{color:var(--mute);margin-right:4px}
.ref{font-size:12px}.ref a{text-decoration:none}.refs li{font-size:14.5px}
.wkr{display:flex;gap:16px;align-items:flex-start}.wkr img{flex:none;width:72px;height:72px;object-fit:contain;background:#fff;border-radius:16px;padding:6px;border:1px solid var(--line)}
.cert{display:flex;flex-wrap:wrap;gap:20px;align-items:center;background:var(--card);border:1px solid var(--acc);border-radius:var(--r);padding:18px;margin:8px 0 12px}
.cert img{width:220px;max-width:100%;height:auto;border-radius:12px}.cert>div{flex:1 1 220px}.cert h3{font-size:24px;margin:0 0 6px}.cert .kick{margin:0 0 6px}.cert .btn{margin-top:4px;text-decoration:none}.wbody .cert .btn.p{color:var(--acc-ink)}
.hp{display:grid;grid-template-columns:minmax(0,1fr) 340px;gap:32px;align-items:start}.hp-lead{font-size:17.5px;max-width:68ch;margin:0 0 16px}
.hp-toc ul{list-style:none;display:flex;flex-wrap:wrap;gap:8px;margin:0 0 20px;padding:0}.hp-toc a{display:inline-flex;align-items:center;min-height:36px;padding:6px 12px;border:1px solid var(--line);border-radius:999px;background:var(--card);color:var(--ink);text-decoration:none;font-size:14.5px}.hp-toc a:hover{border-color:var(--acc);color:var(--acc-t)}
.hp .btn.p{text-decoration:none}.ibox.hp-box{grid-column:auto;grid-row:auto;position:static;max-height:none;overflow:visible}
@media (max-width:860px){.hp{grid-template-columns:1fr}.wiki{grid-template-columns:1fr}.ibox{grid-column:1;grid-row:2;position:static;max-height:none;overflow:visible;margin:8px 0 10px}.ibox img{max-width:220px;margin:0 auto 10px}.wbody{grid-row:3}}`;


function page({ path, title, desc, body, graph }) {
  const url = BASE + path;
  const nav = [["/", "Beranda"], ["/profil", "Profil"], ["/tulisan", "Tulisan"], ["/kegiatan", "Kegiatan"], ["/#kontak", "Kontak"]]
    .map(([h, n]) => `<li><a href="${h}"${h === path ? ' aria-current="page"' : ""}>${n}</a></li>`).join("");
  return `<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title><meta name="description" content="${esc(desc)}"><link rel="canonical" href="${url}">
<meta name="author" content="Ardin Wicak"><meta name="theme-color" content="#0e0f12">
<meta property="og:type" content="${path === "/" ? "profile" : "website"}"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${url}"><meta property="og:image" content="${PHOTO}"><meta property="og:locale" content="id_ID"><meta name="twitter:card" content="summary"><meta name="twitter:site" content="@ardinwicak">
<link rel="icon" href="/favicon.ico" sizes="48x48"><link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="/apple-touch-icon.png"><link rel="manifest" href="/site.webmanifest"><link rel="alternate" type="application/rss+xml" title="Tulisan Ardin Wicak" href="${BASE}/rss.xml">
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

const KR_IMG = "/img/logo-kr.webp", KLIEN_IMG = "/img/klien-ardin-wicak.webp";
function krSection() {
  const peran = KR_PERAN.map(([b, k]) => `<li><b>${esc(b)}</b><small>${esc(k)}</small></li>`).join("");
  const karya = KR_KARYA.map(([n, d, u]) => `<li>${u ? `<a href="${u}" rel="noopener">${esc(n)} ↗</a>` : `<b>${esc(n)}</b>`} <small>${esc(d)}</small></li>`).join("");
  return `<section id="kr"><div class="w kr"><img src="${KR_IMG}" alt="Logo Kedaulatan Rakyat" width="200" height="200" loading="lazy"><div>
<p class="kick">Portofolio terbesar</p><h2>Kedaulatan Rakyat</h2>
<p class="lead">Didirikan antara lain oleh Samawi, leluhur Ardin dari pihak ayah. Kini Ardin menjadi pemegang saham dan ikut membangun ekosistem digitalnya.</p>
<ul class="cred">${peran}</ul><ul class="tags">${karya}</ul></div></div></section>`;
}
function klienLd() {
  let n = 0;
  return { "@type": "ItemList", "@id": BASE + "/#klien", name: "Klien dan mitra Ardin Wicak", numberOfItems: KLIEN_JUMLAH, itemListElement: KLIEN.flatMap(([sek, l]) => l.map((name) => ({ "@type": "ListItem", position: ++n, item: { "@type": "Organization", name, description: "Sektor: " + sek, ...(KLIEN_URL[name] ? { url: KLIEN_URL[name] } : {}) } }))) };
}
function klienSection(full) {
  const grup = KLIEN.map(([sek, l]) => `<article class="card"><h3>${esc(sek)} <span>${l.length}</span></h3><ul>${l.map((x) => `<li>${klienNama(x)}</li>`).join("")}</ul></article>`).join("");
  return `<section id="klien"><div class="w"><div class="sh"><h2>Klien dan mitra</h2>${full ? "" : `<a href="/profil">Profil lengkap →</a>`}</div>
<p class="lead">${KLIEN_JUMLAH} brand, pengembang, instansi dan lembaga di Yogyakarta yang pernah bekerja sama dengan Ardin Wicak.</p>
<div class="klien">${grup}</div>
<figure><img src="${KLIEN_IMG}" alt="Kolase logo ${KLIEN_JUMLAH} klien Ardin Wicak: ${esc(KLIEN.flatMap(([, l]) => l).join(", "))}" width="1400" height="788" loading="lazy"><figcaption>Logo klien dan mitra.</figcaption></figure></div></section>`;
}

function home({ tulisan, kegiatan }) {
  const karya = KARYA.map(([n, d, u, t]) => `<article class="card"><h3>${n}</h3><p>${d}</p>${u ? `<a class="go" href="${u}" rel="noopener">${u.replace(/^https:\/\/(www\.)?/, "")} <span>↗</span></a>` : ""}<small>${t}</small></article>`).join("");
  const body = `<header class="hero w"><img src="${PHOTO}" alt="Foto Ardin Wicak" width="76" height="76">
<p class="kick">Ardin Wicak · Founder Conecta.id</p><h1>Saya membangun produk digital untuk media dan bisnis.</h1>
<p class="lead">Founder Conecta.id dan pembangun ekosistem digital Kedaulatan Rakyat. Menulis tentang teknologi, ekonomi dan kebijakan publik dari Yogyakarta.</p>
<div class="cta"><a class="btn p" href="#karya">Lihat karya</a><a class="btn" href="/tulisan">Baca tulisan</a></div>
<ul class="stats"><li><b>${tulisan.length}</b><span>tulisan terbit</span></li><li><b>6+</b><span>produk dan situs live</span></li><li><b>2010</b><span>mulai berkarya di web</span></li></ul></header>
<section id="profil-singkat"><div class="w hp"><div><div class="sh"><h2>Profil singkat</h2><a href="/profil">Biografi lengkap →</a></div>
<p class="hp-lead">${esc(RINGKAS)}</p>
<nav class="hp-toc" aria-label="Isi biografi"><ul>${BAGIAN.filter(([id]) => !["referensi", "pranala"].includes(id)).map(([id, t]) => `<li><a href="/profil#${id}">${t}</a></li>`).join("")}</ul></nav>
<a class="btn p" href="/profil">Baca biografi lengkap</a></div>
<aside class="ibox hp-box" aria-label="Kotak info Ardin Wicak"><b class="ib-t">Ardin Wicak</b><table><tbody>${ibRows("/profil")}</tbody></table></aside></div></section>
${krSection()}
<section id="karya"><div class="w"><div class="sh"><h2>Karya pilihan</h2></div><div class="grid">${karya}</div></div></section>
${klienSection(false)}
<section id="tulisan"><div class="w"><div class="sh"><h2>Tulisan terbaru</h2><a href="/tulisan">Semua tulisan →</a></div>${postList(tulisan.slice(0, 6))}</div></section>
<section id="kegiatan"><div class="w"><div class="sh"><h2>Kegiatan</h2><a href="/kegiatan">Semua kegiatan →</a></div>${postList(kegiatan.slice(0, 3))}</div></section>
<section id="tentang"><div class="w about"><div><div class="sh"><h2>Tentang</h2></div>
<p><strong>Ardin Wicak</strong> adalah founder Conecta.id, marketplace brand dan kreator, dan membangun ekosistem digital Kedaulatan Rakyat: portal berita, koran digital dan layanan iklan online.</p>
<p>Alumni Universitas Gadjah Mada. Pengalamannya mencakup penjualan B2B, teknisi jaringan dan mengajar.</p><a class="more" href="/profil">Baca linimasa dan profil lengkap →</a></div>
<ul class="cred"><li><b>Wakil Ketua I DPD DI Yogyakarta</b><small>Partai Rakyat Indonesia</small></li>
<li><b>Ketua Banom Kominfo</b><small>Gekrafs DIY · <a href="https://gekrafs.com/storefront/conecta" rel="noopener">Lihat storefront</a></small></li>
<li><b>Claude 101</b><small>Claude Academy (Anthropic), Desember 2026 · <a href="https://academy.claude.com/verify/713a50e550c79f73db695c6dcd40e525" rel="noopener">Verifikasi</a></small></li>
<li><b>AIClub Indonesia</b><small>Anggota terverifikasi</small></li><li><b>Merek Conecta terdaftar di DJKI</b><small>Kementerian Hukum RI</small></li>
<li><b>Conecta.id terdaftar PSE Lingkup Privat</b><small>Komdigi</small></li></ul></div></section>
<section id="kontak" class="contact"><div class="w"><h2>Punya proyek digital? Mari ngobrol.</h2><p>Kirim pesan singkat tentang kebutuhan Anda.</p>
<div class="cta"><a class="btn p" href="https://www.linkedin.com/in/ardinwicak/" rel="noopener">Kirim pesan di LinkedIn</a><a class="btn" href="https://www.instagram.com/ardinwicak/" rel="noopener">DM Instagram</a></div>
<ul class="soc"><li><a href="https://www.threads.com/@ardinwicak" rel="me noopener">Threads</a></li><li><a href="https://www.tiktok.com/@ardinwicak" rel="me noopener">TikTok</a></li><li><a href="https://x.com/ardinwicak" rel="me noopener">X</a></li><li><a href="https://www.youtube.com/@ardinwicak" rel="me noopener">YouTube</a></li></ul></div></section>`;
  const graph = [
    { "@type": "ProfilePage", "@id": BASE + "/#page", url: BASE + "/", name: "Ardin Wicak", inLanguage: "id-ID", dateModified: tulisan[0]?.d || new Date().toISOString(), mainEntity: { "@id": BASE + "/#person" }, hasPart: articleLd(tulisan.slice(0, 6)) },
    PERSON,
    { "@type": "WebSite", "@id": BASE + "/#site", url: BASE + "/", name: "ardin.dev", publisher: { "@id": BASE + "/#person" }, inLanguage: "id-ID" },
    klienLd(),
  ];
  return page({ path: "/", title: "Ardin Wicak | Founder Conecta.id, produk digital untuk media dan bisnis", desc: "Ardin Wicak, founder Conecta.id dari Yogyakarta. Karya: Epaper KR, Iklan KR, agregator rilis Jogja. Tulisan tentang teknologi, ekonomi dan kebijakan publik.", body, graph });
}

// Halaman /profil bergaya artikel biografi Wikipedia: pembuka, kotak info, daftar isi, bagian, referensi, pranala luar.
const PROFIL_DIPERBARUI = "2026-12-27";
const CLAUDE_VERIFY = "https://academy.claude.com/verify/713a50e550c79f73db695c6dcd40e525";
const GEKRAFS_URL = "https://gekrafs.com/storefront/conecta";
const RINGKAS = "Ardin Wicak adalah pengusaha digital Indonesia asal Yogyakarta, pendiri Conecta.id, pemegang saham PT BP Kedaulatan Rakyat dan Ketua Arsip dan Epaper Litbang Kedaulatan Rakyat. Ia membangun ekosistem digital Kedaulatan Rakyat, termasuk Epaper KR, Iklan KR dan portal kr.co.id, dan lulus Claude 101 dari Claude Academy milik Anthropic pada Desember 2026.";
const BAGIAN = [
  ["awal", "Kehidupan awal dan pendidikan", [["melek", "Melek teknologi sejak awal"]]],
  ["karier", "Karier", [["karier-awal", "Awal karier"], ["penjualan", "Penjualan dan pemasaran"], ["kr", "Kedaulatan Rakyat"], ["conecta", "Conecta.id"]]],
  ["sertifikasi", "Sertifikasi", []],
  ["penghargaan", "Penghargaan", []],
  ["organisasi", "Organisasi", []],
  ["keahlian", "Keahlian", []],
  ["klien", "Klien dan mitra", []],
  ["pribadi", "Kehidupan pribadi", []],
  ["linimasa", "Linimasa", []],
  ["referensi", "Referensi", []],
  ["pranala", "Pranala luar", []],
];

const ibRows = (pre) => `<tr><th scope="row">Lahir</th><td>1990-an<br>Yogyakarta, Indonesia</td></tr>
<tr><th scope="row">Kebangsaan</th><td>Indonesia</td></tr>
<tr><th scope="row">Pendidikan</th><td>Sastra Arab, Universitas Gadjah Mada (sampai semester 7)<br>Sastra Inggris, Universitas Terbuka (berjalan)</td></tr>
<tr><th scope="row">Pekerjaan</th><td>Pendiri Conecta.id<br>Staf Direktur R&amp;D, KR Group</td></tr>
<tr><th scope="row">Dikenal atas</th><td>Ekosistem digital Kedaulatan Rakyat, Conecta.id</td></tr>
<tr><th scope="row">Jabatan</th><td>Ketua Arsip dan Epaper, Litbang KR<br>Ketua Banom Kominfo, Gekrafs DIY<br>Wakil Ketua I DPD DI Yogyakarta, Partai Rakyat Indonesia</td></tr>
<tr><th scope="row">Sertifikasi</th><td><a href="${pre}#sertifikasi">Claude 101, Anthropic (2026)</a><br>dan ${SERTIFIKASI.length} sertifikat lain</td></tr>
<tr><th scope="row">Situs web</th><td><a href="/">ardin.dev</a></td></tr>
<tr><th scope="row">Media sosial</th><td><a href="https://www.instagram.com/ardinwicak/" rel="me noopener">@ardinwicak</a></td></tr>
`;

function profil() {
  const ref = (n) => `<sup class="ref"><a href="#ref-${n}">[${n}]</a></sup>`;
  const ul = (l) => `<ul>${l.map((x) => `<li>${x}</li>`).join("")}</ul>`;
  const toc = `<nav class="toc" aria-label="Daftar isi"><b>Daftar isi</b><ol>${BAGIAN.map(([id, t, sub], i) => `<li><a href="#${id}"><span>${i + 1}</span> ${t}</a>${sub.length ? `<ol>${sub.map(([sid, st], j) => `<li><a href="#${sid}"><span>${i + 1}.${j + 1}</span> ${st}</a></li>`).join("")}</ol>` : ""}</li>`).join("")}</ol></nav>`;
  const ibox = `<aside class="ibox" aria-label="Kotak info"><b class="ib-t">Ardin Wicak</b><img src="${PHOTO}" alt="Foto Ardin Wicak" width="240" height="240" loading="eager"><table><tbody>
${ibRows("")}</tbody></table><div class="ib-cta"><a class="btn p" href="https://www.instagram.com/ardinwicak/" rel="noopener">Ikuti di Instagram</a><a class="btn" href="https://www.linkedin.com/in/ardinwicak/" rel="noopener">Terhubung di LinkedIn</a></div></aside>`;
  const peran = KR_PERAN.map(([b, k]) => `<li><b>${esc(b)}</b><small>${esc(k)}</small></li>`).join("");
  const krKarya = KR_KARYA.map(([n, d, u]) => `<li>${u ? `<a href="${u}" rel="noopener">${esc(n)} ↗</a>` : `<b>${esc(n)}</b>`} <small>${esc(d)}</small></li>`).join("");
  const tl = LINIMASA.map(([y, h, t]) => `<li>${/^\d{4}(–\d{4})?$/.test(y) ? `<time datetime="${y.slice(0, 4)}">${esc(y)}</time>` : `<span class="t">${esc(y)}</span>`}<h3>${esc(h)}</h3><p>${esc(t)}</p></li>`).join("");
  const grup = KLIEN.map(([sek, l]) => `<article class="card"><h3>${esc(sek)} <span>${l.length}</span></h3><ul>${l.map((x) => `<li>${klienNama(x)}</li>`).join("")}</ul></article>`).join("");
  const sert = SERTIFIKASI.map(([n, o, w, d, u]) => `<li><b>${esc(n)}</b><small>${u ? `<a href="${u}" rel="noopener">${esc(o)} ↗</a>` : esc(o)}${w ? ", " + esc(w) : ""}</small></li>`).join("");
  const h2 = (id, t) => `<h2 id="${id}">${t}</h2>`;
  const h3 = (id, t) => `<h3 id="${id}">${t}</h3>`;
  const body = `<div class="w wiki">
<header class="wlead"><p class="kick">Profil · Biografi</p><h1>Ardin Wicak</h1><p class="upd">Diperbarui <time datetime="${PROFIL_DIPERBARUI}">${tgl(PROFIL_DIPERBARUI)}</time></p>
<p><b>Ardin Wicak</b> (lahir di Yogyakarta, 1990-an) adalah pengusaha digital Indonesia, pendiri <a href="https://conecta.id" rel="noopener">Conecta.id</a>, pemegang saham PT BP Kedaulatan Rakyat dan Ketua Arsip dan Epaper Litbang <a href="https://www.kr.co.id" rel="noopener">Kedaulatan Rakyat</a>. Ia membangun ekosistem digital Kedaulatan Rakyat, termasuk Epaper KR, Iklan KR dan portal kr.co.id, serta lulus Claude 101 dari Claude Academy milik Anthropic pada Desember 2026.${ref(1)}</p>
<p>Ia berpengalaman lebih dari 10 tahun di sales B2B, pemasaran digital dan operasional. Latar belakangnya berakar pada pesantren dan bahasa Arab: ia sudah mengajar bahasa Arab sejak SMP dan meraih juara hafalan Al-Qur'an tingkat kabupaten dan nasional. Ia menjabat Ketua Banom Kominfo Gekrafs DIY.</p></header>
${ibox}
<article class="wbody">${toc}
${h2("awal", "Kehidupan awal dan pendidikan")}
<p>Ardin lahir di Yogyakarta pada 1990-an. Dari pihak ayah ia keturunan Samawi, salah satu pendiri Kedaulatan Rakyat. Dari pihak ibu garisnya bersambung ke Nitisemito, pengusaha kretek legendaris dari Kudus, meski ia sendiri tidak merokok. Sampai sekitar 2001 ia tumbuh di Semarang: TK Puspa dan TK Ar Ridho di Bukit Kencana Jaya, lalu SD Hidayatullah Banyumanik (kelas 1 dan 2) dan SDN Meteseh (kelas 3 sampai 6).</p>
<p>Setelah sempat bersekolah di SMP 27 Semarang dan SMP Muhammadiyah Gamping, ia menempuh SMP dan SMA di Pondok Pesantren Islamic Center Bin Baz, Yogyakarta, dengan peringkat kelas selalu di kisaran 1 sampai 4. Pada 2006–2007, di kelas 2 SMP, ia terpilih sebagai satu dari dua santri yang mengajar kelas takhassus bahasa Arab untuk siswa SMP dan SMA selama setahun, dan meraih Juara 1 Harapan tahfidz se-Bin Baz. Di kelas 1 SMA ia ikut mendirikan komunitas basket Tilmidz dan membawa timnya ke LA Lights Streetball DIY 2009.</p>
<p>Selepas SMA ia setahun mengikuti sertifikasi teknisi komputer dan jaringan di IMDKOM sambil bekerja sebagai teknisi di sana. Ia lalu masuk Sastra Arab Universitas Gadjah Mada lewat SNMPTN jalur ujian dengan ijazah Paket C dan kuliah sampai semester 7, aktif di UKM basket, IMABA UGM dan LATANSA UGM. Kini ia menempuh S1 Sastra Inggris di Universitas Terbuka.</p>
${h3("melek", "Melek teknologi sejak awal")}
<p>Ardin tumbuh bersama setiap gelombang teknologi. Ponsel pertamanya Ericsson C25 semasa SMP, disusul Nokia 5210 di kelas 2. Ia sudah aktif di Friendster, Yahoo Messenger dan mIRC, dan memakai Facebook sejak awal kemunculannya. Saat Android datang, ia langsung mengoprek Samsung Galaxy Young: root dan ganti ROM, belajar dari forum Kaskus dan XDA Developers. Sejak 2010 ia menulis dan mengutak-atik web di Blogger, kebiasaan yang kini berlanjut ke Cloudflare Workers, SEO untuk mesin pencari berbasis AI, dan Claude dari Anthropic.</p>
${h2("karier", "Karier")}
${h3("karier-awal", "Awal karier")}
<p>Selepas mengajar di Bin Baz, ia bekerja sebagai admin gudang PT SAMDEMA di proyek restorasi Pasar Gabusan (2007–2008). Pada 2012–2014 ia menjadi guru tetap agama di Homeschooling Bustanul Ulum Grojogan. Pada 2014–2016 ia memegang keuangan proyek perumahan PT Jogja Graha Selaras (KR Group): mengatur arus kas, kas utama, pembayaran tukang dan pemasok, anggaran pemasaran serta IT kantor, dan melapor langsung ke Direktur BP Kedaulatan Rakyat.</p>
${h3("penjualan", "Penjualan dan pemasaran")}
<p>Pada 2016–2018 ia bekerja lepas sebagai digital marketer ritel smartphone di Yogyakarta. Pada 2018–2021 ia menjadi National Sales Officer Muncul Grup: konsultan, trainer dan teknisi ringan mesin fotokopi untuk pembeli ritel dan grosir B2B di seluruh Indonesia. Pada 2021–2026 ia menjadi ujung tombak Sales B2B Project di Qhomemart untuk proyek material bangunan, melayani kontraktor, developer perumahan dan instansi di Yogyakarta, sekaligus key account officer konsumen VIP dan product specifier.</p>
${h3("kr", "Kedaulatan Rakyat")}
<div class="wkr"><img src="${KR_IMG}" alt="Logo Kedaulatan Rakyat" width="96" height="96" loading="lazy"><p>Kedaulatan Rakyat, yang didirikan antara lain oleh leluhurnya Samawi, adalah portofolio terbesarnya saat ini. Ia pemegang saham PT BP Kedaulatan Rakyat dan Ketua Arsip dan Epaper Litbang KR. Sejak April 2026 ia menjadi Staf Direktur R&amp;D KR Group (berbasis proyek): melakukan riset diversifikasi bisnis, memimpin pengadaan dan instalasi charger kendaraan listrik sampai beroperasi, dan mengembangkan infrastruktur kr.co.id.</p></div>
<ul class="cred">${peran}</ul><ul class="tags">${krKarya}</ul>
${h3("conecta", "Conecta.id")}
<p>Ardin mendirikan <a href="https://conecta.id" rel="noopener">Conecta.id</a>, marketplace yang mempertemukan brand dengan influencer dan kreator untuk kampanye digital dan konten UGC. Merek Conecta terdaftar di DJKI Kementerian Hukum dan Conecta.id terdaftar sebagai PSE Lingkup Privat di Komdigi. Karya digital lainnya antara lain agregator rilis pemerintah Jogja, tema portal kr.co.id dan Homedroid MCP (lihat <a href="/#karya">Karya pilihan</a>). Ia juga menulis tentang teknologi, ekonomi dan kebijakan publik di kr.co.id dan situs lain.${ref(3)}</p>
${h2("sertifikasi", "Sertifikasi")}
<div class="cert"><img src="/img/claude-101-anthropic.webp" alt="Lencana Claude 101 dari Claude Academy (Anthropic), diterbitkan 16 Desember 2026" width="320" height="240" loading="lazy"><div><p class="kick">Anthropic · Claude Academy</p><h3>Claude 101</h3><p>Diterbitkan 16 Desember 2026. Kursus resmi Anthropic tentang dasar-dasar memakai Claude, model AI buatan Anthropic.</p><a class="btn p" href="${CLAUDE_VERIFY}" rel="noopener">Verifikasi sertifikat ↗</a></div></div>
<ul class="cred">${sert}</ul>
${h2("penghargaan", "Penghargaan")}
${ul(PENGHARGAAN.map(esc))}
${h2("organisasi", "Organisasi")}
${ul([`<b>Partai Rakyat Indonesia</b>: Wakil Ketua I DPD DI Yogyakarta`, `<b>Gekrafs DIY</b>: Ketua Banom Kominfo (<a href="${GEKRAFS_URL}" rel="noopener">storefront Conecta</a>)${ref(2)}`, `<b>AIClub Indonesia</b>: anggota terverifikasi`, `<b>Relawan Peduli Muslim</b>`, `<b>Radio Antar Penduduk Indonesia (RAPI)</b>`, `<b>IMABA UGM</b> dan <b>LATANSA UGM</b> (masa kuliah)`])}
${h2("keahlian", "Keahlian")}
<ul class="tags">${SEKILAS[2][1].map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
${h2("klien", "Klien dan mitra")}
<p>${KLIEN_JUMLAH} brand, pengembang, instansi dan lembaga di Yogyakarta yang pernah bekerja sama dengan Ardin Wicak.</p>
<div class="klien">${grup}</div>
<figure><img src="${KLIEN_IMG}" alt="Kolase logo ${KLIEN_JUMLAH} klien Ardin Wicak: ${esc(KLIEN.flatMap(([, l]) => l).join(", "))}" width="1400" height="788" loading="lazy"><figcaption>Logo klien dan mitra.</figcaption></figure>
${h2("pribadi", "Kehidupan pribadi")}
<p>Ardin menikah pada 2012. Pada 2020 ia mengikuti kelas pengembangan diri Dedy Susanto, dan pada 2022 ia menunaikan ibadah umrah. Ia tinggal dan berkarya di Yogyakarta.</p>
${h2("linimasa", "Linimasa")}
<ol class="tl">${tl}</ol>
${h2("referensi", "Referensi")}
<ol class="refs"><li id="ref-1"><a href="${CLAUDE_VERIFY}" rel="noopener">Verifikasi lencana Claude 101</a>, Claude Academy (Anthropic), 16 Desember 2026.</li><li id="ref-2"><a href="${GEKRAFS_URL}" rel="noopener">Storefront Conecta</a>, Gekrafs.</li><li id="ref-3"><a href="/tulisan">Daftar tulisan Ardin Wicak</a> di kr.co.id dan situs lain, ardin.dev.</li></ol>
${h2("pranala", "Pranala luar")}
${ul([`<a href="/">ardin.dev</a>, situs resmi`, `<a href="https://conecta.id" rel="noopener">conecta.id</a>`, `<a href="https://www.kr.co.id" rel="noopener">kr.co.id</a>, <a href="https://epaper.kr.co.id" rel="noopener">epaper.kr.co.id</a>, <a href="https://iklan.kr.co.id" rel="noopener">iklan.kr.co.id</a>`, ...SAME_AS.filter((u) => !u.includes("github.io")).map((u) => `<a href="${u}" rel="me noopener">${u.replace(/^https:\/\/(www\.)?/, "").replace(/\/$/, "")}</a>`)])}
</article></div>
<section class="contact"><div class="w"><h2>Ingin bekerja sama?</h2><p>Kirim pesan singkat tentang kebutuhan Anda.</p><div class="cta"><a class="btn p" href="https://www.linkedin.com/in/ardinwicak/" rel="noopener">Kirim pesan di LinkedIn</a><a class="btn" href="https://www.instagram.com/ardinwicak/" rel="noopener">DM Instagram</a></div></div></section>`;
  const desc = "Biografi Ardin Wicak: pengusaha digital dari Yogyakarta, pendiri Conecta.id dan pembangun ekosistem digital Kedaulatan Rakyat. Pendidikan, karier, sertifikasi Claude 101 Anthropic, penghargaan dan klien.";
  const graph = [
    { "@type": "ProfilePage", "@id": BASE + "/profil#page", url: BASE + "/profil", name: "Ardin Wicak: biografi", description: RINGKAS, inLanguage: "id-ID", dateModified: PROFIL_DIPERBARUI, mainEntity: { "@id": BASE + "/#person" }, isPartOf: { "@id": BASE + "/#site" }, citation: [CLAUDE_VERIFY, GEKRAFS_URL] },
    PERSON,
    { "@type": "WebSite", "@id": BASE + "/#site", url: BASE + "/", name: "ardin.dev", publisher: { "@id": BASE + "/#person" }, inLanguage: "id-ID" },
    { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "ardin.dev", item: BASE + "/" }, { "@type": "ListItem", position: 2, name: "Profil", item: BASE + "/profil" }] },
    klienLd(),
  ];
  return page({ path: "/profil", title: "Ardin Wicak: biografi, karier, sertifikasi dan klien", desc, body, graph });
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
- [Biografi lengkap](${BASE}/profil)
- [Semua tulisan](${BASE}/tulisan)
- [Kegiatan](${BASE}/kegiatan)
${SAME_AS.map((u) => `- [${u.replace(/^https:\/\/(www\.)?/, "")}](${u})`).join("\n")}

## Ringkasan
${RINGKAS}

## Sertifikasi
- [Claude 101](${CLAUDE_VERIFY}), Anthropic (Claude Academy), 16 Desember 2026
${SERTIFIKASI.map(([n, o, w, d, u]) => `- ${n}, ${u ? `[${o}](${u})` : o}${w ? ", " + w : ""}`).join("\n")}

## Kedaulatan Rakyat (portofolio terbesar)
${KR_PERAN.map(([b, k]) => `- ${b}, ${k}`).join("\n")}
${KR_KARYA.map(([n, d, u]) => `- ${u ? `[${n}](${u})` : n}: ${d}`).join("\n")}

## Karya
${KARYA.map(([n, d, u]) => `- ${u ? `[${n}](${u})` : n}: ${d}`).join("\n")}

## Klien dan mitra (${KLIEN_JUMLAH})
${KLIEN.map(([sek, l]) => `- ${sek}: ${l.map((x) => KLIEN_URL[x] ? `[${x}](${KLIEN_URL[x]})` : x).join(", ")}`).join("\n")}

## Linimasa
${LINIMASA.map(([y, h, t]) => `- ${y}: ${h}. ${t}`).join("\n")}

## Penghargaan
${PENGHARGAAN.map((x) => `- ${x}`).join("\n")}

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
    const routes = ["/", "/profil", "/tulisan", "/kegiatan", "/rss.xml", "/sitemap.xml", "/llms.txt"];
    if (!routes.includes(p)) return out(page({ path: p, title: "Halaman tidak ada | Ardin Wicak", desc: "Halaman tidak ditemukan.", body: `<header class="hero w"><h1>Halaman tidak ada.</h1><p class="lead"><a href="/">Kembali ke beranda</a></p></header>`, graph: [PERSON] }), "text/html; charset=utf-8", 404);
    const data = p === "/profil" ? null : await loadData();
    if (p === "/profil") res = out(profil(), "text/html; charset=utf-8");
    else if (p === "/") res = out(home(data), "text/html; charset=utf-8");
    else if (p === "/tulisan") res = out(listPage(p, "Tulisan", `Semua tulisan Ardin Wicak di kr.co.id dan situs lain, diperbarui otomatis. Saat ini ${data.tulisan.length} tulisan.`, data.tulisan), "text/html; charset=utf-8");
    else if (p === "/kegiatan") res = out(listPage(p, "Kegiatan", "Kegiatan, sertifikasi dan acara yang diikuti Ardin Wicak.", data.kegiatan), "text/html; charset=utf-8");
    else if (p === "/rss.xml") res = out(rss(data.tulisan), "application/rss+xml; charset=utf-8");
    else if (p === "/llms.txt") res = out(llms(data), "text/plain; charset=utf-8");
    else {
      const last = String(data.tulisan[0]?.d || new Date().toISOString()).slice(0, 10);
      res = out(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${["/", "/profil", "/tulisan", "/kegiatan"].map((u) => `<url><loc>${BASE}${u}</loc><lastmod>${last}</lastmod></url>`).join("")}</urlset>`, "application/xml; charset=utf-8");
    }
    ctx.waitUntil(cache.put(key, res.clone()));
    return res;
  },
};
