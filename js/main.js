document.addEventListener("DOMContentLoaded", () => {
    const root = document.documentElement;
    const themeButton = document.getElementById("themeToggle");
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let savedTheme = null;

    try {
        savedTheme = localStorage.getItem("archcode-theme");
    } catch (error) {
        savedTheme = null;
    }

    if (savedTheme === "dark" || savedTheme === "light") {
        root.dataset.theme = savedTheme;
    }

    function updateThemeIcon() {
        if (!themeButton) return;

        const isDark = root.dataset.theme === "dark";
        themeButton.textContent = isDark ? "☀" : "◐";
        themeButton.setAttribute(
            "aria-label",
            isDark ? "Увімкнути світлу тему" : "Увімкнути темну тему"
        );
    }

    updateThemeIcon();

    themeButton?.addEventListener("click", () => {
        root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
        try {
            localStorage.setItem("archcode-theme", root.dataset.theme);
        } catch (error) {}
        updateThemeIcon();
    });

    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener("click", event => {
            const target = document.querySelector(link.getAttribute("href"));

            if (target) {
                event.preventDefault();
                target.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
            }
        });
    });

    const animatedItems = document.querySelectorAll(
        ".timeline-entry, .style-card, .landmark-detail, .risk-grid article, .action-list > div"
    );

    if ("IntersectionObserver" in window) {
        const animationObserver = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    animationObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.08 });

        animatedItems.forEach(item => animationObserver.observe(item));
    } else {
        animatedItems.forEach(item => item.classList.add("is-visible"));
    }

    document.querySelectorAll(".current-year").forEach(element => {
        element.textContent = new Date().getFullYear();
    });

    const backTopButton = document.getElementById("backTop");

    window.addEventListener("scroll", () => {
        backTopButton?.classList.toggle("is-visible", window.scrollY > 500);
    }, { passive: true });

    backTopButton?.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
    });
});
