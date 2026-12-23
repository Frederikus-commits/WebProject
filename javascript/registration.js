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

    benutzer.push({
        name: name,
        email: email,
        passwort: passwort
    });

    localStorage.setItem("benutzer", JSON.stringify(benutzer));

    alert("Registrierung erfolgreich!");
    window.location.href = "/login/";
});
