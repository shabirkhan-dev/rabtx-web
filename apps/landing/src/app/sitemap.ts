import type { MetadataRoute } from "next";
import { PRODUCTS } from "@/lib/products";

export default function sitemap(): MetadataRoute.Sitemap {
	const products = PRODUCTS.map((p) => ({
		url: `https://rabtx.dev/products/${p.slug}`,
		lastModified: p.updatedAt,
		changeFrequency: "monthly" as const,
		priority: 0.8,
	}));
	const newestProduct = products.map((e) => e.lastModified).reduce((a, b) => (a > b ? a : b));
	return [
		{ url: "https://rabtx.dev/", lastModified: newestProduct, changeFrequency: "monthly", priority: 1 },
		{ url: "https://rabtx.dev/products", lastModified: newestProduct, changeFrequency: "monthly", priority: 0.9 },
		...products,
		{ url: "https://rabtx.dev/contact", changeFrequency: "yearly", priority: 0.5 },
	];
}
