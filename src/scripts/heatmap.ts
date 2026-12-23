// Heatmap 3D: 900 kubus. Tahap A membentuk nama (50 x 18), tahap B menjadi 10 x 10 petak proyek (3 x 3 kubus per petak).
import {
  Color, DirectionalLight, DynamicDrawUsage, HemisphereLight, InstancedMesh, MathUtils, Matrix4, MeshStandardMaterial, NoToneMapping,
  PerspectiveCamera, Plane, PMREMGenerator, PointLight, Quaternion, Raycaster, Scene, SRGBColorSpace, Vector2, Vector3, WebGLRenderer,
} from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

export type Mode = 'penuh' | 'singkat' | 'tanpa';
type Opsi = { mode: Mode; selesai: boolean[]; tenang: boolean; onSiap: () => void; onSorot: (n: number | null, x: number, y: number) => void; onBuka: (n: number) => void };

const HURUF: Record<string, string[]> = {
  S: ['####', '#...', '####', '...#', '####'], T: ['###', '.#.', '.#.', '.#.', '.#.'], E: ['###', '#..', '##.', '#..', '###'],
  F: ['###', '#..', '##.', '#..', '#..'], A: ['.#.', '#.#', '###', '#.#', '#.#'], N: ['#..#', '##.#', '#.##', '#..#', '#..#'],
  U: ['#..#', '#..#', '#..#', '#..#', '.##.'], J: ['..#', '..#', '..#', '#.#', '###'], O: ['.##.', '#..#', '#..#', '#..#', '.##.'],
  P: ['###.', '#..#', '###.', '#...', '#...'], R: ['###.', '#..#', '###.', '#.#.', '#..#'], M: ['#...#', '##.##', '#.#.#', '#...#', '#...#'], H: ['#..#', '#..#', '####', '#..#', '#..#'],
};
const KOLOM = 50, JML = 900, PETAK = 3.35;

/** Tentukan sel mana yang menyala untuk membentuk nama tiga baris. */
function petaNama() {
  const nyala = new Uint8Array(JML);
  ['STEFANUS', 'JESANO', 'PRAMATHANA'].forEach((kata, b) => {
    const lebar = [...kata].reduce((s, h) => s + HURUF[h][0].length + 1, -1);
    let x = Math.floor((KOLOM - lebar) / 2);
    const y = b * 6;
    for (const h of kata) {
      HURUF[h].forEach((r, i) => [...r].forEach((c, j) => { if (c === '#') nyala[(y + i) * KOLOM + x + j] = 1; }));
      x += HURUF[h][0].length + 1;
    }
  });
  return nyala;
}
const halus = (a: number, b: number, x: number) => { const t = MathUtils.clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const acak = (i: number) => { const s = Math.sin(i * 127.1 + 11.7) * 43758.5453; return s - Math.floor(s); };

export function buatHeatmap(kanvas: HTMLCanvasElement, o: Opsi) {
  const gl = new WebGLRenderer({ canvas: kanvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
  gl.outputColorSpace = SRGBColorSpace; gl.toneMapping = NoToneMapping;
  const adegan = new Scene(), kamera = new PerspectiveCamera(30, 1, 1, 400);
  const pm = new PMREMGenerator(gl); adegan.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture; adegan.environmentIntensity = 0.55; pm.dispose();
  const langit = new HemisphereLight(0xffffff, 0x000000, 0.9), arah = new DirectionalLight(0xffffff, 1.5), sorot = new PointLight(0xffffff, 0, 26, 1.4);
  arah.position.set(-14, 26, 12); adegan.add(langit, arah, sorot);

  const mesh = new InstancedMesh(new RoundedBoxGeometry(1, 1, 1, 2, 0.09), new MeshStandardMaterial({ metalness: 0.28, roughness: 0.42 }), JML);
  mesh.instanceMatrix.setUsage(DynamicDrawUsage); mesh.frustumCulled = false; adegan.add(mesh);

  // Posisi awal dan akhir setiap kubus
  const nyala = petaNama(), petak = new Uint8Array(JML), ax = new Float32Array(JML), ay = new Float32Array(JML), bx = new Float32Array(JML), bz = new Float32Array(JML), r1 = new Float32Array(JML), r2 = new Float32Array(JML);
  const urut = [...Array(JML).keys()].sort((p, q) => (p % KOLOM) - (q % KOLOM) || p - q); // per kolom, supaya tetangga tetap berdekatan
  urut.forEach((i, k) => {
    const gx = Math.floor(k / 30), gz = k % 30, tx = Math.floor(gx / 3), tz = Math.floor(gz / 3);
    petak[i] = tz * 10 + tx;
    bx[i] = (tx - 4.5) * PETAK + (gx % 3) - 1; bz[i] = (tz - 4.5) * PETAK + (gz % 3) - 1;
    ax[i] = (i % KOLOM) - (KOLOM - 1) / 2; ay[i] = 8 - Math.floor(i / KOLOM);
    r1[i] = acak(i); r2[i] = acak(i + 5000);
  });

  // Warna mengikuti tema
  const w = { sf: new Color(), sfT: new Color(), ac: new Color(), acT: new Color(), terang: 0 };
  function bacaTema(langsung = false) {
    const g = getComputedStyle(document.documentElement), v = (n: string) => g.getPropertyValue(n).trim();
    w.sfT.set(v('--balok')); w.acT.set(v('--ac')); w.terang = new Color(v('--bg')).getHSL({ h: 0, s: 0, l: 0 }).l > 0.5 ? 1 : 0;
    if (langsung) { w.sf.copy(w.sfT); w.ac.copy(w.acT); }
    langit.groundColor.set(v('--bg')); langit.intensity = w.terang ? 0.85 : 0.75; arah.intensity = w.terang ? 1.55 : 1.6;
    adegan.environmentIntensity = w.terang ? 0.32 : 0.6; sorot.color.copy(w.acT);
    minta();
  }

  // Waktu pembuka (detik)
  const T = o.mode === 'penuh' ? { nama: 1.35, pindah: 1.95, habis: 4 } : o.mode === 'singkat' ? { nama: 0, pindah: 0, habis: 1.1 } : { nama: 0, pindah: 0, habis: 0 };
  let t = 0, laju = 1, siap = false, jam = 0, gulir = 0, lebar = 1, tinggi = 1, ponsel = false;
  const angkat = new Float32Array(100), kursor = new Vector2(0, 0), lihat = new Vector2(0, 0), titik = new Vector3(999, 0, 999); let ada = 0, dekat = 0, sorotN: number | null = null;
  const bidang = new Plane(new Vector3(0, 1, 0), -0.9), sinar = new Raycaster();

  function ukur() {
    lebar = kanvas.clientWidth; tinggi = kanvas.clientHeight; ponsel = lebar < 820;
    gl.setPixelRatio(Math.min(devicePixelRatio, ponsel ? 1.5 : 2)); gl.setSize(lebar, tinggi, false);
    kamera.aspect = lebar / tinggi; minta();
  }

  const m = new Matrix4(), pos = new Vector3(), skala = new Vector3(), putar = new Quaternion(), warna = new Color(), camA = new Vector3(), camB = new Vector3();
  function gambar(dt: number) {
    const lantai = o.tenang ? 0 : jam;
    w.sf.lerp(w.sfT, 1 - Math.exp(-dt * 6)); w.ac.lerp(w.acT, 1 - Math.exp(-dt * 6));
    lihat.lerp(kursor, 1 - Math.exp(-dt * 3)); dekat += ((sorotN === null ? 0 : 1) * ada - dekat) * (1 - Math.exp(-dt * 7));

    // Kamera: depan (nama) ke isometrik (petak), lalu naik saat digulir
    const pc = o.mode === 'penuh' ? halus(T.pindah, T.habis - 0.25, t) : 1;
    const th = Math.tan(MathUtils.degToRad(15)), jarakA = Math.max(27 / (th * kamera.aspect), 13 / th);
    camA.set(0, 0, jarakA);
    const jauh = ponsel ? 104 / Math.min(1, kamera.aspect * 1.75) : 90 / Math.min(1, kamera.aspect / 1.55);
    const sudut = 0.72 + lihat.x * 0.09 + gulir * 0.5 + (o.tenang ? 0 : Math.sin(jam * 0.13) * 0.05), naik = 0.54 + lihat.y * 0.05 + gulir * 0.55;
    camB.set(Math.sin(sudut) * Math.cos(naik), Math.sin(naik), Math.cos(sudut) * Math.cos(naik)).multiplyScalar(jauh * (1 + gulir * 0.12));
    kamera.position.lerpVectors(camA, camB, pc); kamera.lookAt(0, 0, 0);
    kamera.setViewOffset(lebar, tinggi, ponsel ? 0 : -lebar * 0.2 * pc, ponsel ? tinggi * 0.235 * pc : tinggi * 0.015 * pc, lebar, tinggi);

    const sapu = ((lantai * 0.11) % 1.5) * 26 - 6; // pita cahaya yang lewat pelan
    for (let n = 0; n < 100; n++) angkat[n] += ((n === sorotN && siap ? 1 : 0) - angkat[n]) * (1 - Math.exp(-dt * 10));
    for (let i = 0; i < JML; i++) {
      const n = petak[i], L = nyala[i];
      const kx = ((i % KOLOM) / KOLOM), masuk = o.mode === 'penuh' ? halus(kx * 0.55 + r1[i] * 0.45, kx * 0.55 + r1[i] * 0.45 + 0.32, t) : o.mode === 'singkat' ? halus(r1[i] * 0.45, r1[i] * 0.45 + 0.5, t) : 1;
      const mulai = T.pindah + (n % 10 + Math.floor(n / 10)) * 0.035 + r2[i] * 0.35, p = o.mode === 'penuh' ? halus(mulai, mulai + 0.95, t) : 1;
      const tx = n % 10, tz = Math.floor(n / 10);
      const jarak = Math.hypot(bx[i] - titik.x, bz[i] - titik.z), gembung = Math.exp(-jarak * jarak / 34) * dekat;
      const ombak = Math.sin(tx * 0.62 + lantai * 0.55) * Math.cos(tz * 0.5 - lantai * 0.42) * 0.5 + 0.5;
      const beres = o.selesai[n] ? 1 : 0;
      const h = (0.8 + ombak * 3.4 + beres * 1.3 + gembung * 2.1 + angkat[n] * 1.5) * (1 - gulir * 0.75);
      const lompat = Math.sin(p * Math.PI) * (5 + r1[i] * 9);
      pos.set(MathUtils.lerp(ax[i], bx[i], p), MathUtils.lerp(ay[i], h / 2, p) + lompat * 0.5, MathUtils.lerp(0, bz[i], p) + lompat * (1 - pc * 0.6));
      const besar = masuk * MathUtils.lerp(L ? 0.9 : i >= 17 * KOLOM ? 0 : 0.8, 0.965, p); // baris ke-18 disembunyikan saat membentuk nama
      skala.set(besar, MathUtils.lerp(besar, Math.max(0.12, h) * masuk, p), besar);
      m.compose(pos, putar, skala); mesh.setMatrixAt(i, m);
      const kilat = o.mode === 'penuh' ? L * halus(0.35 + kx * 0.6, 0.7 + kx * 0.6, t) : 0;
      const pita = Math.exp(-Math.pow((tx + tz) - sapu, 2) / 3.2) * 0.42;
      const cahaya = MathUtils.lerp(kilat, Math.min(1, beres + (Math.pow(ombak, 3) * 0.34 + pita) * (1 - gulir) + gembung * 0.6 + angkat[n]), p);
      warna.copy(w.sf); if (!L && p < 1) warna.multiplyScalar(MathUtils.lerp(w.terang ? 1 : 0.62, 1, p));
      warna.lerp(w.ac, cahaya); mesh.setColorAt(i, warna);
    }
    mesh.instanceMatrix.needsUpdate = true; if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    sorot.position.set(titik.x, 6, titik.z); sorot.intensity = dekat * (w.terang ? 14 : 34);
    gl.render(adegan, kamera);
    if (siap && sorotN !== null) {
      pos.set((sorotN % 10 - 4.5) * PETAK, 4.6, (Math.floor(sorotN / 10) - 4.5) * PETAK).project(kamera);
      o.onSorot(sorotN + 1, (pos.x + 1) / 2 * lebar, (1 - pos.y) / 2 * tinggi);
    }
  }

  function arahkan(e: PointerEvent) {
    const r = kanvas.getBoundingClientRect(); kursor.set((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2);
    if (!siap) return;
    kamera.updateMatrixWorld(); sinar.setFromCamera(kursor, kamera); const kena = sinar.ray.intersectPlane(bidang, pos);
    const tx = kena ? Math.round(pos.x / PETAK + 4.5) : -1, tz = kena ? Math.round(pos.z / PETAK + 4.5) : -1;
    const di = kena && tx >= 0 && tx < 10 && tz >= 0 && tz < 10;
    if (di) { titik.copy(pos); ada = 1; }
    pilih(di ? tz * 10 + tx : null); minta();
  }
  function pilih(n: number | null) {
    if (n === sorotN) return; sorotN = n; kanvas.style.cursor = n === null ? '' : 'pointer'; if (n === null) { o.onSorot(null, 0, 0); }
  }
  let bawah: [number, number, number | null] | null = null;
  kanvas.addEventListener('pointermove', (e) => { if (e.pointerType !== 'touch') arahkan(e); });
  kanvas.addEventListener('pointerleave', (e) => { if (e.pointerType !== 'touch') { pilih(null); minta(); } });
  kanvas.addEventListener('pointerdown', (e) => { bawah = [e.clientX, e.clientY, sorotN]; });
  kanvas.addEventListener('pointerup', (e) => {
    if (!bawah || Math.hypot(e.clientX - bawah[0], e.clientY - bawah[1]) > 10) return;
    arahkan(e); if (sorotN !== null && (e.pointerType !== 'touch' || bawah[2] === sorotN)) o.onBuka(sorotN + 1);
  });

  // Putaran gambar berhenti saat hero tidak terlihat atau tab disembunyikan
  let tampak = true, id = 0, lalu = 0, sisa = 0;
  function minta() { sisa = 90; if (!id && tampak && !document.hidden) { lalu = performance.now(); id = requestAnimationFrame(putaran); } }
  function putaran(kini: number) {
    id = 0; const nyata = Math.min(0.15, (kini - lalu) / 1000), dt = Math.min(0.05, nyata); lalu = kini; jam += dt;
    if (t < T.habis) t = Math.min(T.habis, t + nyata * laju);
    if (!siap && t >= T.habis * 0.86) { siap = true; o.onSiap(); }
    gambar(dt); sisa--;
    if (tampak && !document.hidden && (!o.tenang || sisa > 0)) id = requestAnimationFrame(putaran);
  }
  new IntersectionObserver(([e]) => { tampak = e.isIntersecting; if (tampak) minta(); }).observe(kanvas);
  document.addEventListener('visibilitychange', () => minta());
  new ResizeObserver(ukur).observe(kanvas);
  addEventListener('scroll', () => { gulir = MathUtils.clamp(scrollY / Math.max(1, tinggi), 0, 1); }, { passive: true });
  gulir = MathUtils.clamp(scrollY / Math.max(1, innerHeight), 0, 1);
  addEventListener('tema', () => bacaTema());
  bacaTema(true); ukur(); minta();
  return { lewati() { laju = 9; }, get siap() { return siap; } };
}
