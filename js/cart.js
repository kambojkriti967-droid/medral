// ==============================
// Select Elements
// ==============================

const cartItemsContainer = document.querySelector("#cart-items");
const totalPriceElement = document.querySelector("#total-price");

// ==============================
// Load Cart
// ==============================

let cart = JSON.parse(localStorage.getItem("cart")) || [];
if(cart.length == 0){

    cartItemsContainer.innerHTML = "<h2>Your cart is empty.</h2>";

    totalPriceElement.innerText = "Total : ₹0";

}


// ==============================
// Update Cart Count
// ==============================

function updateCartCount() {

    let totalItems = 0;

    cart.forEach(function(product) {
        totalItems += product.quantity;
    });

    localStorage.setItem("cartCount", totalItems);
}

// ==============================
// Display Cart Items
// ==============================

let total = 0;

cart.forEach(function(product) {

    total += product.price * product.quantity;

    cartItemsContainer.innerHTML += `

    <div class="cart-item">

        <img src="${product.image}" alt="${product.name}" width="100">

        <h3>${product.name}</h3>

        <p>₹${product.price}</p>

        <div class="quantity-box">

            <button class="minus-btn" data-id="${product.id}">
                -
            </button>

            <span>${product.quantity}</span>

            <button class="plus-btn" data-id="${product.id}">
                +
            </button>

        </div>

        <button class="remove-btn" data-id="${product.id}">
            Remove
        </button>

    </div>

    `;

});

// ==============================
// Show Total
// ==============================

totalPriceElement.innerText = "Total : ₹" + total;

// ==============================
// Plus Button
// ==============================

const plusButtons = document.querySelectorAll(".plus-btn");

plusButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const productId = Number(button.dataset.id);

        const product = cart.find(function(item) {
            return item.id === productId;
        });

        product.quantity++;

        localStorage.setItem("cart", JSON.stringify(cart));

        updateCartCount();

        location.reload();

    });

});

// ==============================
// Minus Button
// ==============================

const minusButtons = document.querySelectorAll(".minus-btn");

minusButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const productId = Number(button.dataset.id);

        const product = cart.find(function(item) {
            return item.id === productId;
        });

        if (product.quantity > 1) {

            product.quantity--;

        } else {

            cart = cart.filter(function(item) {
                return item.id !== productId;
            });

        }

        localStorage.setItem("cart", JSON.stringify(cart));

        updateCartCount();

        location.reload();

    });

});

// ==============================
// Remove Button
// ==============================

const removeButtons = document.querySelectorAll(".remove-btn");

removeButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const productId = Number(button.dataset.id);

        cart = cart.filter(function(product) {
            return product.id !== productId;
        });

        localStorage.setItem("cart", JSON.stringify(cart));

        updateCartCount();

        location.reload();

    });

});