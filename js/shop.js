/* =========================================================
   LUMIÉ / CHIKO FASHION
   SHOP JAVASCRIPT
========================================================= */

"use strict";


/* =========================================================
   SHOP STATE
========================================================= */

let shopProducts = [];

let currentCategory = "All";

let currentSort = "featured";


/* =========================================================
   INITIALIZE SHOP
========================================================= */

function initializeShop() {

    if (
        typeof products ===
        "undefined"
    ) {

        console.error(
            "products.js is not loaded."
        );

        return;

    }


    shopProducts = [
        ...products
    ];


    const params =
        new URLSearchParams(
            window.location.search
        );


    const category =
        params.get("category");


    if (category) {

        currentCategory =
            category;

    }


    renderShopProducts();

    updateShopCount();

}


/* =========================================================
   FILTER CATEGORY
========================================================= */

function filterShopCategory(
    category
) {

    currentCategory =
        category || "All";


    renderShopProducts();

    updateShopCount();

}


/* =========================================================
   GET FILTERED PRODUCTS
========================================================= */

function getFilteredShopProducts() {

    let filtered =
        [...shopProducts];


    /* CATEGORY */

    if (
        currentCategory !== "All"
    ) {

        filtered =
            filtered.filter(
                product =>
                    product.category
                        .toLowerCase() ===
                    currentCategory
                        .toLowerCase()
            );

    }


    /* SEARCH */

    const searchInput =
        document.getElementById(
            "shopSearch"
        );


    if (searchInput) {

        const query =
            searchInput.value
                .trim()
                .toLowerCase();


        if (query) {

            filtered =
                filtered.filter(
                    product => {

                        return (

                            product.name
                                .toLowerCase()
                                .includes(query)

                            ||

                            product.category
                                .toLowerCase()
                                .includes(query)

                            ||

                            product.subcategory
                                .toLowerCase()
                                .includes(query)

                        );

                    }
                );

        }

    }


    /* SORT */

    switch (currentSort) {

        case "price-low":

            filtered.sort(
                (a, b) =>
                    a.price - b.price
            );

            break;


        case "price-high":

            filtered.sort(
                (a, b) =>
                    b.price - a.price
            );

            break;


        case "rating":

            filtered.sort(
                (a, b) =>
                    b.rating - a.rating
            );

            break;


        case "newest":

            filtered.reverse();

            break;


        default:

            break;

    }


    return filtered;

}


/* =========================================================
   RENDER PRODUCTS
========================================================= */

function renderShopProducts() {

    const container =
        document.getElementById(
            "shopProducts"
        );


    if (!container) {

        return;

    }


    const filtered =
        getFilteredShopProducts();


    container.innerHTML = "";


    if (filtered.length === 0) {

        container.innerHTML = `

            <div
                class="col-span-full text-center py-20"
            >

                <div class="text-5xl">
                    ✦
                </div>


                <h3
                    class="text-2xl font-semibold mt-5"
                >
                    No products found
                </h3>


                <p
                    class="text-gray-500 mt-2"
                >
                    Try another search or category.
                </p>


                <button
                    type="button"
                    onclick="clearShopFilters()"
                    class="mt-6 bg-black text-white px-6 py-3 rounded-full"
                >
                    Clear Filters
                </button>

            </div>

        `;


        return;

    }


    filtered.forEach(
        product => {

            container.appendChild(
                createShopProductCard(
                    product
                )
            );

        }
    );

}


/* =========================================================
   PRODUCT CARD
========================================================= */

function createShopProductCard(
    product
) {

    const card =
        document.createElement(
            "article"
        );


    card.className =
        "group bg-white rounded-[28px] overflow-hidden border border-black/5";


    const discount =
        product.oldPrice
            ? Math.round(
                (
                    (
                        product.oldPrice -
                        product.price
                    ) /
                    product.oldPrice
                ) * 100
            )
            : 0;


    card.innerHTML = `

        <div
            class="relative aspect-[4/5] bg-gray-100 overflow-hidden"
        >

            <img
                src="${product.image}"
                alt="${product.name}"
                loading="lazy"
                class="w-full h-full object-cover group-hover:scale-105 transition duration-500"
            >


            ${
                discount > 0
                    ? `
                        <span
                            class="absolute top-4 left-4 bg-black text-white px-3 py-1.5 rounded-full text-xs"
                        >
                            -${discount}%
                        </span>
                      `
                    : ""
            }


            <button
                type="button"
                onclick='shopToggleWishlist(${JSON.stringify(product)})'
                class="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/90 backdrop-blur flex items-center justify-center hover:bg-black hover:text-white transition"
                aria-label="Add to wishlist"
            >
                ${
                    typeof isInWishlist === "function" &&
                    isInWishlist(product.id)
                        ? "♥"
                        : "♡"
                }
            </button>


            <button
                type="button"
                onclick='shopAddToCart(${JSON.stringify(product)})'
                class="absolute left-4 right-4 bottom-4 bg-black text-white py-3 rounded-full translate-y-16 group-hover:translate-y-0 transition duration-300"
            >
                Add to Bag
            </button>

        </div>


        <div class="p-5">

            <p
                class="text-xs uppercase tracking-[2px] text-gray-400"
            >
                ${product.category}
            </p>


            <h3
                class="font-semibold mt-2"
            >
                ${product.name}
            </h3>


            <div
                class="flex items-center gap-2 mt-2"
            >

                <span
                    class="font-semibold"
                >
                    ₹${Number(product.price).toLocaleString("en-IN")}
                </span>


                ${
                    product.oldPrice
                        ? `
                            <span
                                class="text-sm text-gray-400 line-through"
                            >
                                ₹${Number(product.oldPrice).toLocaleString("en-IN")}
                            </span>
                          `
                        : ""
                }

            </div>


            <div
                class="flex items-center gap-2 mt-2 text-sm"
            >

                <span>
                    ★ ${product.rating}
                </span>

                <span
                    class="text-gray-400"
                >
                    (${product.reviews})
                </span>

            </div>


            <button
                type="button"
                onclick="openShopProduct('${product.id}')"
                class="mt-4 text-sm font-semibold underline underline-offset-4"
            >
                View details
            </button>

        </div>

    `;


    return card;

}


/* =========================================================
   ADD TO CART
========================================================= */

function shopAddToCart(
    product
) {

    if (
        typeof addToCart ===
        "function"
    ) {

        addToCart({

            ...product,

            quantity: 1

        });

        return;

    }


    let cart = [];


    try {

        cart =
            JSON.parse(
                localStorage.getItem(
                    "lumie-cart"
                )
            ) || [];

    } catch (error) {

        cart = [];

    }


    const existing =
        cart.find(
            item =>
                String(item.id) ===
                String(product.id)
        );


    if (existing) {

        existing.quantity =
            (Number(existing.quantity) || 1) +
            1;

    } else {

        cart.push({

            ...product,

            quantity: 1

        });

    }


    localStorage.setItem(
        "lumie-cart",
        JSON.stringify(cart)
    );


    if (
        typeof showToast ===
        "function"
    ) {

        showToast(
            "Added to your bag ✨"
        );

    }

}


/* =========================================================
   WISHLIST
========================================================= */

function shopToggleWishlist(
    product
) {

    if (
        typeof toggleWishlistItem ===
        "function"
    ) {

        toggleWishlistItem(
            product
        );

    } else {

        let wishlist = [];


        try {

            wishlist =
                JSON.parse(
                    localStorage.getItem(
                        "lumie-wishlist"
                    )
                ) || [];

        } catch (error) {

            wishlist = [];

        }


        const index =
            wishlist.findIndex(
                item =>
                    String(item.id) ===
                    String(product.id)
            );


        if (index !== -1) {

            wishlist.splice(
                index,
                1
            );

        } else {

            wishlist.push(
                product
            );

        }


        localStorage.setItem(
            "lumie-wishlist",
            JSON.stringify(
                wishlist
            )
        );

    }


    renderShopProducts();

}


/* =========================================================
   OPEN PRODUCT DETAILS
========================================================= */

function openShopProduct(
    productId
) {

    localStorage.setItem(
        "lumie-selected-product",
        String(productId)
    );


    window.location.href =
        "product-details.html?id=" +
        encodeURIComponent(
            productId
        );

}


/* =========================================================
   SORT PRODUCTS
========================================================= */

function sortShopProducts(
    sort
) {

    currentSort =
        sort || "featured";


    renderShopProducts();

}


/* =========================================================
   SEARCH PRODUCTS
========================================================= */

function searchShopProducts() {

    renderShopProducts();

    updateShopCount();

}


/* =========================================================
   CLEAR FILTERS
========================================================= */

function clearShopFilters() {

    currentCategory =
        "All";


    currentSort =
        "featured";


    const searchInput =
        document.getElementById(
            "shopSearch"
        );


    if (searchInput) {

        searchInput.value = "";

    }


    const sortSelect =
        document.getElementById(
            "shopSort"
        );


    if (sortSelect) {

        sortSelect.value =
            "featured";

    }


    renderShopProducts();

    updateShopCount();

}


/* =========================================================
   UPDATE PRODUCT COUNT
========================================================= */

function updateShopCount() {

    const countElement =
        document.getElementById(
            "shopProductCount"
        );


    if (!countElement) {

        return;

    }


    const filtered =
        getFilteredShopProducts();


    countElement.textContent =
        `${filtered.length} products`;

}


/* =========================================================
   INITIALIZE
========================================================= */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        initializeShop();

    }
);