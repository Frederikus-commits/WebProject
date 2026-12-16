console.log("start")

document.addEventListener("DOMContentLoaded", function () {
    console.log("DOMContentLoaded")
    smoothScroll();
    fadeIn();
    headerScroll();
    trainerAuswahl();
    tarifAuswahl();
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

function tarifAuswahl() {
    const buttons = document.querySelectorAll(".tariff-button");
    const tarifDropdown = document.querySelector("#dropdown");
    const anmeldung = document.querySelector("#anmeldung");

    buttons.forEach(function (button) {
        button.addEventListener("click", function () {
            const tarifName = button.getAttribute("data-tariff");
            tarifDropdown.value = tarifName;

            anmeldung.scrollIntoView({
                behavior: "smooth"
            });
        });
    });
}
let Vorname = document.getElementById("Vorname");
let progressfill = document.querySelector(".progress-fill");
let Nachname = document.getElementById("Nachname");
let email = document.getElementById("email");
let geburtsdatum = document.getElementById("geburtsdatum");
let telefon = document.getElementById("telefon");
let dropdowntariff = document.getElementById("dropdowntariff");
console.log("Vorname", Vorname)
console.log("nachname", Nachname)
console.log("email", email)
console.log("geburtsdatum", geburtsdatum)
console.log("telefon", telefon)
console.log("dropdowntariff", dropdowntariff)




Vorname.addEventListener("input", function () {
    if (Vorname.value != "") {
        progressfill.style.width = "15%";
    }
});
Nachname.addEventListener("input", function () {
    if (Nachname.value != "") {
        progressfill.style.width = "30%";
    }
});
email.addEventListener("input", function () {
    if (email.value != "") {
        progressfill.style.width = "45%";
    }
});
geburtsdatum.addEventListener("input", function () {
    if (email.value != "") {
        progressfill.style.width = "60%";
    }
});
telefon.addEventListener("input", function () {
    if (email.value != "") {
        progressfill.style.width = "75%";
    }
});
dropdowntariff.addEventListener("input", function () {
    console.log("dropdowntariff - input")
    if (dropdowntariff.value != "") {
        progressfill.style.width = "99%";
    }
});
let itemcount = 0;
const checkoutcounter = document.getElementById("cart-count");
const buttons = document.querySelectorAll(".produktkarte button");
buttons.forEach((button) => {
    button.addEventListener("click", () => {
        itemcount++;
    });
});


