/* =========================
   CART + CHECKOUT
========================= */
let cart = JSON.parse(localStorage.getItem("Checkout")) || [];
let shippingCost = 250;

// Add item to cart with name and price
function addToCart(name, price) {
    cart.push({
        name: name,
        price: price,
        qty: 1
    });
    localStorage.setItem("Checkout", JSON.stringify(cart));
    alert(name + " added to cart!");
}

// Load cart for index page (simple list)
function loadCart() {
    let list = document.getElementById("cartItems");
    if (!list) return;

    list.innerHTML = "";
    cart.forEach(item => {
        let li = document.createElement("li");
        li.innerText = `${item.name} - Rs. ${item.price}`;
        list.appendChild(li);
    });
}

// Load checkout summary
function loadCheckout() {
    let container = document.getElementById("cartItems");
    if (!container) return;

    let subtotal = 0;
    container.innerHTML = "";

    cart.forEach(item => {
        if (!item.name || typeof item.price !== "number") return;

        subtotal += item.price * item.qty;
        container.innerHTML += `
          <div class="cart-item">
            <span>${item.name}</span>
            <span>Rs. ${item.price}</span>
          </div>
        `;
    });

    document.getElementById("subtotal").innerText = "Rs. " + subtotal;
    document.getElementById("total").innerText = "Rs. " + (subtotal + shippingCost);
}

// Clear cart
function clearCart() {
    localStorage.removeItem("Checkout");
    location.reload();
}

// Place order
function placeOrder() {
    alert("Order placed successfully!");
    localStorage.removeItem("Checkout");
    window.location.href = "index.html";
}

// Try loading cart or checkout depending on page
loadCart();
loadCheckout();

/* =========================
   SLIDER
========================= */
let slides = document.querySelectorAll(".slide");
let currentSlide = 0;

function showSlide(index) {
    slides.forEach(slide => slide.classList.remove("active"));
    slides[index].classList.add("active");
}

setInterval(() => {
    currentSlide++;
    if (currentSlide >= slides.length) {
        currentSlide = 0;
    }
    showSlide(currentSlide);
}, 4000); // change every 4 seconds