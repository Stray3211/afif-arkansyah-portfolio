
/**
 * =========================================
 * WEBPERSONAL
 * Afif Arkansyah - Personal Portfolio
 * =========================================
 */

document.documentElement.classList.add("js-enabled");


document.addEventListener("DOMContentLoaded", () => {

    const root = document.documentElement;
    const preloader = document.getElementById("preloader");

    let loadingFinished = false;


    /* =====================================
       01. INTRO / PRELOADER
    ===================================== */

    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    const minimumLoadingTime = prefersReducedMotion ? 0 : 1600;


    function finishLoading() {

        if (loadingFinished) {
            return;
        }

        loadingFinished = true;

        root.classList.add("is-ready");

        if (preloader) {
            preloader.classList.add("is-hidden");
        }

        console.log("Preloader completed.");

    }


    window.setTimeout(
        finishLoading,
        minimumLoadingTime
    );


    // Emergency fallback
    window.setTimeout(
        finishLoading,
        4000
    );


    /* =====================================
       02. NAVIGATION
    ===================================== */

    const navigationLinks = document.querySelectorAll(
        ".rail-index, .mobile-nav-link"
    );

    const navigationSections = [
        "intro",
        "profile",
        "education",
        "experience",
        "skills",
        "mancity",
        "hobbies",
        "contact"
    ];


    function updateNavigation() {

        const currentPosition = window.scrollY + 180;

        let activeSection = "intro";


        navigationSections.forEach((sectionId) => {

            const section = document.getElementById(sectionId);

            if (!section) {
                return;
            }

            const sectionTop =
                section.getBoundingClientRect().top + window.scrollY;

            if (currentPosition >= sectionTop) {
                activeSection = sectionId;
            }

        });


        navigationLinks.forEach((link) => {

            const linkTarget = link.getAttribute("href");

            const isActive =
                linkTarget === `#${activeSection}`;

            link.classList.toggle(
                "active",
                isActive
            );

        });

    }


    /* Update when scrolling */

    window.addEventListener(
        "scroll",
        updateNavigation,
        { passive: true }
    );


    /* Update when navigation is clicked */

    navigationLinks.forEach((link) => {

        link.addEventListener("click", () => {

            const target = link.getAttribute("href");

            if (!target) {
                return;
            }

            navigationLinks.forEach((item) => {
                item.classList.remove("active");
            });

            link.classList.add("active");

        });

    });


    updateNavigation();


    /* =====================================
       03. CONSOLE INFORMATION
    ===================================== */

    console.log(
        "%c WEBPERSONAL ",
        "background:#00E676;color:#090B0A;font-weight:bold;padding:6px 10px;"
    );

    console.log(
        "Afif Arkansyah | Personal Portfolio"
    );

    console.log(
        "Navigation sections: 8"
    );

    console.log(
        "All local scripts initialized successfully."
    );

});
