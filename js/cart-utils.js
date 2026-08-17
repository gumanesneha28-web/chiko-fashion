/* =========================================================
   LUMIÉ / CHIKO FASHION
   CART UTILITY JAVASCRIPT
========================================================= */

"use strict";


/* =========================================================
   GET CART
========================================================= */

function getCartItems() {

    try {

        return JSON.parse(
            localStorage.getItem(
                "lumie-cart"
            )
        ) || [];

    } catch (error) {

        console.error(
            "Unable to read cart:",
            error
        );

        return [];

    }

}


/* =========================================================
   SAVE CART
========================================================= */

function saveCartItems(
    cart
) {

    localStorage.setItem(
        "lumie-cart",
        JSON.stringify(
            Array.isArray(cart)
                ? cart
                : []
        )
    );

}


/* =========================================================
   GET CART ITEM COUNT
========================================================= */

function getCartItemCount() {

    const cart =
        getCartItems();


    return cart.reduce(
        (
            total,
            item
        ) => {

            return (
                total +
                (
                    Number(
                        item.quantity
                    ) || 1
                )
            );

        },
        0
    );

}


/* =========================================================
   GET CART SUBTOTAL
========================================================= */

function getCartSubtotal() {

    const cart =
        getCartItems();


    return cart.reduce(
        (
            total,
            item
        ) => {

            const price =
                Number(
                    item.price
                ) || 0;


            const quantity =
                Number(
                    item.quantity
                ) || 1;


            return (
                total +
                price * quantity
            );

        },
        0
    );

}


/* =========================================================
   FIND CART ITEM
========================================================= */

function findCartItem(
    productId
) {

    const cart =
        getCartItems();


    return cart.find(
        item =>
            String(item.id) ===
            String(productId)
    ) || null;

}


/* =========================================================
   ADD TO CART
========================================================= */

function addCartItem(
    product,
    quantity = 1
) {

    if (
        !product ||
        product.id === undefined
    ) {

        return false;

    }


    const cart =
        getCartItems();


    const existing =
        cart.find(
            item =>
                String(item.id) ===
                String(product.id)
        );


    const amount =
        Math.max(
            1,
            Number(quantity) || 1
        );


    if (existing) {

        existing.quantity =
            (
                Number(
                    existing.quantity
                ) || 0
            ) +
            amount;

    } else {

        cart.push({

            ...product,

            quantity:
                amount

        });

    }


    saveCartItems(
        cart
    );


    updateCartUtilityUI();


    return true;

}


/* =========================================================
   UPDATE CART ITEM
========================================================= */

function updateCartItemQuantity(
    productId,
    quantity
) {

    const cart =
        getCartItems();


    const item =
        cart.find(
            product =>
                String(product.id) ===
                String(productId)
        );


    if (!item) {

        return false;

    }


    const newQuantity =
        Number(quantity);


    if (
        !Number.isFinite(
            newQuantity
        ) ||
        newQuantity <= 0
    ) {

        removeCartItem(
            productId
        );

        return true;

    }


    item.quantity =
        Math.floor(
            newQuantity
        );


    saveCartItems(
        cart
    );


    updateCartUtilityUI();


    return true;

}


/* =========================================================
   INCREASE QUANTITY
========================================================= */

function increaseCartItem(
    productId
) {

    const item =
        findCartItem(
            productId
        );


    if (!item) {

        return;

    }


    updateCartItemQuantity(
        productId,
        (
            Number(
                item.quantity
            ) || 1
        ) + 1
    );

}


/* =========================================================
   DECREASE QUANTITY
========================================================= */

function decreaseCartItem(
    productId
) {

    const item =
        findCartItem(
            productId
        );


    if (!item) {

        return;

    }


    const quantity =
        (
            Number(
                item.quantity
            ) || 1
        ) - 1;


    if (quantity <= 0) {

        removeCartItem(
            productId
        );

        return;

    }


    updateCartItemQuantity(
        productId,
        quantity
    );

}


/* =========================================================
   REMOVE CART ITEM
========================================================= */

function removeCartItem(
    productId
) {

    const cart =
        getCartItems();


    const updatedCart =
        cart.filter(
            item =>
                String(item.id) !==
                String(productId)
        );


    saveCartItems(
        updatedCart
    );


    updateCartUtilityUI();


    return true;

}


/* =========================================================
   CLEAR CART
========================================================= */

function clearCartItems() {

    localStorage.removeItem(
        "lumie-cart"
    );


    updateCartUtilityUI();

}


/* =========================================================
   UPDATE CART COUNT UI
========================================================= */

function updateCartUtilityUI() {

    const count =
        getCartItemCount();


    document
        .querySelectorAll(
            "[data-cart-count]"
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
            "[data-cart-subtotal]"
        )
        .forEach(
            element => {

                element.textContent =
                    formatCartUtilityPrice(
                        getCartSubtotal()
                    );

            }
        );

}


/* =========================================================
   FORMAT PRICE
========================================================= */

function formatCartUtilityPrice(
    price
) {

    return (
        "₹" +
        Number(
            price || 0
        ).toLocaleString(
            "en-IN"
        )
    );

}


/* =========================================================
   CHECK IF CART IS EMPTY
========================================================= */

function isCartEmpty() {

    return (
        getCartItems().length === 0
    );

}


/* =========================================================
   INITIALIZE
========================================================= */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        updateCartUtilityUI();

    }
);