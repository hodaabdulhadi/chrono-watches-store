let cartContainer = document.querySelector("#cart_page_products");
let favContainer = document.querySelector("#fav_page_products");
let totalPriceEl = document.querySelector("#total_price");

let productsInCart = JSON.parse(localStorage.getItem("watchesInCart")) || [];
let favorites = JSON.parse(localStorage.getItem("watchFavorites")) || [];

function drawCartProducts() {
    if (productsInCart.length === 0) {
        cartContainer.innerHTML = `<div class="empty-state">Your shopping cart is empty.</div>`;
        totalPriceEl.textContent = "$0";
        return;
    }

    let total = 0;
    cartContainer.innerHTML = productsInCart
        .map((item) => {
            total += item.price * item.qty;
            return `
            <div class="cart-card">
                <img src="${item.imageUrl}" alt="${item.title}">
                <div class="cart-card-body">
                    <h3>${item.title}</h3>
                    <p>Category: ${item.category}</p>
                    <p class="price-line">Price: $${item.price * item.qty}</p>
                    <div class="cart-card-actions">
                        <div class="qty_controls">
                            <button type="button" onclick="updateCartQty(${item.id}, -1)">-</button>
                            <span>${item.qty}</span>
                            <button type="button" onclick="updateCartQty(${item.id}, 1)">+</button>
                        </div>
                        <button class="add_to_cart in_cart" onclick="removeFromCart(${item.id})">Remove from Cart</button>
                    </div>
                </div>
            </div>
            `;
        })
        .join("");

    totalPriceEl.textContent = "$" + total;
}

function updateCartQty(id, delta) {
    let item = productsInCart.find((p) => p.id === id);
    if (!item) return;

    item.qty += delta;
    if (item.qty <= 0) {
        productsInCart = productsInCart.filter((p) => p.id !== id);
    }

    localStorage.setItem("watchesInCart", JSON.stringify(productsInCart));
    drawCartProducts();
}

function removeFromCart(id) {
    productsInCart = productsInCart.filter((p) => p.id !== id);
    localStorage.setItem("watchesInCart", JSON.stringify(productsInCart));
    drawCartProducts();
}

function drawFavorites() {
    if (favorites.length === 0) {
        favContainer.innerHTML = `<div class="empty-state">No favorite watches yet.</div>`;
        return;
    }

    favContainer.innerHTML = favorites
        .map((item) => {
            return `
            <div class="product_item">
                <div class="product_img_wrap">
                    <img class="product_item_img" src="${item.imageUrl}" alt="${item.title}">
                </div>
                <div class="product_item_desc">
                    <h2>${item.title}</h2>
                    <p class="cat-text">Category: ${item.category}</p>
                </div>
                <div class="product_item_action">
                    <i class="fa-solid fa-heart fav active" onclick="removeFav(${item.id})" title="Remove from Favorites"></i>
                </div>
            </div>
            `;
        })
        .join("");
}

function removeFav(id) {
    favorites = favorites.filter((p) => p.id !== id);
    localStorage.setItem("watchFavorites", JSON.stringify(favorites));
    drawFavorites();
}

drawCartProducts();
drawFavorites();