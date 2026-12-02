// Cuts the barbershop screens of the page (change xiax-lp-v9-barbershop-film) out of the real app
// captures of the film project. Captures are 3 px per CSS px; every cut is in CSS px.
//   CAPTURES=~/Cursor/xchair-video-barbearia/captures node scripts/barbershop-screens.mjs
import sharp from "sharp";
import path from "node:path";
import { fileURLToPath } from "node:url";

const CAPTURES = process.env.CAPTURES ?? path.join(process.env.HOME, "Cursor/xchair-video-barbearia/captures");
const OUT = path.join(path.dirname(fileURLToPath(import.meta.url)), "../public/screens");
const SCALE = 3;

/** [capture, output, box in CSS px ([x, y, w, h]); the whole capture when omitted] */
const CUTS = [
  ["theme-navalha-m", "central-home"],
  ["theme-velha-guarda-m", "central-velha-guarda"],
  ["theme-poste-m", "central-poste"],
  ["theme-oficina-m", "central-oficina"],
  ["time-1-m", "central-step-time", [0, 396, 390, 390]],
  ["ag-sat-1-m", "central-step-agenda", [0, 262, 390, 390]],
  ["ok-m", "central-step-confirmed", [0, 352, 390, 390]],
  ["ag-tE-m", "central-waitlist", [0, 284, 390, 300]],
  ["p-dash-m-full", "central-goal", [16, 1613, 358, 159]],
  ["commission-m", "central-commission", [16, 112, 358, 330]],
  ["rent-m-full", "central-rent", [8, 892, 374, 164]],
  ["tk-split-m-full", "central-ticket", [16, 862, 358, 214]],
];

for (const [capture, name, box] of CUTS) {
  const image = sharp(path.join(CAPTURES, `${capture}.png`));
  if (box) {
    const [left, top, width, height] = box.map((n) => n * SCALE);
    image.extract({ left, top, width, height });
  }
  const info = await image.webp({ quality: 88, smartSubsample: true }).toFile(path.join(OUT, `${name}.webp`));
  process.stdout.write(`${name} ${info.width}x${info.height} ${Math.round(info.size / 1024)} KB\n`);
}
