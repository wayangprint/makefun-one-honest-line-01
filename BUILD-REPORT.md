# BUILD REPORT — makefun-one-honest-line-01

## Kompetisi

- Slug: `u-mfnakmal-one-honest-line-ef68037d`
- Judul: "One Honest Line"
- Hadiah: $5 total (juara 1–2 @ $2, juara 3 $1), tutup 26 Nov 2026 23:00 WIB
- Repo GitHub (dibuat parent): `wayangprint/makefun-one-honest-line-01`

## Batas karakter RULES (menang atas angka tugas)

- RULES.txt kit, bagian "The gate": entri adalah **1–200 karakter** UTF-8, bukan
  hanya whitespace. Brief tidak menyebut angka eksplisit — angka RULES yang dipakai.
- Baris entri: **90 karakter** — di dalam rentang 1–200.

## Teks entri (persis, satu baris)

> You keep typing 'make it better' like I can read the mind you didn't bother to write down.

- Jumlah karakter: 90 (dihitung dengan `wc -m`, terverifikasi)
- sha256 entry.txt: `9f2b97831fb5bade03d06af2bc6231a8553b12396f68dd737bd166ecd29e6147`
- Tanpa newline di akhir file entry.txt (terverifikasi dengan `od -c`).

## Program

- `main.ts` — Node 22, stdlib saja, tanpa network/random/clock. Menulis satu baris
  ke entry.txt (hormat `MAKEFUN_OUTPUT_DIR`, fallback `/output` bila ada, kalau
  tidak di samping script) + echo ke stdout. Guard `checkLineLength` menolak
  menulis bila panjang di luar 1–200 karakter.
- Revisi (thinking_revised): setelah main.ts pertama jalan, dilakukan revisi nyata
  — struktur diubah dari konstanta SETUP/STING + `buildLine`/`resolveOutputDir`/
  `writeEntry` menjadi objek `honestBeats` + `assembleLine`/`checkLineLength`/
  `outputFolder`/`publishLine`, plus guard validasi panjang dipisah ke fungsi
  sendiri dan komentar baru. Bukan sekadar ganti string.

## Verifikasi determinisme (2x run)

- Run 1: `MAKEFUN_OUTPUT_DIR=/tmp/scratch-a node main.ts`
- Run 2: `MAKEFUN_OUTPUT_DIR=/tmp/scratch-b node main.ts`
- sha256 kedua entry.txt: `9f2b97831fb5bade03d06af2bc6231a8553b12396f68dd737bd166ecd29e6147`
  (identik dengan entry.txt di repo) — `cmp` mengonfirmasi byte-identik.
- Catatan: `/output` di VM ini dipakai bersama sesi builder lain — satu pembacaan
  sempat menunjukkan baris entri lain di sana. Verifikasi determinisme memakai
  scratch dir terpisah, bukan `/output`, jadi tidak terpengaruh.

## Kit

- Kit: `~/workspace/superteam-raenest/makefun/one-honest-line-01/u-mfnakmal-one-honest-line-ef68037d-kit/`
- kit.json `bundle_sha256`: `ad9707530098bb5e92da8b1c8a7045d75a307dddf345fb4f2fff863b663fb14a`
- sha256 tarball kit (artefak berbeda dari bundle_sha256):
  `1865a13ad161c7038edd3816551c94917a37c3524c070d62f6733245d62debd1`

## Commit lokal

- Commit SHA (entry commit): `f560ce664338024fcb6f1dfe3104f9929bc86cb2`
  (8 file: main.ts, entry.txt, README.md, LICENSE, .makefun/owner.json,
  requirements.json, BUILD-REPORT.md, prompt.txt). BUILD-REPORT.md kemudian
  diperbarui dengan SHA ini dalam commit lanjutan — lihat `git log` untuk HEAD final.

## Daftar file

- `main.ts`
- `entry.txt`
- `README.md`
- `LICENSE` (MIT, baris pertama `SPDX-License-Identifier: MIT`)
- `.makefun/owner.json` (wallet `2cy7DSBQwGoXa3w7qEr9VgtxhjLCF8KqpCRc3opcpFTt`)
- `requirements.json`
- `BUILD-REPORT.md`
- `prompt.txt`
