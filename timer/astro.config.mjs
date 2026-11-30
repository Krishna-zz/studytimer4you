// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
	site: process.env.SITE_URL ?? 'https://studytimer4you.com',
	trailingSlash: 'always',
	integrations: [sitemap()],
	devToolbar: {
		enabled: false,
	},
	server: {
		host: true,
	},
});
