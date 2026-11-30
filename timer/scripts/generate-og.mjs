import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const svg = readFileSync(new URL("./og.svg", import.meta.url));
const out = fileURLToPath(new URL("../public/og.png", import.meta.url));

await sharp(svg, { density: 144 })
	.resize(1200, 630, { fit: "contain" })
	.png({ compressionLevel: 9 })
	.toFile(out);

console.log("Wrote public/og.png (1200x630)");
