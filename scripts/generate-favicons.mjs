import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const rootDir = process.cwd();
const publicDir = path.join(rootDir, "public");
const svgPath = path.join(publicDir, "favicon.svg");

const rawSvg = await readFile(svgPath, "utf8");
// Strip @media dark rule for deterministic light-brand raster exports
const lightSvg = Buffer.from(
	rawSvg.replace(/@media\s*\(prefers-color-scheme:dark\)\{[^}]*\}/g, "")
);

async function renderPng(size) {
	return sharp(lightSvg, { density: 384 })
		.resize(size, size)
		.png()
		.toBuffer();
}

function buildIco(entries) {
	const header = Buffer.alloc(6);
	header.writeUInt16LE(0, 0); // Reserved
	header.writeUInt16LE(1, 2); // Type: ICO
	header.writeUInt16LE(entries.length, 4); // Image count

	let offset = 6 + 16 * entries.length;
	const dirEntries = [];

	for (const { size, buffer } of entries) {
		const dir = Buffer.alloc(16);
		dir.writeUInt8(size >= 256 ? 0 : size, 0);
		dir.writeUInt8(size >= 256 ? 0 : size, 1);
		dir.writeUInt8(0, 2);
		dir.writeUInt8(0, 3);
		dir.writeUInt16LE(1, 4); // Color planes
		dir.writeUInt16LE(32, 6); // Bits per pixel
		dir.writeUInt32LE(buffer.length, 8);
		dir.writeUInt32LE(offset, 12);
		dirEntries.push(dir);
		offset += buffer.length;
	}

	return Buffer.concat([header, ...dirEntries, ...entries.map((e) => e.buffer)]);
}

const [png16, png32, png48, png180, png192, png512, png384] = await Promise.all([
	renderPng(16),
	renderPng(32),
	renderPng(48),
	renderPng(180),
	renderPng(192),
	renderPng(512),
	renderPng(384),
]);

const maskable512 = await sharp(png384)
	.extend({
		top: 64,
		bottom: 64,
		left: 64,
		right: 64,
		background: "#472425",
	})
	.png()
	.toBuffer();

const icoBuffer = buildIco([
	{ size: 16, buffer: png16 },
	{ size: 32, buffer: png32 },
	{ size: 48, buffer: png48 },
]);

await Promise.all([
	writeFile(path.join(publicDir, "favicon.ico"), icoBuffer),
	writeFile(path.join(publicDir, "apple-touch-icon.png"), png180),
	writeFile(path.join(publicDir, "icon-192.png"), png192),
	writeFile(path.join(publicDir, "icon-512.png"), png512),
	writeFile(path.join(publicDir, "icon-maskable-512.png"), maskable512),
]);

console.log("Generated favicon.ico, apple-touch-icon.png, icon-192.png, icon-512.png, icon-maskable-512.png");
