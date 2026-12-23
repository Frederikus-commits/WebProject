class UserLogin extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: "open" });
        this.handleStorageChange = this.handleStorageChange.bind(this);
    }

    connectedCallback() {
        this.initialize();
    }

    disconnectedCallback() {
        window.removeEventListener("storage", this.handleStorageChange);
    }

    handleStorageChange(event) {
        if (event.key === "angemeldeterBenutzer") {
            this.render();
        }
    }

    async initialize() {
        try {
            if (!this.shadowRoot.hasChildNodes()) {
                this.shadowRoot.append(
                    await window.loadComponentTemplate("/components/user-login/user-login.html")
                );
            }

            if (!this.isConnected) return;
            this.shadowRoot.querySelector("button").onclick = () => {
                localStorage.removeItem("angemeldeterBenutzer");
                window.dispatchEvent(new CustomEvent("auth-state-changed"));
                this.render();
            };
            window.addEventListener("storage", this.handleStorageChange);
            this.render();
        } catch (error) {
            console.error("Die Login-Komponente konnte nicht geladen werden.", error);
        }
    }

    render() {
        let currentUser = null;
        const storedUser = localStorage.getItem("angemeldeterBenutzer");

        if (storedUser) {
            try {
                const user = JSON.parse(storedUser);
                if (user && typeof user.name === "string" && user.name.trim()) {
                    currentUser = user;
                }
            } catch (error) {
                console.error("Der gespeicherte Benutzer konnte nicht gelesen werden.", error);
            }
        }

        const loginLink = this.shadowRoot.querySelector(".login");
        const account = this.shadowRoot.querySelector(".account");

        if (!currentUser) {
            loginLink.hidden = false;
            account.hidden = true;
            return;
        }

        loginLink.hidden = true;
        account.hidden = false;
        this.shadowRoot.querySelector(".first-name").textContent =
            currentUser.name.trim().split(/\s+/)[0];
    }
}

customElements.define("user-login", UserLogin);