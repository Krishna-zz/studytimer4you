import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import pngToIco from "png-to-ico";
import sharp from "sharp";

const svg = readFileSync(new URL("../public/favicon.svg", import.meta.url));
const out = (name) => fileURLToPath(new URL(`../public/${name}`, import.meta.url));

function render(size) {
	return sharp(svg, { density: 384 })
		.resize(size, size, { fit: "contain", background: "#050505" })
		.png({ compressionLevel: 9 })
		.toBuffer();
}

async function plain(size, name) {
	writeFileSync(out(name), await render(size));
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

// Browser tab + bookmark icons.
await plain(16, "favicon-16x16.png");
await plain(32, "favicon-32x32.png");

// Google Search requires a square favicon that is a multiple of 48px.
await plain(48, "favicon-48x48.png");
await plain(96, "favicon-96x96.png");
await plain(144, "favicon-144x144.png");

// PWA + iOS + Windows tiles.
await plain(180, "apple-touch-icon.png");
await plain(150, "mstile-150x150.png");
await plain(192, "icon-192.png");
await plain(512, "icon-512.png");
await maskable(512, "icon-maskable-512.png");

// Classic multi-resolution favicon.ico (16, 32, 48).
const ico = await pngToIco([
	await render(16),
	await render(32),
	await render(48),
]);
writeFileSync(out("favicon.ico"), ico);

console.log(
	"Wrote favicon.ico, favicon-16x16.png, favicon-32x32.png, favicon-48x48.png, favicon-96x96.png, favicon-144x144.png, apple-touch-icon.png, mstile-150x150.png, icon-192.png, icon-512.png, icon-maskable-512.png",
);
