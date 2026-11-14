import type { APIRoute } from "astro";
import { getCollection } from "astro:content";

export const GET: APIRoute = async ({ site }) => {
	const baseUrl = (site ?? new URL("https://jesusocanto.me")).origin;
	const projects = await getCollection("projects");

	const staticPages = [
		{ path: "/", priority: "1.0", changefreq: "weekly" },
		{ path: "/projects", priority: "0.9", changefreq: "weekly" },
		{ path: "/about-me", priority: "0.8", changefreq: "monthly" },
		{ path: "/contact", priority: "0.8", changefreq: "monthly" },
	];

	const projectPages = projects.map((project) => ({
		path: `/projects/${project.id}`,
		priority: "0.8",
		changefreq: "monthly",
	}));

	const allPages = [...staticPages, ...projectPages];
	const lastmod = new Date().toISOString().split("T")[0];

	const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allPages
	.map(
		(page) => `  <url>
    <loc>${baseUrl}${page.path}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
  </url>`
	)
	.join("\n")}
</urlset>`;

	return new Response(xml, {
		headers: {
			"Content-Type": "application/xml; charset=utf-8",
		},
	});
};
