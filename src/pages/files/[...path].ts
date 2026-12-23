// Menayangkan berkas hasil dari folder proyek yang berstatus "done".
import type { APIRoute } from 'astro';
import { berkasProyek, isiBerkas, semuaProyek } from '../../lib/proyek';

const JENIS: Record<string, string> = { pdf: 'application/pdf', png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', webp: 'image/webp', svg: 'image/svg+xml', html: 'text/html; charset=utf-8', css: 'text/css', js: 'text/javascript', json: 'application/json' };

export async function getStaticPaths() {
  return (await semuaProyek()).flatMap((p) => berkasProyek(p).map((f) => ({ params: { path: `${p.id}/${f}` }, props: { id: p.id, f } })));
}
export const GET: APIRoute = ({ props }) =>
  new Response(new Uint8Array(isiBerkas(props.id, props.f)), { headers: { 'Content-Type': JENIS[props.f.split('.').pop()!.toLowerCase()] ?? 'application/octet-stream' } });
