export const SITE_NAME = "Studytimer4you";
export const SITE_URL = (import.meta.env.SITE ?? "https://studytimer4you.com").replace(/\/+$/, "");

export function absoluteUrl(path: string): string {
	return new URL(path.replace(/^\/+/, ""), `${SITE_URL}/`).href;
}

export type FaqItem = { q: string; a: string };

export function faqSchema(items: FaqItem[]) {
	return {
		"@context": "https://schema.org",
		"@type": "FAQPage",
		mainEntity: items.map(({ q, a }) => ({
			"@type": "Question",
			name: q,
			acceptedAnswer: {
				"@type": "Answer",
				text: a,
			},
		})),
	};
}

export function siteSchema() {
	return {
		"@context": "https://schema.org",
		"@type": "WebSite",
		name: SITE_NAME,
		url: `${SITE_URL}/`,
		inLanguage: "en",
		publisher: {
			"@type": "Organization",
			name: SITE_NAME,
			url: `${SITE_URL}/`,
			logo: {
				"@type": "ImageObject",
				url: absoluteUrl("/icon-512.png"),
				width: 512,
				height: 512,
			},
		},
	};
}

export function webAppSchema(opts: {
	name: string;
	description: string;
	path: string;
	features?: string[];
}) {
	return {
		"@context": "https://schema.org",
		"@type": "WebApplication",
		name: opts.name,
		description: opts.description,
		url: absoluteUrl(opts.path),
		applicationCategory: "UtilitiesApplication",
		applicationSubCategory: "Study timer",
		operatingSystem: "Any",
		browserRequirements: "Requires JavaScript. Requires HTML5.",
		isAccessibleForFree: true,
		offers: {
			"@type": "Offer",
			price: "0",
			priceCurrency: "USD",
		},
		featureList: opts.features,
		publisher: {
			"@type": "Organization",
			name: SITE_NAME,
			url: `${SITE_URL}/`,
		},
	};
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
	return {
		"@context": "https://schema.org",
		"@type": "BreadcrumbList",
		itemListElement: items.map((item, index) => ({
			"@type": "ListItem",
			position: index + 1,
			name: item.name,
			item: absoluteUrl(item.path),
		})),
	};
}

export function articleSchema(opts: {
	headline: string;
	description: string;
	path: string;
	datePublished: string;
	dateModified: string;
}) {
	return {
		"@context": "https://schema.org",
		"@type": "Article",
		headline: opts.headline,
		description: opts.description,
		url: absoluteUrl(opts.path),
		mainEntityOfPage: absoluteUrl(opts.path),
		datePublished: opts.datePublished,
		dateModified: opts.dateModified,
		inLanguage: "en",
		image: {
			"@type": "ImageObject",
			url: absoluteUrl("/og.png"),
			width: 1200,
			height: 630,
		},
		author: {
			"@type": "Organization",
			name: SITE_NAME,
			url: `${SITE_URL}/`,
		},
		publisher: {
			"@type": "Organization",
			name: SITE_NAME,
			url: `${SITE_URL}/`,
		},
	};
}
