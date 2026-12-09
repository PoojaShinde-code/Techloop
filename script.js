
// TECHLOOP WEBSITE JAVASCRIPT

// Mobile navigation
const menuButton = document.getElementById("menuButton");
const navLinks = document.getElementById("navLinks");

menuButton.addEventListener("click", () => {
    navLinks.classList.toggle("open");
    menuButton.textContent = navLinks.classList.contains("open") ? "✕" : "☰";
});

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuButton.textContent = "☰";
    });
});


// Dark and light theme
const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    const isDark = document.body.classList.contains("dark");
    themeToggle.textContent = isDark ? "☀" : "☾";

    localStorage.setItem("techloopTheme", isDark ? "dark" : "light");
});

// Restore saved theme
if (localStorage.getItem("techloopTheme") === "dark") {
    document.body.classList.add("dark");
    themeToggle.textContent = "☀";
}


// Product filtering
const filterButtons = document.querySelectorAll(".filter-btn");
const productCards = document.querySelectorAll(".product-card");

filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        filterButtons.forEach(btn => btn.classList.remove("active"));
        button.classList.add("active");

        const selectedCategory = button.dataset.filter;

        productCards.forEach(card => {
            const category = card.dataset.category;

            if (selectedCategory === "all" || category === selectedCategory) {
                card.style.display = "block";
            } else {
                card.style.display = "none";
            }
        });
    });
});


// Wishlist
const wishlistButtons = document.querySelectorAll(".wishlist");

wishlistButtons.forEach(button => {
    button.addEventListener("click", () => {
        button.classList.toggle("selected");

        button.textContent = button.classList.contains("selected") ? "♥" : "♡";
    });
});


// Shopping cart
let cart = [];

const cartButton = document.getElementById("cartButton");
const cartOverlay = document.getElementById("cartOverlay");
const closeCart = document.getElementById("closeCart");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");


// Add products to cart
document.querySelectorAll(".add-cart").forEach(button => {
    button.addEventListener("click", () => {
        const productName = button.dataset.name;
        const productPrice = Number(button.dataset.price);

        const existingProduct = cart.find(item => item.name === productName);

        if (existingProduct) {
            existingProduct.quantity++;
        } else {
            cart.push({
                name: productName,
                price: productPrice,
                quantity: 1
            });
        }

        updateCart();

        button.textContent = "Added ✓";

        setTimeout(() => {
            button.textContent = "+ Add";
        }, 1000);
    });
});


// Update cart display
function updateCart() {
    cartItems.innerHTML = "";

    let total = 0;
    let totalQuantity = 0;

    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart">Your cart is looking empty.</p>';
    }

    cart.forEach((item, index) => {
        total += item.price * item.quantity;
        totalQuantity += item.quantity;

        const itemElement = document.createElement("div");
        itemElement.className = "cart-item";

        const details = document.createElement("div");
        const name = document.createElement("strong");
        name.textContent = item.name;

        const price = document.createElement("p");
        price.textContent = `₹${item.price.toLocaleString("en-IN")} × ${item.quantity}`;

        details.append(name, price);

        const removeButton = document.createElement("button");
        removeButton.textContent = "Remove";
        removeButton.addEventListener("click", () => {
            cart.splice(index, 1);
            updateCart();
        });

        itemElement.append(details, removeButton);
        cartItems.appendChild(itemElement);
    });

    cartCount.textContent = totalQuantity;
    cartTotal.textContent = "₹" + total.toLocaleString("en-IN");
}


// Open and close cart
cartButton.addEventListener("click", () => {
    cartOverlay.classList.add("show");
});

closeCart.addEventListener("click", () => {
    cartOverlay.classList.remove("show");
});

cartOverlay.addEventListener("click", event => {
    if (event.target === cartOverlay) {
        cartOverlay.classList.remove("show");
    }
});


// Demo checkout
document.getElementById("checkoutButton").addEventListener("click", () => {
    if (cart.length === 0) {
        alert("Your cart is empty. Add a product first!");
    } else {
        alert("Thank you for exploring TechLoop! This is a student demo website. Real checkout is not available.");
    }
});


// Newsletter subscription demo
const newsletterForm = document.getElementById("newsletterForm");
const newsletterMessage = document.getElementById("newsletterMessage");

newsletterForm.addEventListener("submit", event => {
    event.preventDefault();

    const email = document.getElementById("emailInput").value;

    newsletterMessage.textContent = "Thanks for subscribing! Welcome to TechLoop 💚";
    newsletterForm.reset();

    console.log("Demo newsletter subscription:", email);
});


// Initial cart display
updateCart();
