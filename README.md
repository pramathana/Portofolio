# Landing page portofolio Stefanus Jesano Pramathana

Situs statis dua bahasa (Inggris dan Indonesia) dengan heatmap 3D berisi **Limitless Project**, yaitu 100 proyek risiko.

**Melihat di komputer:** klik dua kali `Buka Landing Page.bat`. Perubahan yang disimpan langsung terlihat di peramban.

## Menandai satu proyek selesai

1. Buka foldernya, misalnya `proyek/003-hospital-board-risk-report/`.
2. Taruh hasilnya di folder itu: PDF, gambar, Excel, Word, atau dasbor HTML.
3. Buka `proyek.md`, lalu ubah:

```yaml
status: done
selesai: 2027-01-15
linkedin: "https://www.linkedin.com/posts/..."
ringkasan_en: "Two or three sentences: the problem, the approach, the result."
ringkasan_id: "Dua atau tiga kalimat: masalah, cara, hasil."
```

Situs mengurus sisanya: balok menyala, penghitung naik, dan halaman proyek menampilkan pratinjau serta tombol unduh.

- Pratinjau diambil dari berkas `.html` di folder proyek. Kalau tidak ada, dari PDF. Semua gambar ikut tampil.
- Dasbor HTML boleh punya subfolder sendiri untuk gaya dan skripnya.
- Penjelasan panjang bisa ditulis di bawah garis `---` terakhir di `proyek.md`.
- Pertahankan nama folder dan `nomor`. Nama folder menjadi alamat halaman yang Anda bagikan di LinkedIn.

> Situs menyembunyikan berkas proyek yang masih `planned`, tetapi repo GitHub-nya publik. Jangan menaruh draf rahasia atau data tempat kerja di folder mana pun di sini.

## Mengubah yang lain

| Yang diubah | Tempatnya |
|---|---|
| Karir, karya unggulan, publikasi, keahlian, sertifikasi | `src/data/diri.ts` |
| Judul bagian, tombol, dan kalimat lain | `src/lib/i18n.ts` |
| Warna kelima tema | bagian atas `src/styles/global.css` |
| Foto | `public/img/jesano.webp` (latar transparan, 1408 x 1156) |
| Tombol unduh CV | taruh CV **tanpa nomor HP** di `public/cv-web.pdf`; tombolnya muncul sendiri |

## Menayangkan

Pertama kali: di GitHub buka **Settings > Pages**, lalu pilih **GitHub Actions** sebagai sumbernya. Sesudah itu setiap unggahan ke cabang `main` langsung tayang di <https://pramathana.github.io/Portofolio/>.

CV asli, foto asli, dan folder `Theme` tercatat di `.gitignore`, jadi tidak ikut terunggah.
