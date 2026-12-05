document.addEventListener("DOMContentLoaded", () => {
    const menuButton = document.getElementById("menuToggle");
    const navigation = document.getElementById("main-navigation");

    if (!menuButton || !navigation) return;

    function closeMenu() {
        navigation.classList.remove("is-open");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Відкрити меню");
    }

    menuButton.addEventListener("click", () => {
        const isOpen = navigation.classList.toggle("is-open");

        menuButton.setAttribute("aria-expanded", String(isOpen));
        menuButton.setAttribute(
            "aria-label",
            isOpen ? "Закрити меню" : "Відкрити меню"
        );
    });

    navigation.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape") closeMenu();
    });

    window.addEventListener("resize", () => {
        if (window.innerWidth > 900) closeMenu();
    });

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const nativePageTransitions = window.location.protocol !== "file:" &&
        window.CSS && CSS.supports && CSS.supports("view-transition-name: root");

    if (!nativePageTransitions) {
        document.addEventListener("click", event => {
            const link = event.target.closest("a[href]");
            if (!link || event.defaultPrevented || event.button !== 0 ||
                event.metaKey || event.ctrlKey || event.shiftKey || event.altKey ||
                link.target === "_blank" || link.hasAttribute("download")) return;

            const destination = new URL(link.href, window.location.href);
            const localDestination = destination.origin === window.location.origin ||
                (destination.protocol === "file:" && window.location.protocol === "file:");
            if (!localDestination || !/\.html?$/i.test(destination.pathname) ||
                destination.pathname === window.location.pathname) return;

            event.preventDefault();
            if (reducedMotion) {
                window.location.assign(destination.href);
                return;
            }

            document.documentElement.classList.add("is-page-leaving");
            window.setTimeout(() => window.location.assign(destination.href), 130);
        });
    }

});
