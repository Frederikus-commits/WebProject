// DAS HÜTTENGYM
// JavaScript für die Website

document.addEventListener("DOMContentLoaded", function () {

    // 1. SANFTES SCROLLEN

    const links = document.querySelectorAll('a[href^="#"]');

    links.forEach(function (link) {

        link.addEventListener("click", function (event) {

            const ziel = document.querySelector(
                this.getAttribute("href")
            );

            if (ziel) {
                event.preventDefault();

                ziel.scrollIntoView({
                    behavior: "smooth"
                });
            }

        });

    });


    // 2. ANIMATIONEN BEIM SCROLLEN

    const bereiche = document.querySelectorAll(
        ".about, .service-card, .membership-box"
    );

    const observer = new IntersectionObserver(
        function (eintraege) {

            eintraege.forEach(function (eintrag) {

                if (eintrag.isIntersecting) {

                    eintrag.target.classList.add("visible");

                    observer.unobserve(eintrag.target);

                }

            });

        },
        {
            threshold: 0.1
        }
    );

    bereiche.forEach(function (bereich) {

        bereich.classList.add("fade-in");

        observer.observe(bereich);

    });


    // 3. NAVIGATION BEIM SCROLLEN

    const header = document.querySelector("header");

    window.addEventListener("scroll", function () {

        if (header) {

            if (window.scrollY > 100) {

                header.classList.add("scrolled");

            } else {

                header.classList.remove("scrolled");

            }

        }

    });

});