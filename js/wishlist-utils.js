
/* =========================================================
   LUMIÉ / CHIKO FASHION
   WISHLIST UTILITY JAVASCRIPT
========================================================= */

"use strict";


/* =========================================================
   GET WISHLIST
========================================================= */

function getWishlistItems() {

    try {

        return JSON.parse(
            localStorage.getItem(
                "lumie-wishlist"
            )
        ) || [];

    } catch (error) {

        console.error(
            "Unable to read wishlist:",
            error
        );

        return [];

    }

}


/* =========================================================
   SAVE WISHLIST
========================================================= */

function saveWishlistItems(
    wishlist
) {

    localStorage.setItem(
        "lumie-wishlist",
        JSON.stringify(
            Array.isArray(wishlist)
                ? wishlist
                : []
        )
    );

    updateWishlistUtilityUI();

}


/* =========================================================
   CHECK WISHLIST
========================================================= */

function isInWishlist(
    productId
) {

    const wishlist =
        getWishlistItems();

    return wishlist.some(
        item =>
            String(item.id) ===
            String(productId)
    );

}


/* =========================================================
   ADD TO WISHLIST
========================================================= */

function addWishlistItem(
    product
) {

    if (
        !product ||
        product.id === undefined
    ) {

        return false;

    }

    const wishlist =
        getWishlistItems();

    if (
        isInWishlist(
            product.id
        )
    ) {

        return false;

    }

    wishlist.push(
        product
    );

    saveWishlistItems(
        wishlist
    );

    return true;

}


/* =========================================================
   REMOVE FROM WISHLIST
========================================================= */

function removeWishlistItem(
    productId
) {

    const wishlist =
        getWishlistItems();

    const updatedWishlist =
        wishlist.filter(
            item =>
                String(item.id) !==
                String(productId)
        );

    saveWishlistItems(
        updatedWishlist
    );

    return true;

}


/* =========================================================
   TOGGLE WISHLIST
========================================================= */

function toggleWishlistItem(
    product
) {

    if (!product) {
        return false;
    }

    if (
        isInWishlist(
            product.id
        )
    ) {

        removeWishlistItem(
            product.id
        );

        return false;

    }

    addWishlistItem(
        product
    );

    return true;

}


/* =========================================================
   GET WISHLIST COUNT
========================================================= */

function getWishlistItemCount() {

    return getWishlistItems().length;

}


/* =========================================================
   CLEAR WISHLIST
========================================================= */

function clearWishlistItems() {

    localStorage.removeItem(
        "lumie-wishlist"
    );

    updateWishlistUtilityUI();

}


/* =========================================================
   UPDATE WISHLIST UI
========================================================= */

function updateWishlistUtilityUI() {

    const count =
        getWishlistItemCount();

    document
        .querySelectorAll(
            "[data-wishlist-count]"
        )
        .forEach(
            element => {

                element.textContent =
                    count;

                element.classList.toggle(
                    "hidden",
                    count === 0
                );

            }
        );


    document
        .querySelectorAll(
            "[data-wishlist-button]"
        )
        .forEach(
            button => {

                const productId =
                    button.dataset.productId;

                if (
                    !productId
                ) {

                    return;

                }

                const active =
                    isInWishlist(
                        productId
                    );

                button.classList.toggle(
                    "active",
                    active
                );

                button.setAttribute(
                    "aria-pressed",
                    String(active)
                );

            }
        );

}


/* =========================================================
   INITIALIZE
========================================================= */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        updateWishlistUtilityUI();

    }
);