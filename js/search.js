/* =========================================================
   LUMIÉ / CHIKO FASHION
   SEARCH JAVASCRIPT
========================================================= */

"use strict";


let searchResults = [];


/* =========================================================
   INITIALIZE SEARCH
========================================================= */

function initializeSearch() {

    if (typeof products === "undefined") {

        console.error(
            "products.js is not loaded."
        );

        return;

    }


    const params =
        new URLSearchParams(
            window.location.search
        );


    const query =
        params.get("q") ||
        params.get("search") ||
        "";


    const input =
        document.getElementById(
            "searchInput"
        );


    if (input) {

        input.value = query;

    }


    performSearch(query);

}


/* =========================================================
   PERFORM SEARCH
========================================================= */

function performSearch(query) {

    const search =
        String(query || "")
            .trim()
            .toLowerCase();


    if (!search) {

        searchResults = [
            ...products
        ];

    } else {

        searchResults =
            products.filter(
                product => {

                    const name =
                        String(
                            product.name || ""
                        ).toLowerCase();


                    const category =
                        String(
                            product.category || ""
                        ).toLowerCase();


                    const subcategory =
                        String(
                            product.subcategory || ""
                        ).toLowerCase();


                    const description =
                        String(
                            product.description || ""
                        ).toLowerCase();


                    return (
                        name.includes(search) ||
                        category.includes(search) ||
                        subcategory.includes(search) ||
                        description.includes(search)
                    );

                }
            );

    }


    renderSearchResults(
        search
    );

    updateSearchCount();

}


/* =========================================================
   SEARCH FORM
========================================================= */

function handleSearchSubmit(event) {

    if (event) {

        event.preventDefault();

    }


    const input =
        document.getElementById(
            "searchInput"
        );


    const query =
        input
            ? input.value.trim()
            : "";


    const url =
        "search.html?q=" +
        encodeURIComponent(
            query
        );


    window.history.pushState(
        {},
        "",
        url
    );


    performSearch(
        query
    );

}


/* =========================================================
   RENDER SEARCH RESULTS
========================================================= */

function renderSearchResults(
    query = ""
) {

    const container =
        document.getElementById(
            "searchResults"
        );


    if (!container) {

        return;

    }


    container.innerHTML = "";


    const title =
        document.getElementById(
            "searchTitle"
        );


    if (title) {

        title.textContent =
            query
                ? `Search results for "${query}"`
                : "All Products";

    }


    if (searchResults.length === 0) {

        container.innerHTML = `

            <div
                class="col-span-full text-center py-20"
            >

                <div class="text-5xl">
                    🔎
                </div>


                <h2
                    class="text-2xl font-semibold mt-5"
                >
                    No products found
                </h2>


                <p
                    class="text-gray-500 mt-2"
                >
                    Try searching for something else.
                </p>


                <a
                    href="shop.html"
                    class="inline-block mt-6 bg-black text-white px-7 py-3 rounded-full"
                >
                    Browse Shop
                </a>

            </div>

        `;


        return;

    }


    searchResults.forEach(
        product => {

            container.appendChild(
                createSearchProductCard(
                    product
                )
            );

        }
    );

}


/* =========================================================
   PRODUCT CARD
========================================================= */

function createSearchProductCard(
    product
) {

    const card =
        document.createElement(
            "article"
        );


    card.className =
        "group bg-white rounded-[28px] overflow-hidden border border-black/5";


    card.innerHTML = `

        <div
            class="relative aspect-[4/5] overflow-hidden bg-gray-100"
        >

            <img
                src="${product.image || ""}"
                alt="${product.name || "Product"}"
                loading="lazy"
                class="w-full h-full object-cover group-hover:scale-105 transition duration-500"
            >


            <button
                type="button"
                onclick='searchToggleWishlist(${JSON.stringify(product)})'
                class="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/90 flex items-center justify-center hover:bg-black hover:text-white transition"
                aria-label="Wishlist"
            >
                ♡
            </button>


            <button
                type="button"
                onclick='searchAddToCart(${JSON.stringify(product)})'
                class="absolute bottom-4 left-4 right-4 bg-black text-white py-3 rounded-full translate-y-16 group-hover:translate-y-0 transition duration-300"
            >
                Add to Bag
            </button>

        </div>


        <div class="p-5">

            <p
                class="text-xs uppercase tracking-[2px] text-gray-400"
            >
                ${product.category || ""}
            </p>


            <h3
                class="font-semibold mt-2"
            >
                ${product.name || "Product"}
            </h3>


            <div
                class="flex items-center gap-2 mt-2"
            >

                <span
                    class="font-semibold"
                >
                    ${formatSearchPrice(product.price)}
                </span>


                ${
                    product.oldPrice
                        ? `
                            <span
                                class="text-sm text-gray-400 line-through"
                            >
                                ${formatSearchPrice(product.oldPrice)}
                            </span>
                          `
                        : ""
                }

            </div>


            <button
                type="button"
                onclick="openSearchProduct('${product.id}')"
                class="mt-4 text-sm underline underline-offset-4"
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

function searchAddToCart(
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
        typeof updateCartCount ===
        "function"
    ) {

        updateCartCount();

    }


    showSearchToast(
        "Added to your bag ✨"
    );

}


/* =========================================================
   WISHLIST
========================================================= */

function searchToggleWishlist(
    product
) {

    if (
        typeof toggleWishlistItem ===
        "function"
    ) {

        toggleWishlistItem(
            product
        );

        return;

    }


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

        showSearchToast(
            "Removed from wishlist"
        );

    } else {

        wishlist.push(
            product
        );

        showSearchToast(
            "Added to wishlist ♡"
        );

    }


    localStorage.setItem(
        "lumie-wishlist",
        JSON.stringify(
            wishlist
        )
    );


    renderSearchResults(
        getSearchQuery()
    );

}


/* =========================================================
   OPEN PRODUCT
========================================================= */

function openSearchProduct(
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
   GET CURRENT QUERY
========================================================= */

function getSearchQuery() {

    const params =
        new URLSearchParams(
            window.location.search
        );


    return (
        params.get("q") ||
        params.get("search") ||
        ""
    );

}


/* =========================================================
   SEARCH COUNT
========================================================= */

function updateSearchCount() {

    const element =
        document.getElementById(
            "searchCount"
        );


    if (!element) {

        return;

    }


    element.textContent =
        `${searchResults.length} ${
            searchResults.length === 1
                ? "product"
                : "products"
        }`;

}


/* =========================================================
   FORMAT PRICE
========================================================= */

function formatSearchPrice(
    price
) {

    return (
        "₹" +
        Number(price || 0)
            .toLocaleString("en-IN")
    );

}


/* =========================================================
   TOAST
========================================================= */

function showSearchToast(
    message
) {

    if (
        typeof showToast ===
        "function"
    ) {

        showToast(
            message
        );

    } else {

        console.log(
            message
        );

    }

}


/* =========================================================
   LIVE SEARCH
========================================================= */

function liveSearch() {

    const input =
        document.getElementById(
            "searchInput"
        );


    if (!input) {

        return;

    }


    performSearch(
        input.value
    );

}


/* =========================================================
   INITIALIZE
========================================================= */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        initializeSearch();

    }
);