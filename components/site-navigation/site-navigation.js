class SiteNavigation extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: "open" });
    }

    connectedCallback() {
        this.initialize();
    }

    async initialize() {
        try {
            if (!this.shadowRoot.hasChildNodes()) {
                this.shadowRoot.append(
                    await window.loadComponentTemplate("/components/site-navigation/site-navigation.html")
                );
            }
        } catch (error) {
            console.error("Die Navigation konnte nicht geladen werden.", error);
        }
    }
}

customElements.define("site-navigation", SiteNavigation);
