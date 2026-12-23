const signup = document.querySelector(".registration");
if (signup) {
const membershipForm = document.getElementById("membershipForm");
const membershipFormNotice = document.getElementById("membershipFormNotice");

if (membershipForm && membershipFormNotice) {
    membershipForm.addEventListener("submit", function (event) {
        event.preventDefault();
        membershipFormNotice.hidden = false;
    });
}

document.addEventListener("DOMContentLoaded", function () {
    trainerAuswahl();
    tarifAuswahl();
});

const vorname = document.getElementById("Vorname");
const progressfill = document.querySelector(".progress-fill");
const nachname = document.getElementById("Nachname");
const email = document.getElementById("email");
const geburtsdatum = document.getElementById("geburtsdatum");
const telefon = document.getElementById("telefon");
const dropdowntariff = document.getElementById("dropdowntariff");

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
    const tarifDropdown = document.getElementById("dropdowntariff");
    const anmeldung = document.querySelector("#anmeldung");

    buttons.forEach(function (button) {
        button.addEventListener("click", function () {
            const tarifName = button.getAttribute("data-tariff");
            if (tarifDropdown) tarifDropdown.value = tarifName;

            if (anmeldung) {
                anmeldung.scrollIntoView({ behavior: "smooth" });
            }
        });
    });
}

if (vorname) vorname.addEventListener("input", function () {
    if (vorname.value !== "") {
        progressfill.style.width = "15%";
    }
});

if (nachname) nachname.addEventListener("input", function () {
    if (nachname.value !== "") {
        progressfill.style.width = "30%";
    }
});

if (email) email.addEventListener("input", function () {
    if (email.value !== "") {
        progressfill.style.width = "45%";
    }
});

if (geburtsdatum) geburtsdatum.addEventListener("input", function () {
    if (geburtsdatum.value !== "") {
        progressfill.style.width = "60%";
    }
});

if (telefon) telefon.addEventListener("input", function () {
    if (telefon.value !== "") {
        progressfill.style.width = "75%";
    }
});

if (dropdowntariff) dropdowntariff.addEventListener("input", function () {
    if (dropdowntariff.value !== "") {
        progressfill.style.width = "99%";
    }
});
}