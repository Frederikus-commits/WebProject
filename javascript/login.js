const loginFormular = document.getElementById("loginForm");
const loginMessage = document.getElementById("loginMessage");

loginFormular.addEventListener("submit", function (event) {
    event.preventDefault();
    loginMessage.textContent = "";

    let email = document.getElementById("email").value.trim().toLowerCase();
    let passwort = document.getElementById("password").value;
    let benutzer = JSON.parse(localStorage.getItem("benutzer")) || [];

    for (let i = 0; i < benutzer.length; i++) {
        if (benutzer[i].email === email && benutzer[i].passwort === passwort) {
            localStorage.setItem("angemeldeterBenutzer", JSON.stringify({
                name: benutzer[i].name,
                email: benutzer[i].email
            }));
            window.location.href = "/";
            return;
        }
    }

    loginMessage.textContent = "E-Mail oder Passwort ist falsch.";
});