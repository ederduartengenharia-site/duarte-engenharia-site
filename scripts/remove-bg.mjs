/**
 * Remove background branco da logo e gera logo-transparent.png
 * Uso: node scripts/remove-bg.mjs
 */

import { readFileSync, writeFileSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const INPUT  = join(__dirname, "../public/logo.png");
const OUTPUT = join(__dirname, "../public/logo-transparent.png");

// Leitura manual de PNG (sem dependências externas)
const PNG_SIGNATURE = [137,80,78,71,13,10,26,10];

function readUint32(buf, offset) {
  return ((buf[offset]<<24)|(buf[offset+1]<<16)|(buf[offset+2]<<8)|buf[offset+3])>>>0;
}

function crc32(data) {
  let crc = 0xffffffff;
  for (const b of data) {
    let c = (crc ^ b) & 0xff;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    crc = (crc >>> 8) ^ c;
  }
  return (crc ^ 0xffffffff) >>> 0;
}

console.log("📂 Lendo:", INPUT);
const raw = readFileSync(INPUT);

// Valida assinatura PNG
for (let i = 0; i < 8; i++) {
  if (raw[i] !== PNG_SIGNATURE[i]) {
    console.error("❌ Arquivo não é um PNG válido.");
    process.exit(1);
  }
}

// Usa sharp se disponível (melhor qualidade)
async function runWithSharp() {
  try {
    const { default: sharp } = await import("sharp");
    console.log("✅ Sharp encontrado — usando processamento de alta qualidade");

    const img = sharp(INPUT);
    const meta = await img.metadata();
    console.log(`   Dimensões: ${meta.width}×${meta.height} px | Canais: ${meta.channels}`);

    const { data, info } = await img.ensureAlpha().raw().toBuffer({ resolveWithObject: true });

    const { width, height, channels } = info;
    const threshold = 230; // pixels mais claros que isso viram transparentes

    let removedPixels = 0;
    for (let i = 0; i < width * height; i++) {
      const r = data[i * channels];
      const g = data[i * channels + 1];
      const b = data[i * channels + 2];
      // Remove pixel se for branco/quase-branco
      if (r >= threshold && g >= threshold && b >= threshold) {
        data[i * channels + 3] = 0; // alpha = 0 (transparente)
        removedPixels++;
      }
    }

    console.log(`   Pixels transparentes: ${removedPixels.toLocaleString()} de ${(width * height).toLocaleString()}`);

    await sharp(data, { raw: { width, height, channels } })
      .png({ compressionLevel: 9, adaptiveFiltering: true })
      .toFile(OUTPUT);

    console.log("✅ Logo transparente salva em:", OUTPUT);
    console.log("\n👉 Agora copie manualmente:");
    console.log("   public/logo-transparent.png → public/logo.png");
    console.log("   (ou renomeie logo.png para logo-original.png e logo-transparent.png para logo.png)\n");
  } catch (e) {
    if (e.code === "ERR_MODULE_NOT_FOUND" || e.message?.includes("Cannot find")) {
      console.log("⚠️  Sharp não instalado. Instale com: npm install sharp");
      console.log("   Depois execute novamente: node scripts/remove-bg.mjs");
    } else {
      console.error("❌ Erro:", e.message);
    }
  }
}

runWithSharp();
