import { readFileSync } from "node:fs";

const key = "ad0d5e26993cc63f270059ce98f59365";
const host = "studytimer4you.com";

const sitemap = readFileSync(new URL("../dist/sitemap-0.xml", import.meta.url), "utf8");
const urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);

if (urlList.length === 0) {
	console.error("No URLs found in dist/sitemap-0.xml — run npm run build first.");
	process.exit(1);
}

const response = await fetch("https://api.indexnow.org/indexnow", {
	method: "POST",
	headers: { "Content-Type": "application/json; charset=utf-8" },
	body: JSON.stringify({
		host,
		key,
		keyLocation: `https://${host}/${key}.txt`,
		urlList,
	}),
});

const body = await response.text();
console.log(`IndexNow ${response.status} ${response.statusText} — submitted ${urlList.length} URLs`);
if (body) console.log(body);

if (!response.ok) process.exit(1);
