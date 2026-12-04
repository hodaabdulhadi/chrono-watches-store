let allProducts = document.querySelector("#products_container");
let cartProductDiv = document.querySelector("#cart_items_preview");
let badge = document.querySelector("#cart_badge");
let cartTrigger = document.querySelector("#cart_trigger");
let cartDropdown = document.querySelector("#cart_dropdown");
let searchForm = document.querySelector("#search_form");
let searchInput = document.querySelector("#search_input");
let searchType = document.querySelector("#search_type");

let products = [
    {
        id: 1,
        title: "Omega Seamaster Diver",
        category: "Diver",
        price: 1250,
        imageUrl: "https://images.unsplash.com/photo-1587836374828-4dbafa94cf0e?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 2,
        title: "Rolex Submariner Steel",
        category: "Diver",
        price: 2400,
        imageUrl: "https://images.unsplash.com/photo-1539874754764-5a96559165b0?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 3,
        title: "TAG Heuer Carrera",
        category: "Chronograph",
        price: 1680,
        imageUrl: "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 4,
        title: "Tissot Heritage Classic",
        category: "Classic",
        price: 690,
        imageUrl: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 5,
        title: "Nordic Minimalist White",
        category: "Minimalist",
        price: 320,
        imageUrl: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 6,
        title: "Seiko Prospex Chrono",
        category: "Chronograph",
        price: 840,
        imageUrl: "https://images.unsplash.com/photo-1547996160-81dfa63595aa?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 7,
        title: "Obsidian Dress Watch",
        category: "Classic",
        price: 540,
        imageUrl: "https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 8,
        title: "Apex Matte Black",
        category: "Minimalist",
        price: 410,
        imageUrl: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 9,
        title: "Patek Grand Silver",
        category: "Classic",
        price: 2950,
        imageUrl: "https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?auto=format&fit=crop&w=600&q=80"
    }
];

let addedItems = JSON.parse(localStorage.getItem("watchesInCart")) || [];
let favItems = JSON.parse(localStorage.getItem("watchFavorites")) || [];

function drawItems(itemsList = products) {
    if (itemsList.length === 0) {
        allProducts.innerHTML = `<div class="empty-state">No watches matched your search.</div>`;
        return;
    }

    allProducts.innerHTML = itemsList
        .map((item) => {
            let inCart = addedItems.some((c) => c.id === item.id);
            let isFav = favItems.some((f) => f.id === item.id);
            return `
            <div class="product_item">
                <div class="product_img_wrap">
                    <img class="product_item_img" src="${item.imageUrl}" alt="${item.title}">
                </div>
                <div class="product_item_desc">
                    <h2>${item.title}</h2>
                    <p class="price-text">Price: $${item.price}</p>
                    <p class="cat-text">Category: ${item.category}</p>
                </div>
                <div class="product_item_action">
                    <i class="fa-solid fa-heart fav ${isFav ? "active" : ""}" onclick="toggleFav(${item.id})"></i>
                    <button class="add_to_cart ${inCart ? "in_cart" : ""}" onclick="toggleCart(${item.id})">
                        ${inCart ? "Remove from Cart" : "Add to Cart"}
                    </button>
                </div>
            </div>
            `;
        })
        .join("");
}

function renderCartDropdown() {
    if (!cartProductDiv || !badge) return;

    cartProductDiv.innerHTML = "";
    let totalCount = 0;

    if (addedItems.length === 0) {
        cartProductDiv.innerHTML = `<p style="text-align:center; color:#64748b; font-size:13px; padding:8px 0;">Cart is empty</p>`;
    } else {
        addedItems.forEach((item) => {
            totalCount += item.qty;
            cartProductDiv.innerHTML += `
                <div class="cart_preview_item">
                    <div class="cart_preview_top">
                        <span>${item.title}</span>
                        <span>$${item.price * item.qty}</span>
                    </div>
                    <div class="qty_controls">
                        <button type="button" onclick="changeQty(event, ${item.id}, -1)">-</button>
                        <span>${item.qty}</span>
                        <button type="button" onclick="changeQty(event, ${item.id}, 1)">+</button>
                    </div>
                </div>
            `;
        });
    }

    badge.textContent = totalCount;
}

function toggleCart(id) {
    if (!localStorage.getItem("loggedInUser")) {
        window.location = "login.html";
        return;
    }

    let exists = addedItems.some((item) => item.id === id);
    if (exists) {
        addedItems = addedItems.filter((item) => item.id !== id);
    } else {
        let chosenItem = products.find((item) => item.id === id);
        addedItems.push({ ...chosenItem, qty: 1 });
    }

    localStorage.setItem("watchesInCart", JSON.stringify(addedItems));
    renderCartDropdown();
    handleSearch();
}

function changeQty(event, id, delta) {
    if (event) event.stopPropagation();

    let item = addedItems.find((p) => p.id === id);
    if (!item) return;

    item.qty += delta;
    if (item.qty <= 0) {
        addedItems = addedItems.filter((p) => p.id !== id);
    }

    localStorage.setItem("watchesInCart", JSON.stringify(addedItems));
    renderCartDropdown();
    handleSearch();
}

function toggleFav(id) {
    if (!localStorage.getItem("loggedInUser")) {
        window.location = "login.html";
        return;
    }

    let exists = favItems.some((item) => item.id === id);
    if (exists) {
        favItems = favItems.filter((item) => item.id !== id);
    } else {
        let chosenItem = products.find((item) => item.id === id);
        favItems.push(chosenItem);
    }

    localStorage.setItem("watchFavorites", JSON.stringify(favItems));
    handleSearch();
}

function handleSearch() {
    let query = searchInput.value.toLowerCase().trim();
    let type = searchType.value;

    let filtered = products.filter((item) =>
        item[type].toLowerCase().includes(query)
    );
    drawItems(filtered);
}

if (cartTrigger) {
    cartTrigger.addEventListener("click", (e) => {
        e.stopPropagation();
        cartDropdown.style.display =
            cartDropdown.style.display === "block" ? "none" : "block";
    });
}

if (cartDropdown) {
    cartDropdown.addEventListener("click", (e) => {
        e.stopPropagation();
    });
}

document.addEventListener("click", (e) => {
    if (cartDropdown && !cartDropdown.contains(e.target) && !cartTrigger.contains(e.target)) {
        cartDropdown.style.display = "none";
    }
});

searchForm.addEventListener("submit", (e) => {
    e.preventDefault();
    handleSearch();
});
searchInput.addEventListener("input", handleSearch);
searchType.addEventListener("change", handleSearch);

drawItems();
renderCartDropdown();