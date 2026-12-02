// 1. Scroll Reveal Observer
const revealEls = document.querySelectorAll<HTMLElement>("[data-reveal]");
if (revealEls.length > 0) {
	if ("IntersectionObserver" in window) {
		const io = new IntersectionObserver(
			(entries) => {
				for (const entry of entries) {
					if (entry.isIntersecting) {
						entry.target.classList.add("is-visible");
						io.unobserve(entry.target);
					}
				}
			},
			{ threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
		);
		for (const el of revealEls) {
			io.observe(el);
		}
	} else {
		for (const el of revealEls) {
			el.classList.add("is-visible");
		}
	}
}

// 2. Header Scroll State
const header = document.querySelector<HTMLElement>("[data-site-header]");
if (header) {
	const onScroll = () => {
		if (window.scrollY > 16) {
			header.setAttribute("data-scrolled", "true");
		} else {
			header.removeAttribute("data-scrolled");
		}
	};
	onScroll();
	window.addEventListener("scroll", onScroll, { passive: true });
}

// 3. Theme Toggle (supports multiple instances via data-theme-toggle)
const themeButtons = document.querySelectorAll<HTMLButtonElement>("[data-theme-toggle]");
for (const btn of themeButtons) {
	btn.addEventListener("click", () => {
		const html = document.documentElement;
		const isDark = html.classList.contains("dark");
		if (isDark) {
			html.classList.remove("dark");
			html.classList.add("light");
			try {
				localStorage.theme = "light";
			} catch {}
		} else {
			html.classList.remove("light");
			html.classList.add("dark");
			try {
				localStorage.theme = "dark";
			} catch {}
		}
	});
}

// 4. Language Switch Persistence
const langLinks = document.querySelectorAll<HTMLAnchorElement>("[data-set-lang]");
for (const link of langLinks) {
	link.addEventListener("click", () => {
		const lang = link.getAttribute("data-set-lang");
		if (lang) {
			try {
				localStorage.lang = lang;
			} catch {}
		}
	});
}

// 5. Live Local Clock
const clocks = document.querySelectorAll<HTMLTimeElement>("[data-clock]");
if (clocks.length > 0) {
	const updateClocks = () => {
		const now = new Date();
		for (const el of clocks) {
			const tz = el.getAttribute("data-tz") || "America/Caracas";
			const locale = el.getAttribute("data-locale") || "en";
			try {
				el.textContent = new Intl.DateTimeFormat(locale === "es" ? "es-VE" : "en-US", {
					hour: "2-digit",
					minute: "2-digit",
					hour12: false,
					timeZone: tz,
				}).format(now);
			} catch {}
		}
	};
	updateClocks();
	window.setInterval(updateClocks, 30000);
}

// 6. Copy Email Button
const copyButtons = document.querySelectorAll<HTMLButtonElement>("[data-copy]");
for (const btn of copyButtons) {
	btn.addEventListener("click", async () => {
		const text = btn.getAttribute("data-copy");
		if (!text) return;
		const copyLabel = btn.getAttribute("data-label-copy") || "Copy";
		const copiedLabel = btn.getAttribute("data-label-copied") || "Copied!";
		const labelEl = btn.querySelector<HTMLElement>("[data-copy-label]");

		let ok = false;
		try {
			if (navigator.clipboard && window.isSecureContext) {
				await navigator.clipboard.writeText(text);
				ok = true;
			}
		} catch {}

		if (!ok) {
			try {
				const ta = document.createElement("textarea");
				ta.value = text;
				ta.style.position = "fixed";
				ta.style.opacity = "0";
				document.body.appendChild(ta);
				ta.focus();
				ta.select();
				ok = document.execCommand("copy");
				document.body.removeChild(ta);
			} catch {}
		}

		if (ok && labelEl) {
			labelEl.textContent = copiedLabel;
			btn.setAttribute("data-copied", "true");
			window.setTimeout(() => {
				labelEl.textContent = copyLabel;
				btn.removeAttribute("data-copied");
			}, 2200);
		}
	});
}

// 7. Mobile Menu Popover Close on Link Click
const mobileMenu = document.getElementById("mobile-menu");
if (mobileMenu) {
	const menuLinks = mobileMenu.querySelectorAll<HTMLAnchorElement>("a[href]");
	for (const a of menuLinks) {
		a.addEventListener("click", () => {
			if (typeof mobileMenu.hidePopover === "function") {
				try {
					mobileMenu.hidePopover();
				} catch {}
			}
		});
	}
}
