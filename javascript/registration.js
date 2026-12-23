const formular = document.getElementById("registrationForm");

formular.addEventListener("submit", function (event) {
    event.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim().toLowerCase();
    let passwort = document.getElementById("password").value;
    let passwortBestaetigen = document.getElementById("password-confirm").value;

    if (passwort !== passwortBestaetigen) {
        alert("Die Passwörter stimmen nicht überein!");
        return;
    }

    let benutzer = JSON.parse(localStorage.getItem("benutzer")) || [];

    for (let i = 0; i < benutzer.length; i++) {
        if (benutzer[i].email === email) {
            alert("Diese E-Mail ist bereits registriert!");
            return;
        }
    }

    const neuerBenutzer = {
        name: name,
        email: email,
        passwort: passwort
    };

    benutzer.push(neuerBenutzer);
    localStorage.setItem("benutzer", JSON.stringify(benutzer));
    localStorage.setItem("angemeldeterBenutzer", JSON.stringify({
        name: neuerBenutzer.name,
        email: neuerBenutzer.email
    }));
    window.location.href = "/";
});
