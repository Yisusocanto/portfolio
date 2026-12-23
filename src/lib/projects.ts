import { getCollection, type CollectionEntry } from "astro:content";
import type { Lang } from "@/i18n/utils";

export const WORK_ORDER = ["todo-technology", "carniceria-la-parada"] as const;
export const PROJECT_ORDER = [
	"pixel-reviews",
	"cupoflow",
	"gosh",
	"fialo",
	"venezuela-tasas-bot",
	"venezuela-tasas",
	"smart-link",
] as const;

export const FLAGSHIP_SLUGS: ReadonlySet<string> = new Set([
	"pixel-reviews",
	"cupoflow",
]);

export interface ProjectItem {
	slug: string;
	lang: Lang;
	entry: CollectionEntry<"projects">;
}

function parseEntryId(id: string): { entryLang: Lang; slug: string } {
	if (id.startsWith("es/")) {
		return { entryLang: "es", slug: id.slice(3) };
	}
	if (id.startsWith("en/")) {
		return { entryLang: "en", slug: id.slice(3) };
	}
	return { entryLang: "en", slug: id };
}

function sortByOrder(items: ProjectItem[], order: readonly string[]): ProjectItem[] {
	return [...items].sort((a, b) => {
		const aIdx = order.indexOf(a.slug);
		const bIdx = order.indexOf(b.slug);
		return (aIdx !== -1 ? aIdx : 99) - (bIdx !== -1 ? bIdx : 99);
	});
}

export async function getProjects(lang: Lang): Promise<ProjectItem[]> {
	const entries = await getCollection("projects");
	const map = new Map<string, ProjectItem>();

	for (const entry of entries) {
		const { entryLang, slug } = parseEntryId(entry.id);
		if (entryLang === "en") {
			map.set(slug, { slug, lang: "en", entry });
		}
	}

	if (lang !== "en") {
		for (const entry of entries) {
			const { entryLang, slug } = parseEntryId(entry.id);
			if (entryLang === lang) {
				map.set(slug, { slug, lang, entry });
			}
		}
	}

	return Array.from(map.values());
}

export async function getWork(lang: Lang): Promise<ProjectItem[]> {
	const all = await getProjects(lang);
	return sortByOrder(
		all.filter((p) => p.entry.data.category === "work"),
		WORK_ORDER
	);
}

export async function getPersonal(lang: Lang): Promise<ProjectItem[]> {
	const all = await getProjects(lang);
	return sortByOrder(
		all.filter((p) => p.entry.data.category !== "work"),
		PROJECT_ORDER
	);
}

export async function getAllOrdered(lang: Lang): Promise<ProjectItem[]> {
	const [work, personal] = await Promise.all([getWork(lang), getPersonal(lang)]);
	return [...work, ...personal];
}
