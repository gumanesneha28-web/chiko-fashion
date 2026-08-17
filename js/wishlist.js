/* =========================================================
   LUMIÉ / CHIKO FASHION
   WISHLIST JAVASCRIPT
========================================================= */

"use strict";


/* =========================================================
   GET WISHLIST
========================================================= */

function getWishlistItems() {

    try {

        return JSON.parse(
            localStorage.getItem("lumie-wishlist")
        ) || [];

    } catch (error) {

        console.error(
            "Unable to load wishlist:",
            error
        );

        return [];

    }

}


/* =========================================================
   SAVE WISHLIST
========================================================= */

function saveWishlistItems(items) {

    localStorage.setItem(
        "lumie-wishlist",
        JSON.stringify(items)
    );

}


/* =========================================================
   ADD / REMOVE WISHLIST
========================================================= */

function toggleWishlistItem(product) {

    if (!product || !product.id) {

        return;

    }


    const wishlist =
        getWishlistItems();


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

        showToastSafe(
            "Removed from wishlist"
        );

    } else {

        wishlist.push(product);

        showToastSafe(
            "Added to wishlist ♡"
        );

    }


    saveWishlistItems(
        wishlist
    );


    renderWishlist();

}


/* =========================================================
   REMOVE WISHLIST ITEM
========================================================= */

function removeWishlistItem(productId) {

    let wishlist =
        getWishlistItems();


    wishlist =
        wishlist.filter(
            item =>
                String(item.id) !==
                String(productId)
        );


    saveWishlistItems(
        wishlist
    );


    renderWishlist();


    showToastSafe(
        "Removed from wishlist"
    );

}


/* =========================================================
   CLEAR WISHLIST
========================================================= */

function clearWishlist() {

    localStorage.removeItem(
        "lumie-wishlist"
    );


    renderWishlist();


    showToastSafe(
        "Wishlist cleared"
    );

}


/* =========================================================
   MOVE TO CART
========================================================= */

function moveWishlistToCart(productId) {

    const wishlist =
        getWishlistItems();


    const product =
        wishlist.find(
            item =>
                String(item.id) ===
                String(productId)
        );


    if (!product) {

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


    showToastSafe(
        "Added to your bag ✨"
    );


    updateWishlistCount();


    if (
        typeof updateCartCount ===
        "function"
    ) {

        updateCartCount();

    }

}


/* =========================================================
   RENDER WISHLIST
========================================================= */

function renderWishlist() {

    const container =
        document.getElementById(
            "wishlistContainer"
        );


    if (!container) {

        return;

    }


    const wishlist =
        getWishlistItems();


    const emptyState =
        document.getElementById(
            "emptyWishlist"
        );


    const wishlistContent =
        document.getElementById(
            "wishlistContent"
        );


    const count =
        document.getElementById(
            "wishlistCount"
        );


    if (count) {

        count.textContent =
            wishlist.length;

    }


    updateWishlistCount();


    if (wishlist.length === 0) {

        container.innerHTML = "";


        if (emptyState) {

            emptyState.classList.remove(
                "hidden"
            );

        }


        if (wishlistContent) {

            wishlistContent.classList.add(
                "hidden"
            );

        }


        return;

    }


    if (emptyState) {

        emptyState.classList.add(
            "hidden"
        );

    }


    if (wishlistContent) {

        wishlistContent.classList.remove(
            "hidden"
        );

    }


    container.innerHTML = "";


    wishlist.forEach(
        product => {

            const card =
                document.createElement(
                    "article"
                );


            card.className =
                "bg-white rounded-[28px] overflow-hidden border border-black/5";


            card.innerHTML = `

                <div
                    class="relative aspect-[4/5] bg-gray-100 overflow-hidden"
                >

                    <img
                        src="${product.image || ""}"
                        alt="${product.name || "Product"}"
                        class="w-full h-full object-cover"
                    >


                    <button
                        type="button"
                        onclick="removeWishlistItem('${product.id}')"
                        class="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/90 backdrop-blur flex items-center justify-center hover:bg-black hover:text-white transition"
                        aria-label="Remove from wishlist"
                    >
                        ♥
                    </button>

                </div>


                <div class="p-5">

                    <p
                        class="text-xs uppercase tracking-[2px] text-gray-400"
                    >
                        ${product.category || "Fashion"}
                    </p>


                    <h3
                        class="font-semibold mt-2"
                    >
                        ${product.name || "Product"}
                    </h3>


                    <div
                        class="flex items-center justify-between mt-3"
                    >

                        <span
                            class="font-semibold"
                        >
                            ${formatWishlistPrice(product.price)}
                        </span>


                        ${
                            product.oldPrice
                                ? `
                                    <span
                                        class="text-xs text-gray-400 line-through"
                                    >
                                        ${formatWishlistPrice(product.oldPrice)}
                                    </span>
                                  `
                                : ""
                        }

                    </div>


                    <div
                        class="flex gap-2 mt-5"
                    >

                        <button
                            type="button"
                            onclick="moveWishlistToCart('${product.id}')"
                            class="flex-1 bg-black text-white py-3 rounded-full text-sm font-semibold hover:-translate-y-1 transition"
                        >
                            Add to Bag
                        </button>


                        <button
                            type="button"
                            onclick="openWishlistProduct('${product.id}')"
                            class="px-4 py-3 rounded-full border border-black/10 text-sm hover:bg-black hover:text-white transition"
                        >
                            View
                        </button>

                    </div>

                </div>

            `;


            container.appendChild(
                card
            );

        }
    );

}


/* =========================================================
   WISHLIST COUNT
========================================================= */

function updateWishlistCount() {

    const wishlist =
        getWishlistItems();


    document
        .querySelectorAll(
            "[data-wishlist-count]"
        )
        .forEach(
            element => {

                element.textContent =
                    wishlist.length;

                element.classList.toggle(
                    "hidden",
                    wishlist.length === 0
                );

            }
        );

}


/* =========================================================
   OPEN PRODUCT
========================================================= */

function openWishlistProduct(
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
   FORMAT PRICE
========================================================= */

function formatWishlistPrice(
    price
) {

    return (
        "₹" +
        Number(price || 0)
            .toLocaleString("en-IN")
    );

}


/* =========================================================
   SAFE TOAST
========================================================= */

function showToastSafe(message) {

    if (
        typeof showToast ===
        "function"
    ) {

        showToast(message);

        return;

    }


    console.log(message);

}


/* =========================================================
   INITIALIZE
========================================================= */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        renderWishlist();

        updateWishlistCount();

    }
);