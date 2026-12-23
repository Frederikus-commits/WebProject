const loginFormular = document.getElementById("loginForm");

const query = new URLSearchParams(window.location.search);
if (query.get("hinweis") === "mitgliederbereich") {
    alert("Du musst dich anmelden, um den Mitgliederbereich zu öffnen.");
}

loginFormular.addEventListener("submit", function (event) {
    event.preventDefault();

    let email = document.getElementById("email").value.trim().toLowerCase();
    let passwort = document.getElementById("password").value;
    let benutzer = JSON.parse(localStorage.getItem("benutzer")) || [];

    for (let i = 0; i < benutzer.length; i++) {
        if (benutzer[i].email === email && benutzer[i].passwort === passwort) {
            alert("Login erfolgreich!");
            window.location.href = "/";
            return;
        }
    }

    alert("E-Mail oder Passwort ist falsch!");
});