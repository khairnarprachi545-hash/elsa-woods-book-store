// ===============================
// CART COUNT
// ===============================

function updateCartCount() {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    const cartCount = document.querySelector(".cart-count");

    if (cartCount) {
        cartCount.innerText = cart.length;
    }

}

updateCartCount();


// ===============================
// ADD TO CART
// ===============================

const addCartButtons = document.querySelectorAll(".add-cart");

addCartButtons.forEach(button => {

    button.addEventListener("click", function () {

        const card = this.closest(".card");

        const book = {

            name: card.querySelector("h3").innerText,
price: Number(
    card.querySelector(".price").innerText.replace(/[^\d.]/g, "")
),

            category: card.querySelector(".category-tag").innerText,

            image: card.querySelector("img").src

        };

        let cart = JSON.parse(localStorage.getItem("cart")) || [];

        cart.push(book);

        localStorage.setItem("cart", JSON.stringify(cart));

        this.innerHTML = "Added ✓";

        this.disabled = true;

        updateCartCount();

        setTimeout(() => {

           window.location.href = "cart.html";

        }, 1000);

    });

});

// ===============================
// SEARCH BOOKS
// ===============================

const searchBtn = document.getElementById("searchBtn");
const searchBox = document.getElementById("searchBox");
const searchInput = document.getElementById("searchInput");
const closeSearch = document.getElementById("closeSearch");


// OPEN SEARCH BOX
if (searchBtn && searchBox && searchInput) {

    searchBtn.addEventListener("click", function () {

        searchBox.classList.add("active");

        searchInput.focus();

    });

}


// CLOSE SEARCH BOX
if (closeSearch) {

    closeSearch.addEventListener("click", function () {

        searchBox.classList.remove("active");

        searchInput.value = "";

        document.querySelectorAll(".card").forEach(function(card) {

            card.style.display = "";

        });

        const notFound = document.getElementById("notFound");

        if (notFound) {

            notFound.remove();

        }

    });

}


// SEARCH BOOKS
if (searchInput) {

    searchInput.addEventListener("keyup", function () {

        let searchText = this.value.toLowerCase().trim();

        let books = document.querySelectorAll(".card");

        let found = false;


        books.forEach(function(card) {

            let title = card
                .querySelector("h3")
                .textContent
                .toLowerCase();

            let category = card
                .querySelector(".category-tag")
                .textContent
                .toLowerCase();


            if (

                searchText === "" ||

                title.includes(searchText) ||

                category.includes(searchText)

            ) {

                card.style.display = "";

                found = true;

            } else {

                card.style.display = "none";

            }

        });


        let notFound = document.getElementById("notFound");


        if (searchText !== "" && !found) {

            if (!notFound) {

                notFound = document.createElement("div");

                notFound.id = "notFound";

                notFound.innerHTML = `

                    <h2>📚 Book Not Found</h2>

                    <p>Try searching another book name.</p>

                `;

                document
                    .querySelector(".product-container")
                    .appendChild(notFound);

            }

            notFound.style.display = "block";

        }

        else {

            if (notFound) {

                notFound.style.display = "none";

            }

        }

    });

} 