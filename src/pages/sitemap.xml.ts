import type { APIRoute } from "astro";
import { getProjects } from "@/lib/projects";
import { localizePath } from "@/i18n/utils";

export const GET: APIRoute = async ({ site }) => {
	const baseUrl = (site ?? new URL("https://jesusocanto.me")).origin;
	const projects = await getProjects("en");

	const staticPages = [
		{ path: "/", priority: "1.0", changefreq: "weekly" },
		{ path: "/projects", priority: "0.9", changefreq: "weekly" },
		{ path: "/about-me", priority: "0.8", changefreq: "monthly" },
		{ path: "/contact", priority: "0.8", changefreq: "monthly" },
	];

	const projectPages = projects.map((project) => ({
		path: `/projects/${project.slug}`,
		priority: "0.8",
		changefreq: "monthly",
	}));

	const allBasePages = [...staticPages, ...projectPages];
	const lastmod = new Date().toISOString().split("T")[0];

	const urlEntries = allBasePages.flatMap((page) => {
		const enLoc = `${baseUrl}${localizePath(page.path, "en")}`;
		const esLoc = `${baseUrl}${localizePath(page.path, "es")}`;
		const alternates = `    <xhtml:link rel="alternate" hreflang="en" href="${enLoc}" />
    <xhtml:link rel="alternate" hreflang="es" href="${esLoc}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${enLoc}" />`;

		return [
			`  <url>
    <loc>${enLoc}</loc>
${alternates}
    <lastmod>${lastmod}</lastmod>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
  </url>`,
			`  <url>
    <loc>${esLoc}</loc>
${alternates}
    <lastmod>${lastmod}</lastmod>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
  </url>`,
		];
	});

	const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urlEntries.join("\n")}
</urlset>`;

	return new Response(xml, {
		headers: {
			"Content-Type": "application/xml; charset=utf-8",
		},
	});
};
