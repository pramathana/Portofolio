import fs from 'node:fs';
import path from 'node:path';
import { defineConfig } from 'astro/config';

// Saat dilihat di komputer sendiri, berkas hasil dilayani langsung dari folder "proyek",
// jadi nama berkas apa pun terbaca dan perubahan langsung terlihat.
const JENIS = { '.pdf': 'application/pdf', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json' };
const berkasLokal = {
  name: 'berkas-lokal',
  hooks: {
    'astro:server:setup': ({ server }) => {
      const akar = path.resolve('proyek') + path.sep;
      server.middlewares.use((req, res, lanjut) => {
        const cocok = /^(?:\/Portofolio)?\/files\/([^?#]+)/.exec(req.url ?? ''); if (!cocok) return lanjut();
        let f; try { f = path.resolve(akar, decodeURIComponent(cocok[1])); } catch { return lanjut(); }
        if (!f.startsWith(akar) || !fs.existsSync(f) || !fs.statSync(f).isFile()) return lanjut();
        res.setHeader('Content-Type', JENIS[path.extname(f).toLowerCase()] ?? 'application/octet-stream');
        fs.createReadStream(f).pipe(res);
      });
    },
  },
};

// Kalau nama repo GitHub berubah, ubah "base" di bawah ini dan "/Portofolio" di atas.
export default defineConfig({
  site: 'https://pramathana.github.io',
  base: '/Portofolio',
  trailingSlash: 'ignore',
  devToolbar: { enabled: false },
  integrations: [berkasLokal],
});
