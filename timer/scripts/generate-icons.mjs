import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const svg = readFileSync(new URL("../public/favicon.svg", import.meta.url));
const out = (name) => fileURLToPath(new URL(`../public/${name}`, import.meta.url));

async function plain(size, name) {
	await sharp(svg, { density: 384 })
		.resize(size, size, { fit: "contain", background: "#050505" })
		.png({ compressionLevel: 9 })
		.toFile(out(name));
}

// Maskable icons need their artwork inside the safe zone, so pad the mark.
async function maskable(size, name) {
	const inner = Math.round(size * 0.72);
	const mark = await sharp(svg, { density: 384 })
		.resize(inner, inner, { fit: "contain", background: { r: 5, g: 5, b: 5, alpha: 0 } })
		.png()
		.toBuffer();

	await sharp({
		create: { width: size, height: size, channels: 4, background: "#050505" },
	})
		.composite([{ input: mark, gravity: "center" }])
		.png({ compressionLevel: 9 })
		.toFile(out(name));
}

await plain(192, "icon-192.png");
await plain(512, "icon-512.png");
await plain(180, "apple-touch-icon.png");
await maskable(512, "icon-maskable-512.png");

console.log("Wrote icon-192.png, icon-512.png, apple-touch-icon.png, icon-maskable-512.png");
