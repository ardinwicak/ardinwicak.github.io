# ardin.dev

Portofolio Ardin Wicak di Cloudflare Worker `ardin-dev`. Satu file: `worker.js`.

- Tulisan ditarik otomatis dari feed Blogger (kr.co.id, kedaulatanrakyat.id, vinfastjogja.id, bimbeljogja.id, malioborojogja.id, ardinwicak.blogspot.com), hanya penulis profil Blogger "Ardin Wicak", tanpa label Advertorial. Cache 15-30 menit.
- Kegiatan: posting berlabel `Kegiatan` di ardinwicak.blogspot.com, plus daftar tetap di `KEGIATAN_TETAP`.
- SEO/GEO: JSON-LD ProfilePage + Person (sameAs), ItemList artikel, sitemap.xml, rss.xml, llms.txt, robots.txt. Pola diambil dari AstroPaper.
- Deploy: `npx wrangler deploy` dari folder ini.
