// Product Data using JavaScript Objects

const products = [
    {
        id: 1,
        name: "Headphones",
        price: 999,
        image: "🎧"
    },

    {
        id: 2,
        name: "Smart Watch",
        price: 1499,
        image: "⌚"
    },

    {
        id: 3,
        name: "Keyboard",
        price: 799,
        image: "⌨️"
    },

    {
        id: 4,
        name: "Mouse",
        price: 499,
        image: "🖱️"
    },

    {
        id: 5,
        name: "Speaker",
        price: 1299,
        image: "🔊"
    },

    {
        id: 6,
        name: "Camera",
        price: 2999,
        image: "📷"
    }
];


// Shopping Cart Array

let cart = [];


// HTML Elements

const productContainer =
    document.getElementById("productContainer");

const cartItems =
    document.getElementById("cartItems");

const cartCount =
    document.getElementById("cartCount");

const totalPrice =
    document.getElementById("totalPrice");

const checkoutBtn =
    document.getElementById("checkoutBtn");

const checkoutModal =
    document.getElementById("checkoutModal");

const closeModal =
    document.getElementById("closeModal");

const orderDetails =
    document.getElementById("orderDetails");

const modalTotal =
    document.getElementById("modalTotal");

const confirmBtn =
    document.getElementById("confirmBtn");


// Display Products Dynamically

function displayProducts() {

    productContainer.innerHTML = "";

    products.forEach(function(product) {

        const card = document.createElement("div");

        card.classList.add("product-card");

        card.innerHTML = `
            <div class="product-image">
                ${product.image}
            </div>

            <h3>${product.name}</h3>

            <p>₹${product.price}</p>

            <button onclick="addToCart(${product.id})">
                Add to Cart
            </button>
        `;

        productContainer.appendChild(card);

    });

}


// Add Product to Cart

function addToCart(productId) {

    const product = products.find(function(item) {
        return item.id === productId;
    });

    const existingItem = cart.find(function(item) {
        return item.id === productId;
    });

    if (existingItem) {

        existingItem.quantity++;

    } else {

        cart.push({
            ...product,
            quantity: 1
        });

    }

    updateCart();

}


// Update Cart

function updateCart() {

    cartItems.innerHTML = "";

    let count = 0;
    let total = 0;

    if (cart.length === 0) {

        cartItems.innerHTML =
            '<p class="empty">Your cart is empty!</p>';

    }

    cart.forEach(function(item) {

        count += item.quantity;

        total += item.price * item.quantity;

        const cartItem = document.createElement("div");

        cartItem.classList.add("cart-item");

        cartItem.innerHTML = `
            <div>
                <strong>${item.name}</strong>
                <p>₹${item.price} × ${item.quantity}</p>
            </div>

            <button class="remove-btn"
                onclick="removeFromCart(${item.id})">
                Remove
            </button>
        `;

        cartItems.appendChild(cartItem);

    });


    // Update Count and Total Price

    cartCount.textContent = count;

    totalPrice.textContent = total;

}


// Remove Product from Cart

function removeFromCart(productId) {

    cart = cart.filter(function(item) {
        return item.id !== productId;
    });

    updateCart();

}


// Checkout Button

checkoutBtn.addEventListener("click", function() {

    if (cart.length === 0) {

        alert("Your cart is empty! Please add products.");

        return;

    }

    showCheckout();

});


// Display Checkout Modal

function showCheckout() {

    orderDetails.innerHTML = "";

    let total = 0;

    cart.forEach(function(item) {

        const itemTotal = item.price * item.quantity;

        total += itemTotal;

        const orderItem = document.createElement("p");

        orderItem.textContent =
            `${item.name} × ${item.quantity} = ₹${itemTotal}`;

        orderDetails.appendChild(orderItem);

    });

    modalTotal.textContent = total;

    checkoutModal.style.display = "flex";

}


// Close Modal

closeModal.addEventListener("click", function() {

    checkoutModal.style.display = "none";

});


// Close Modal when clicking outside

checkoutModal.addEventListener("click", function(event) {

    if (event.target === checkoutModal) {

        checkoutModal.style.display = "none";

    }

});


// Confirm Order

confirmBtn.addEventListener("click", function() {

    alert("🎉 Your order has been placed successfully!");

    cart = [];

    updateCart();

    checkoutModal.style.display = "none";

});


// Initial Display

displayProducts();

updateCart();