import { getCollection, type CollectionEntry } from 'astro:content';
import fs from 'node:fs';
import path from 'node:path';

export type Proyek = CollectionEntry<'proyek'>;

/** Rumpun risiko mengikuti urutan nomor. Batas akhir bersifat inklusif. */
export const RUMPUN = [
  { id: 'governance', sampai: 9, en: 'Strategy and governance', idn: 'Strategi dan tata kelola' },
  { id: 'credit', sampai: 20, en: 'Credit and guarantee', idn: 'Kredit dan penjaminan' },
  { id: 'market', sampai: 34, en: 'Market and liquidity', idn: 'Pasar dan likuiditas' },
  { id: 'operations', sampai: 54, en: 'Operations and safety', idn: 'Operasional dan keselamatan' },
  { id: 'fraud', sampai: 67, en: 'Fraud and compliance', idn: 'Fraud dan kepatuhan' },
  { id: 'cyber', sampai: 79, en: 'Cyber and IT', idn: 'Siber dan TI' },
  { id: 'data-ai', sampai: 89, en: 'Data privacy and AI', idn: 'Data pribadi dan AI' },
  { id: 'emerging', sampai: 100, en: 'Climate, reputation and emerging', idn: 'Iklim, reputasi, dan risiko baru' },
];
export const rumpun = (n: number) => RUMPUN.find((r) => n <= r.sampai)!;

export async function semuaProyek(): Promise<Proyek[]> {
  const p = (await getCollection('proyek')).sort((a, b) => a.data.nomor - b.data.nomor);
  p.forEach((x, i) => { if (x.data.nomor !== i + 1) throw new Error(`Nomor proyek tidak urut di folder ${x.id}: seharusnya ${i + 1}, tertulis ${x.data.nomor}`); });
  if (p.length !== 100) throw new Error(`Jumlah proyek harus 100, ditemukan ${p.length}`);
  return p;
}

const AKAR = path.resolve('proyek');
/** Semua berkas hasil di folder proyek. Kosong selama status masih "planned". */
export function berkasProyek(p: Proyek): string[] {
  if (p.data.status !== 'done') return [];
  const jalan = (dir: string): string[] => fs.readdirSync(dir, { withFileTypes: true }).flatMap((d) =>
    d.name.startsWith('.') || d.name.startsWith('~$') || d.name === 'proyek.md' ? [] : d.isDirectory() ? jalan(path.join(dir, d.name)) : [path.join(dir, d.name)]);
  const dasar = path.join(AKAR, p.id);
  return jalan(dasar).map((f) => path.relative(dasar, f).split(path.sep).join('/')).sort();
}
export const isiBerkas = (id: string, f: string) => fs.readFileSync(path.join(AKAR, id, f));
export const ukuranBerkas = (id: string, f: string) => {
  const b = fs.statSync(path.join(AKAR, id, f)).size;
  return b > 1048576 ? `${(b / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(b / 1024))} KB`;
};
