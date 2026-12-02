import { ui } from "./ui";

export const languages = {
	en: "English",
	es: "Español",
} as const;

export type Lang = keyof typeof languages;
export const defaultLang: Lang = "en";

export const ogLocale: Record<Lang, string> = {
	en: "en_US",
	es: "es_LA",
};

export function stripTrailingSlash(path: string): string {
	if (path.length > 1 && path.endsWith("/")) {
		return path.slice(0, -1);
	}
	return path || "/";
}

export function getLangFromPath(path: string): Lang {
	const clean = stripTrailingSlash(path);
	if (clean === "/es" || clean.startsWith("/es/")) {
		return "es";
	}
	return "en";
}

export function toBasePath(path: string): string {
	const clean = stripTrailingSlash(path);
	if (clean === "/es") return "/";
	if (clean.startsWith("/es/")) {
		const stripped = clean.slice(3);
		return stripped || "/";
	}
	return clean || "/";
}

export function localizePath(path: string, lang: Lang): string {
	const base = toBasePath(path);
	if (lang === "en") return base;
	return base === "/" ? "/es" : `/es${base}`;
}

export function getAlternatePaths(path: string): Record<Lang, string> {
	const base = toBasePath(path);
	return {
		en: localizePath(base, "en"),
		es: localizePath(base, "es"),
	};
}

export function useTranslations(lang: Lang) {
	return function t(key: keyof (typeof ui)["en"]): string {
		return ui[lang][key] ?? ui.en[key];
	};
}
