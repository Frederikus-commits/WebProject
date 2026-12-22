const signup = document.querySelector(".registration");
if(signup){
document.addEventListener("DOMContentLoaded", function () {
    console.log("DOMContentLoaded")
    trainerAuswahl();
    tarifAuswahl();
});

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
}