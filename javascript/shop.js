
const shop = document.querySelector(".produkt");

if (shop) {
    const storageKey = "huettengym-cart";
    const cartButton = document.querySelector(".cart-button");
    const cart = document.getElementById("warenkorb");
    const backdrop = document.getElementById("cart-backdrop");
    const closeButton = document.getElementById("cart-close");
    const clearButton = document.getElementById("cart-clear");
    const cartList = document.getElementById("warenkorb-liste");
    const itemTemplate = document.getElementById("cart-item-template");
    const cartCount = document.getElementById("cart-count");
    const cartTotal = document.getElementById("cart-total");
    const emptyMessage = document.getElementById("warenkorb-leer");

    let items = [];

    try {
        items = JSON.parse(localStorage.getItem(storageKey)) || [];
    } catch {
        items = [];
    }

    const formatPrice = (cents) =>
        new Intl.NumberFormat("de-DE", {
            style: "currency",
            currency: "EUR"
        }).format(cents / 100);

    const save = () => {
        localStorage.setItem(storageKey, JSON.stringify(items));
        render();
    };

    const openCart = () => {
        cart.classList.add("is-open");
        backdrop.classList.add("is-visible");
        cartButton.setAttribute("aria-expanded", "true");
    };

    const closeCart = () => {
        cart.classList.remove("is-open");
        backdrop.classList.remove("is-visible");
        cartButton.setAttribute("aria-expanded", "false");
    };

    const render = () => {
        cartList.replaceChildren();

        let count = 0;
        let total = 0;

        items.forEach((item, index) => {
            count += item.quantity;
            total += item.price * item.quantity;

            const row = itemTemplate.content.firstElementChild.cloneNode(true);
            row.querySelector(".cart-item-name").textContent = item.name;
            row.querySelector(".cart-item-quantity").textContent = String(item.quantity);
            row.querySelector(".cart-item-subtotal").textContent =
                formatPrice(item.price * item.quantity);

            const actionLabels = {
                decrease: "Menge verringern",
                increase: "Menge erhöhen",
                remove: "entfernen"
            };
            row.querySelectorAll("button[data-action]").forEach((button) => {
                button.dataset.index = String(index);
                button.setAttribute(
                    "aria-label",
                    `${item.name} ${actionLabels[button.dataset.action]}`
                );
            });

            cartList.appendChild(row);
        });

        cartCount.textContent = String(count);
        cartTotal.textContent = formatPrice(total);
        emptyMessage.hidden = items.length > 0;
        clearButton.disabled = items.length === 0;
    };

    document.querySelectorAll(".produktcard button").forEach((button) => {
        button.addEventListener("click", () => {
            const name = button.dataset.name;
            const price = Number(button.dataset.price);
            const existing = items.find((item) => item.name === name);

            if (existing) {
                existing.quantity += 1;
            } else {
                items.push({ name, price, quantity: 1 });
            }

            save();
            openCart();
        });
    });

    cartList.addEventListener("click", (event) => {
        const button = event.target.closest("button[data-action]");
        if (!button) return;

        const index = Number(button.dataset.index);
        const item = items[index];
        if (!item) return;

        if (button.dataset.action === "increase") item.quantity += 1;
        if (button.dataset.action === "decrease") item.quantity -= 1;
        if (button.dataset.action === "remove" || item.quantity <= 0) items.splice(index, 1);

        save();
    });

    clearButton.addEventListener("click", () => {
        items = [];
        save();
    });

    cartButton.addEventListener("click", openCart);
    closeButton.addEventListener("click", closeCart);
    backdrop.addEventListener("click", closeCart);

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") closeCart();
    });

    render();
}

