// =====================================
// ELSA WOODS BOOK STORE
// cart.js
// =====================================

document.addEventListener("DOMContentLoaded", () => {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    const cartItems = document.getElementById("cartItems");

    const items = document.getElementById("items");
    const subtotal = document.getElementById("subtotal");
    const discount = document.getElementById("discount");
    const total = document.getElementById("total");

    displayCart();

    // ==========================
    // DISPLAY CART
    // ==========================

    function displayCart() {

        cart = cart.map(item => ({
            ...item,
            qty: item.qty || 1,
            price: Number(String(item.price).replace(/[₹$,]/g, ""))
        }));

        cartItems.innerHTML = "";

        let sub = 0;
        let totalQty = 0;

        if (cart.length === 0) {

            cartItems.innerHTML = `
                <div class="empty">
                    <h2>🛒 Your Cart is Empty</h2>
                    <p>Add your favourite books to continue shopping.</p>
                </div>
            `;

            updateSummary(0, 0);

            return;
        }

        cart.forEach((book, index) => {

            sub += book.price * book.qty;
            totalQty += book.qty;

            cartItems.innerHTML += `

            <div class="cart-card">

                <img src="${book.image}" alt="${book.name}">

                <div class="details">

                    <h3>${book.name}</h3>

                    <div class="rating">
                        ⭐⭐⭐⭐⭐ (4.8)
                    </div>

                    <div class="price">
                        ₹${book.price.toFixed(2)}
                    </div>

                    <div class="qty">

                        <button class="minus" data-index="${index}">−</button>

                        <span>${book.qty}</span>

                        <button class="plus" data-index="${index}">+</button>

                    </div>

                    <div class="actions">

                        <button class="save">
                            ❤️ Save
                        </button>

                        <button class="remove" data-index="${index}">
                            🗑 Remove
                        </button>

                        <button class="buy">
                            Buy Now
                        </button>

                    </div>

                </div>

            </div>

            `;
        });

        updateSummary(sub, totalQty);

        addEvents();

    }

    // ==========================
    // SUMMARY
    // ==========================

    function updateSummary(sub, qty) {

        const dis = sub * 0.10;

        const finalTotal = sub - dis;

        items.textContent = qty;

        subtotal.textContent = "₹" + sub.toFixed(2);

        discount.textContent = "-₹" + dis.toFixed(2);

        total.textContent = "₹" + finalTotal.toFixed(2);

    }

    // ==========================
    // EVENTS
    // ==========================

    function addEvents() {

        document.querySelectorAll(".plus").forEach(btn => {

            btn.addEventListener("click", () => {

                const i = btn.dataset.index;

                cart[i].qty++;

                saveCart();

            });

        });

        document.querySelectorAll(".minus").forEach(btn => {

            btn.addEventListener("click", () => {

                const i = btn.dataset.index;

                if (cart[i].qty > 1) {

                    cart[i].qty--;

                }

                saveCart();

            });

        });

        document.querySelectorAll(".remove").forEach(btn => {

            btn.addEventListener("click", () => {

                const i = btn.dataset.index;

                if (confirm("Remove this book from cart?")) {

                    cart.splice(i, 1);

                    saveCart();

                }

            });

        });

    }

    // ==========================
    // SAVE CART
    // ==========================

    function saveCart() {

        localStorage.setItem("cart", JSON.stringify(cart));

        displayCart();

    }

    // ==========================
    // CHECKOUT
    // ==========================

    const checkout = document.querySelector(".checkout");

    if (checkout) {

        checkout.addEventListener("click", () => {

            if (cart.length === 0) {

                alert("Your cart is empty!");

                return;

            }

            window.location.href = "confimation.html";

        });

    }

});