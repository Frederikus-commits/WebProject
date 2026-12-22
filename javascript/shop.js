
const shop = document.querySelector(".produkt");
if(shop){
let itemcount = 0;
const checkoutcounter = document.getElementById("cart-count");
const buttons = document.querySelectorAll(".produktcard button");
buttons.forEach((button) => {
    button.addEventListener("click", () => {
        itemcount++;
        checkoutcounter.textContent = itemcount;
        const produkt=button.closest(".produktcard")
        const produktname=produkt.querySelector("H2").textContent;
        const checkoutlist =document.getElementById("warenkorb-liste");
        const placeholder= document.createElement("LI");
        checkoutlist.appendChild(placeholder);
    });
});
}

