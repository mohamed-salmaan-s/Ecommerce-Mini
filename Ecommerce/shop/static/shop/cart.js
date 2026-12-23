
let cart = JSON.parse(localStorage.getItem("cart")) || [];

function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCart();
}

function addToCart(id, name, price) {

    let existing = cart.find(item => item.id === id);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({
            id: id,
            name: name,
            price: price,
            quantity: 1
        });
    }

    saveCart();

    alert("Product added to cart!");
}

function updateCart() {

    let count = cart.reduce(
        (total, item) => total + item.quantity, 0
    );

    let countElement = document.getElementById("cart-count");

    if (countElement) {
        countElement.innerText = count;
    }

    let total = 0;

    let html = cart.map((item, index) => {

        total += item.price * item.quantity;

        return `
            <p>
                ${item.name} - ₹${item.price}
                x ${item.quantity}

                <button onclick="removeItem(${index})">
                    Remove
                </button>
            </p>
        `;

    }).join("");

    let itemsElement = document.getElementById("cart-items");
    let totalElement = document.getElementById("cart-total");

    if (itemsElement) itemsElement.innerHTML = html;
    if (totalElement) totalElement.innerText = total;
}

function removeItem(index) {
    cart.splice(index, 1);
    saveCart();
}

function showCart() {
    document.getElementById("cart-box").style.display = "block";
    updateCart();
}

function hideCart() {
    document.getElementById("cart-box").style.display = "none";
}

document.addEventListener("DOMContentLoaded", updateCart);
