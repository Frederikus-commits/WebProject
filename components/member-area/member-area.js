class MemberArea extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: "open" });
        this.update = this.update.bind(this);
    }

    connectedCallback() {
        this.initialize();
    }

    disconnectedCallback() {
        window.removeEventListener("storage", this.update);
        window.removeEventListener("auth-state-changed", this.update);
    }

    async initialize() {
        try {
            if (!this.shadowRoot.hasChildNodes()) {
                this.shadowRoot.append(
                    await window.loadComponentTemplate("/components/member-area/member-area.html")
                );
            }

            if (!this.isConnected) return;
            this.update();
            window.addEventListener("storage", this.update);
            window.addEventListener("auth-state-changed", this.update);
        } catch (error) {
            console.error("Der Mitgliederbereich konnte nicht geladen werden.", error);
        }
    }

    update() {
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

        const loggedOut = this.shadowRoot.querySelector(".logged-out");
        const loggedIn = this.shadowRoot.querySelector(".logged-in");
        loggedOut.hidden = Boolean(currentUser);
        loggedIn.hidden = !currentUser;

        if (currentUser) {
            loggedIn.querySelector(".welcome").textContent =
                `Willkommen, ${currentUser.name.trim().split(/\s+/)[0]}!`;
        }
    }
}

customElements.define("member-area", MemberArea);
