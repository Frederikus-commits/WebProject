console.log("start")

document.addEventListener("DOMContentLoaded", function () {
    console.log("DOMContentLoaded")
    smoothScroll();
    fadeIn();
    headerScroll();
    trainerAuswahl();
});

function smoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');
    links.forEach(function (link) {
        link.addEventListener("click", function (event) {
            const ziel = document.querySelector(this.getAttribute("href"));

            if (ziel) {
                event.preventDefault();
                ziel.scrollIntoView({
                    behavior: "smooth"
                });
            }
        });
    });
}

function fadeIn() {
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
}

function headerScroll() {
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
}
function trainerAuswahl() {

    const buttons = document.querySelectorAll(".trainer-button");
    const trainerDropdown = document.querySelector("#trainer");
    const probetraining = document.querySelector("#probetraining");

    buttons.forEach(function (button) {

        button.addEventListener("click", function () {

            const trainerName = button.getAttribute("data-trainer");

            trainerDropdown.value = trainerName;

            probetraining.scrollIntoView({
                behavior: "smooth"
            });

        });

    });

}