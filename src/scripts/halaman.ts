// Interaksi semua halaman: menu, tema, judul, batas larut, perjalanan, karya, dan kisi proyek.
const $ = <T extends Element = HTMLElement>(s: string, d: ParentNode = document) => d.querySelector<T>(s);
const $$ = <T extends Element = HTMLElement>(s: string, d: ParentNode = document) => [...d.querySelectorAll<T>(s)];
const akar = document.documentElement;
const tenang = matchMedia('(prefers-reduced-motion: reduce)').matches;
const jepit = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));

/* ---------- Satu putaran untuk semua yang mengikuti guliran ---------- */
const ikut: (() => void)[] = []; let antri = false;
const jadwal = () => { if (!antri) { antri = true; requestAnimationFrame(() => { antri = false; ikut.forEach((f) => f()); }); } };
addEventListener('scroll', jadwal, { passive: true }); addEventListener('resize', jadwal);

/* ---------- Kepala halaman ---------- */
const kepala = $('.kepala')!; let yLalu = scrollY;
ikut.push(() => { const y = scrollY; kepala.classList.toggle('padat', y > 40); if (Math.abs(y - yLalu) > 6) { kepala.classList.toggle('sembunyi', y > yLalu && y > 500); yLalu = y; } });
const tbMenu = $('.tb-menu'); const menu = (buka: boolean) => { akar.classList.toggle('menu-buka', buka); tbMenu?.setAttribute('aria-expanded', String(buka)); };
tbMenu?.addEventListener('click', () => menu(!akar.classList.contains('menu-buka')));
$$('.kepala nav a').forEach((a) => a.addEventListener('click', () => menu(false)));

/* ---------- Tema ---------- */
const tbTema = $('.tb-tema')!, laci = $('.laci')!;
const bukaLaci = (b: boolean) => { laci.hidden = !b; tbTema.setAttribute('aria-expanded', String(b)); };
const tandai = () => $$<HTMLButtonElement>('[data-pilih-tema]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.pilihTema === akar.dataset.tema)));
tbTema.addEventListener('click', () => bukaLaci(laci.hidden));
document.addEventListener('click', (e) => { if (!(e.target as Element).closest('.pilih-tema')) bukaLaci(false); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { if (!laci.hidden) { bukaLaci(false); tbTema.focus(); } if (akar.classList.contains('menu-buka')) { menu(false); tbMenu?.focus(); } } });
$$<HTMLButtonElement>('[data-pilih-tema]').forEach((b) => b.addEventListener('click', () => {
  const pasang = () => { akar.dataset.tema = b.dataset.pilihTema!; try { localStorage.setItem('tema', b.dataset.pilihTema!); } catch {} tandai(); dispatchEvent(new Event('tema')); };
  if (tenang || !document.startViewTransition) return pasang();
  const r = tbTema.getBoundingClientRect(); akar.style.setProperty('--lx', `${r.x + r.width / 2}px`); akar.style.setProperty('--ly', `${r.y + r.height / 2}px`);
  akar.classList.add('ganti-tema'); document.startViewTransition(pasang).finished.finally(() => akar.classList.remove('ganti-tema'));
}));
tandai();

/* ---------- Muncul saat terlihat ---------- */
const saatTampak = (el: Element, f: () => void, batas = 0.35) => { const io = new IntersectionObserver((e) => { if (e.some((x) => x.isIntersecting)) { io.disconnect(); f(); } }, { threshold: batas }); io.observe(el); };
$$('.buka').forEach((h) => saatTampak(h, () => h.classList.add('on'), 0.3));

/* ---------- Batas antarbagian larut sel demi sel ---------- */
$$<HTMLCanvasElement>('.larut').forEach((k) => {
  const c = k.getContext('2d')!; let pLalu = -1;
  const lukis = (paksa = false) => {
    const r = k.getBoundingClientRect(); if (r.bottom < -50 || r.top > innerHeight + 50) return;
    const p = tenang ? 1 : jepit((innerHeight - r.top) / ((innerHeight + r.height) * 0.86)); if (!paksa && Math.abs(p - pLalu) < 0.002) return; pLalu = p;
    const s = Math.min(devicePixelRatio, 2), w = Math.round(r.width * s), h = Math.round(r.height * s); if (k.width !== w || k.height !== h) { k.width = w; k.height = h; }
    const kol = r.width < 820 ? 14 : 30, u = w / kol, bar = Math.ceil(h / u); c.clearRect(0, 0, w, h);
    const g = getComputedStyle(akar); c.fillStyle = g.getPropertyValue(k.dataset.ke!).trim(); const aksen = g.getPropertyValue('--ac').trim(), dasar = c.fillStyle;
    for (let y = 0; y < bar; y++) for (let x = 0; x < kol; x++) {
      const a = Math.abs(Math.sin(x * 12.9898 + y * 78.233) * 43758.5453) % 1, mulai = (y / bar) * 0.55 + a * 0.3, q = jepit((p - mulai) / 0.15);
      if (q <= 0) continue; const z = u * q + (q === 1 ? 1 : 0), d = (u - u * q) / 2, yy = h - (y + 1) * u; // baris dihitung dari bawah
      c.fillStyle = q < 0.96 && a > 0.55 ? aksen : dasar; c.fillRect(x * u + d, yy + d, z, z);
    }
  };
  ikut.push(() => lukis()); addEventListener('tema', () => lukis(true)); lukis(true);
});

/* ---------- Foto tersusun dari kepingan sel ---------- */
const potret = $('.potret');
if (potret) {
  const img = $<HTMLImageElement>('img', potret)!, k = $<HTMLCanvasElement>('canvas', potret)!;
  const susun = async () => {
    try { await img.decode(); } catch { potret.classList.add('utuh'); return; }
    if (tenang) { potret.classList.add('utuh'); return; }
    const W = img.clientWidth, H = img.clientHeight, s = Math.min(devicePixelRatio, 2), c = k.getContext('2d')!, kol = 22, u = W / kol, bar = Math.ceil(H / u);
    // Kanvas lebih besar dari foto supaya kepingan bisa datang dari luar bingkai
    const L = W * 0.25; k.width = (W + 2 * L) * s; k.height = (H + L) * s; Object.assign(k.style, { width: `${W + 2 * L}px`, height: `${H + L}px`, left: `${-L}px`, maxWidth: 'none' });
    const keping = Array.from({ length: kol * bar }, (_, i) => { const x = i % kol, y = Math.floor(i / kol); return { x, y, a: Math.random() * 6.28, j: 90 + Math.random() * W * 0.45, m: (1 - y / bar) * 0.75 + Math.random() * 0.55 }; });
    const awal = performance.now(), nx = img.naturalWidth / W;
    const putar = (kini: number) => {
      const t = (kini - awal) / 1000; c.setTransform(s, 0, 0, s, L * s, L * s); c.clearRect(-L, -L, W + 2 * L, H + L);
      for (const p of keping) {
        const q = jepit((t - p.m) / 0.8); if (q <= 0) continue; const e = 1 - Math.pow(1 - q, 4), z = u * (0.25 + 0.75 * e), sisa = (1 - e) * p.j;
        const tinggiSisa = Math.min(u, H - p.y * u); c.globalAlpha = Math.min(1, q * 3);
        c.drawImage(img, p.x * u * nx, p.y * u * nx, u * nx, tinggiSisa * nx, p.x * u + (u - z) / 2 + Math.cos(p.a) * sisa, p.y * u + (u - z) / 2 + Math.sin(p.a) * sisa, z + (q === 1 ? 0.6 : 0), z * tinggiSisa / u + (q === 1 ? 0.6 : 0));
      }
      if (t < 2.2) requestAnimationFrame(putar); else potret.classList.add('utuh');
    };
    requestAnimationFrame(putar);
  };
  saatTampak(potret, susun, 0.3);
  if (!tenang) addEventListener('pointermove', (e) => {
    const x = e.clientX / innerWidth - 0.5, y = e.clientY / innerHeight - 0.5; $('.foto', potret)!.style.transform = `translate(${x * 14}px, ${jepit(y * 8, 0, 8)}px)`; $('.kisi', potret)!.style.transform = `translate(${x * -26}px, ${y * -16}px)`;
  }, { passive: true });
}

/* ---------- Perjalanan: garis datar di layar lebar, garis tegak di ponsel ---------- */
const jejak = $('.jejak');
if (jejak) {
  const daftar = $('.titik-daftar', jejak)!, titik = $$('.titik', jejak), ujung = $('.ujung', jejak)!, tangga = $<SVGSVGElement>('.tangga', jejak)!, isiGaris = $('.isi-garis', jejak)!, judul = $('.kepala-jejak', jejak)!, tahun = $('.tahun', jejak)!;
  let datar = false, X: number[] = [], Y: number[] = [], total = 0, awal = 0;
  const susun = () => {
    datar = !tenang && innerWidth >= 1024 && innerHeight >= 640; jejak.classList.toggle('datar', datar);
    if (!datar) { jejak.style.height = ''; daftar.style.transform = ''; return; }
    const h = innerHeight; awal = Math.max(96, innerWidth * 0.07); let x = awal; X = []; Y = [];
    titik.forEach((t, i) => {
      const y = h * 0.86 - (h * 0.6) * (i / (titik.length - 1)); X.push(x); Y.push(y); t.style.setProperty('--x', `${x}px`); t.style.setProperty('--y', `${y}px`);
      const atas = i < titik.length / 2; t.classList.toggle('atas', atas); t.classList.toggle('bawah', !atas); x += t.classList.contains('kecil') ? 345 : 390;
    });
    total = x + innerWidth * 0.12; jejak.style.setProperty('--total', `${total}px`); jejak.style.height = `${h + (total - awal) * 0.85}px`;
    const depan = titik.findIndex((t) => t.classList.contains('depan')); const jalur = (a: number, b: number) => { let s = `M${X[a]} ${Y[a]}`; for (let i = a + 1; i <= b; i++) s += `H${X[i]}V${Y[i]}`; return s; };
    tangga.setAttribute('viewBox', `0 0 ${total} ${h}`); $$('path', tangga as unknown as ParentNode).forEach((p, i) => p.setAttribute('d', i % 2 ? jalur(depan - 1, titik.length - 1) : jalur(0, depan - 1)));
  };
  const gerak = () => {
    const r = jejak.getBoundingClientRect(); if (r.bottom < -200 || r.top > innerHeight + 200) return;
    if (datar) {
      const p = jepit(-r.top / (r.height - innerHeight)), x = awal + (X.at(-1)! - awal) * p, geser = jepit(x - innerWidth * 0.56, 0, total - innerWidth);
      let i = 0; while (i < X.length - 1 && X[i + 1] <= x + 0.5) i++;
      daftar.style.transform = `translateX(${-geser}px)`; ujung.style.transform = `translate(${x}px, ${Y[i]}px) rotate(${x * 0.35}deg)`; $<SVGRectElement>('#potong rect', tangga)!.setAttribute('width', String(x));
      titik.forEach((t, j) => t.classList.toggle('on', j <= i)); judul.style.opacity = String(jepit(1 - (geser - 60) / 260));
      const th = titik[i].dataset.tahun!; if (tahun.textContent !== th) { tahun.textContent = th; if (tahun.getAnimations) tahun.animate([{ clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 -10% 0)' }], { duration: 500, easing: 'cubic-bezier(.2,.8,.2,1)' }); }
      tahun.style.transform = `translateY(${Math.pow(p, 0.6) * innerHeight * 0.54}px)`;
      judul.style.visibility = geser > 330 ? 'hidden' : '';
    } else {
      const d = daftar.getBoundingClientRect(), p = tenang ? 1 : jepit((innerHeight * 0.66 - d.top) / d.height); isiGaris.style.setProperty('--maju', String(p));
      titik.forEach((t) => t.classList.toggle('on', tenang || t.getBoundingClientRect().top < innerHeight * 0.68));
    }
  };
  titik.forEach((t, i) => {
    const b = $('button', t)!; b.addEventListener('click', () => b.setAttribute('aria-expanded', String(b.getAttribute('aria-expanded') !== 'true')));
    b.addEventListener('focus', () => { if (datar && b.matches(':focus-visible')) { daftar.parentElement!.scrollLeft = 0; const p = (X[i] - awal) / (X.at(-1)! - awal); scrollTo({ top: jejak.offsetTop + p * (jejak.offsetHeight - innerHeight) + 2, behavior: 'instant' }); } });
  });
  susun(); addEventListener('resize', susun); ikut.push(gerak); gerak();
}

/* ---------- Karya: panel yang melebar ---------- */
const panel = $('.panel-karya');
if (panel) {
  const semua = $$('.karya', panel);
  const ukur = () => { const n = semua.length, w = panel.clientWidth - 6 * (n - 1); panel.style.setProperty('--lebar-buka', `${(w * 9) / (9 + n - 1)}px`); };
  semua.forEach((k) => {
    $('.buka-panel', k)!.addEventListener('click', () => { semua.forEach((x) => { const on = x === k; x.classList.toggle('on', on); $('.buka-panel', x)!.setAttribute('aria-expanded', String(on)); }); $('a', k)?.focus({ preventScroll: true }); });
    if (!tenang) k.addEventListener('pointermove', (e) => { const r = k.getBoundingClientRect(); k.style.setProperty('--gx', `${((e.clientX - r.left) / r.width - 0.5) * -2.4}%`); k.style.setProperty('--gy', `${((e.clientY - r.top) / r.height - 0.5) * -2.4}%`); });
  });
  ukur(); new ResizeObserver(ukur).observe(panel);
}

/* ---------- Video karya: berputar hanya saat terlihat ---------- */
$$<HTMLVideoElement>('.rupa video, .rupa-besar video').forEach((v) => {
  if (tenang) { v.controls = true; return; } // pengunjung yang mengurangi gerak memutarnya sendiri
  new IntersectionObserver(([e]) => { if (e.isIntersecting && getComputedStyle(v).visibility !== 'hidden') v.play().catch(() => {}); else v.pause(); }, { threshold: 0.3 }).observe(v);
  const k = v.closest('.karya'); if (k) new MutationObserver(() => { if (k.classList.contains('on')) v.play().catch(() => {}); else v.pause(); }).observe(k, { attributes: true, attributeFilter: ['class'] });
});

/* ---------- Kisi 100 proyek ---------- */
const kisi = $('.kisi100');
if (kisi) {
  const sel = $$<HTMLAnchorElement>('a', kisi), baris = $$('.daftar100 li'), info = $('.info')!, lembar = $('.lembar')!, cari = $<HTMLInputElement>('#cari')!, jumlah = $('.jumlah')!, kosong = $('.kosong')!;
  let kelompok = '', terpilih: HTMLAnchorElement | null = null;
  saatTampak(kisi, () => { kisi.classList.add('on'); setTimeout(() => kisi.classList.add('tenang'), 1400); }, 0.12);
  const tampil = (a: HTMLAnchorElement | null) => {
    if (a === terpilih) return; terpilih?.classList.remove('pilih'); terpilih = a; a?.classList.add('pilih');
    if (!a) return;
    const isi = $<HTMLTemplateElement>(`#p${a.dataset.n}`)!.content; info.replaceChildren(isi.cloneNode(true));
    $('p', lembar)!.textContent = $('h3', isi)!.textContent; $<HTMLAnchorElement>('a', lembar)!.href = a.href;
  };
  let sentuh = false; addEventListener('pointerdown', (e) => { sentuh = e.pointerType === 'touch'; if (sentuh && !(e.target as Element).closest('.kisi100 a, .lembar')) lembar.classList.remove('on'); }, { passive: true });
  sel.forEach((a) => {
    a.addEventListener('pointerenter', (e) => { if (e.pointerType !== 'touch') tampil(a); }); a.addEventListener('focus', () => { if (!sentuh) tampil(a); });
    a.addEventListener('click', (e) => { if (sentuh) { e.preventDefault(); tampil(a); lembar.classList.add('on'); } });
  });
  if (!matchMedia('(hover: none)').matches) tampil(sel[0]);
  const saring = () => {
    const q = cari.value.trim().toLowerCase(); let n = 0;
    sel.forEach((a, i) => { const ya = (!kelompok || a.dataset.r === kelompok) && (!q || a.dataset.q!.includes(q)); a.classList.toggle('luar', !ya); a.tabIndex = ya ? 0 : -1; baris[i].classList.toggle('luar', !ya); if (ya) n++; });
    jumlah.textContent = jumlah.dataset.pola!.replace('#', String(n)); kosong.hidden = n > 0;
  };
  cari.addEventListener('input', saring);
  $$<HTMLButtonElement>('.kelompok button').forEach((b) => b.addEventListener('click', () => { kelompok = b.dataset.r!; $$('.kelompok button').forEach((x) => x.setAttribute('aria-pressed', String(x === b))); saring(); }));
  $('.kosong button')!.addEventListener('click', () => { cari.value = ''; $<HTMLButtonElement>('.kelompok button')!.click(); cari.focus(); });
  $$<HTMLButtonElement>('.tampil button').forEach((b) => b.addEventListener('click', () => { const d = b.dataset.v === 'daftar'; $('.arena')!.hidden = d; $('.daftar100')!.hidden = !d; lembar.classList.remove('on'); $$('.tampil button').forEach((x) => x.setAttribute('aria-pressed', String(x === b))); }));
}

/* ---------- Sel yang diklik membesar menjadi halaman proyek ---------- */
const jadiBlok = (el: HTMLElement | null) => { if (el) el.style.viewTransitionName = 'proyek'; };
document.addEventListener('click', (e) => {
  const a = (e.target as Element).closest<HTMLAnchorElement>('a[data-buka]'); if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey) return;
  $$('[style*="view-transition-name"]').forEach((x) => (x.style.viewTransitionName = '')); if (!$('.blok')) jadiBlok(a.closest<HTMLElement>('.karya') ?? a);
});
addEventListener('pageshow', (e) => { if (e.persisted) $$('[style*="view-transition-name"]').forEach((x) => (x.style.viewTransitionName = '')); });

/* ---------- Hero 3D ---------- */
const kanvas = $<HTMLCanvasElement>('.hero canvas');
if (kanvas) {
  const label = $('.label3d')!, petunjuk = $('.petunjuk')!; const buka = () => { akar.classList.remove('intro'); clearTimeout((window as any).__batasIntro); try { localStorage.setItem('pernah', '1'); sessionStorage.setItem('sesi', '1'); } catch {} };
  const data: { u: string; j: string; s: string; d: boolean }[] = JSON.parse($('#data-hero')!.textContent!);
  if (matchMedia('(hover: none)').matches) petunjuk.textContent = petunjuk.dataset.sentuh!;
  const lewati = $('.lewati')!; lewati.addEventListener('click', buka);
  import('./heatmap').then(({ buatHeatmap }) => {
    const mode = akar.classList.contains('intro') ? ((window as any).__intro as 'penuh' | 'singkat') : 'tanpa';
    const h = buatHeatmap(kanvas, {
      mode, tenang, selesai: data.map((x) => x.d), onSiap: buka,
      onSorot(n, x, y) {
        label.classList.toggle('on', n !== null); if (n === null) return; const p = data[n - 1];
        if (label.dataset.n !== String(n)) { label.dataset.n = String(n); label.replaceChildren(p.j, Object.assign(document.createElement('small'), { textContent: p.s })); }
        const w = label.offsetWidth, t = label.offsetHeight; label.style.transform = `translate(${jepit(x - w / 2, 12, kanvas.clientWidth - w - 12)}px, ${Math.max(76, y - t - 10)}px)`;
      },
      onBuka(n) { jadiBlok(label); location.href = data[n - 1].u; },
    });
    clearTimeout((window as any).__batasIntro); // 3D sudah jalan: di tab latar, pembuka menunggu sampai tab dilihat
    akar.classList.add('ada-3d'); lewati.addEventListener('click', () => h.lewati()); addEventListener('keydown', (e) => { if (e.key === 'Escape' && akar.classList.contains('intro')) lewati.click(); });
  }).catch(() => { akar.classList.add('tanpa-3d'); buka(); });
}
jadwal();
