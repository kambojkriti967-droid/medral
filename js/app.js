// ==============================
// Product Database
// ==============================

const products = [
    {
        id: 1,
        name: "Whey Protein",
        price: 2499,
        image: "img/wheyprotein.png"
    },
    {
        id: 2,
        name: "Creatine",
        price: 899,
        image: "img/creatine1.png"
    },
    {
        id: 3,
        name: "Multivitamin",
        price: 699,
        image: "img/multivitamins.png"
    }
];

// ==============================
// Load Cart Count
// ==============================

const cartButtons = document.querySelectorAll(".cart-btn");
const cartCountElement = document.querySelector("#cart-count");

let cartCount = Number(localStorage.getItem("cartCount")) || 0;
cartCountElement.innerText = cartCount;

// ==============================
// Load Cart Array
// ==============================

let cart = JSON.parse(localStorage.getItem("cart")) || [];

// ==============================
// Add To Cart
// ==============================

cartButtons.forEach(function(button){

    button.addEventListener("click", function(){

        const productId = Number(button.dataset.id);

        const product = products.find(function(item){
            return item.id === productId;
        });

        const existingProduct = cart.find(function(item){
            return item.id === productId;
        });

        if(existingProduct){

            existingProduct.quantity++;

        }else{

            const cartProduct = {
                id: product.id,
                name: product.name,
                price: product.price,
                image: product.image,
                quantity: 1
            };

            cart.push(cartProduct);
        }

        localStorage.setItem("cart", JSON.stringify(cart));

        let totalItems = 0;

        cart.forEach(function(item){
            totalItems += item.quantity;
        });

        cartCountElement.innerText = totalItems;
        localStorage.setItem("cartCount", totalItems);

        alert(product.name + " Added to Cart");

    });

});