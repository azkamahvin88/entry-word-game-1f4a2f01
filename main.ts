// WORD JENGA — titik masuk entri make.fun.
//
// Kerja file ini hanya tiga langkah:
//   1. salin game/ (dan screenshots/ bila ada) ke direktori output,
//   2. minta vendor merangkum salinan itu menjadi dossier.json,
//   3. tulis dossier.json ke direktori output.
//
// Aturan isi dossier tinggal di ./vendor/makefun-game.ts; file ini cuma
// menyiapkan bahan dan menjelaskan penolakan bila dossier ditolak.

import * as fs from "node:fs";
import * as path from "node:path";
import { fileURLToPath as ubahUrlJadiPath } from "node:url";
import { buildDossier, DossierError } from "./vendor/makefun-game.ts";

// Direktori repo = direktori tempat file ini berada.
const akarRepo: string = path.dirname(ubahUrlJadiPath(import.meta.url));

// Harness boleh menentukan direktori output lewat env; bila tidak ada,
// pakai /output seperti kebiasaan kit.
const dirOut: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Batas isi dossier, sesuai ketentuan kompetisi.
const batas = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game: { max_files: 993, max_bytes: 50331648, path_max_bytes: 1000 },
};

// Salin bahan game ke direktori output. screenshots/ sifatnya opsional.
function siapkanBahan(): void {
  fs.mkdirSync(dirOut, { recursive: true });
  fs.cpSync(path.join(akarRepo, "game"), path.join(dirOut, "game"), {
    recursive: true,
    force: true,
  });
  const dirShot = path.join(akarRepo, "screenshots");
  if (fs.existsSync(dirShot)) {
    fs.cpSync(dirShot, path.join(dirOut, "screenshots"), {
      recursive: true,
      force: true,
    });
  }
}

// Penolakan dossier dijelaskan ke stderr selengkap mungkin, lalu keluar 1.
function laporkanPenolakan(galat: DossierError): void {
  console.error("Dossier ditolak, dossier.json tidak ditulis.");
  const alasan = (galat as unknown as { reasons?: unknown }).reasons;
  if (Array.isArray(alasan)) {
    for (const satu of alasan) {
      console.error(`  - ${String(satu)}`);
    }
  }
  console.error(`Alasan penolakan: ${galat.message}`);
}

function main(): void {
  siapkanBahan();
  let isiDossier: string;
  try {
    isiDossier = buildDossier(dirOut, batas);
  } catch (galat) {
    if (galat instanceof DossierError) {
      laporkanPenolakan(galat);
      process.exit(1);
    }
    throw galat;
  }
  fs.writeFileSync(path.join(dirOut, "dossier.json"), isiDossier);
  console.log(`dossier.json ditulis ke ${dirOut}`);
}

main();
