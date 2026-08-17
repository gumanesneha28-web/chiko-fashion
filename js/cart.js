/* =========================================================
   LUMIÉ / CHIKO FASHION
   CART JAVASCRIPT
========================================================= */

"use strict";


/* =========================================================
   GET CART
========================================================= */

function getCartItems() {

    try {

        return JSON.parse(
            localStorage.getItem("lumie-cart")
        ) || [];

    } catch (error) {

        console.error(
            "Unable to load cart:",
            error
        );

        return [];

    }

}


/* =========================================================
   SAVE CART
========================================================= */

function saveCartItems(cart) {

    localStorage.setItem(
        "lumie-cart",
        JSON.stringify(cart)
    );

}


/* =========================================================
   CART TOTAL
========================================================= */

function calculateCartTotal(cart = getCartItems()) {

    return cart.reduce(
        (total, item) => {

            const price =
                Number(item.price) || 0;

            const quantity =
                Number(item.quantity) || 1;

            return total +
                price * quantity;

        },
        0
    );

}


/* =========================================================
   UPDATE QUANTITY
========================================================= */

function changeCartQuantity(
    productId,
    change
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

        return;

    }


    const currentQuantity =
        Number(item.quantity) || 1;


    item.quantity =
        Math.max(
            1,
            currentQuantity +
            Number(change)
        );


    saveCartItems(cart);


    renderCart();


    if (typeof updateCartCount === "function") {

        updateCartCount();

    }

}


/* =========================================================
   SET QUANTITY
========================================================= */

function setCartQuantity(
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

        return;

    }


    item.quantity =
        Math.max(
            1,
            Number(quantity) || 1
        );


    saveCartItems(cart);


    renderCart();

}


/* =========================================================
   REMOVE ITEM
========================================================= */

function removeCartItem(productId) {

    let cart =
        getCartItems();


    cart =
        cart.filter(
            item =>
                String(item.id) !==
                String(productId)
        );


    saveCartItems(cart);


    renderCart();


    if (typeof updateCartCount === "function") {

        updateCartCount();

    }


    if (typeof showToast === "function") {

        showToast(
            "Item removed from your bag"
        );

    }

}


/* =========================================================
   CLEAR CART
========================================================= */

function clearCartItems() {

    localStorage.removeItem(
        "lumie-cart"
    );


    renderCart();


    if (typeof updateCartCount === "function") {

        updateCartCount();

    }


    if (typeof showToast === "function") {

        showToast(
            "Your bag is empty"
        );

    }

}


/* =========================================================
   FORMAT PRICE
========================================================= */

function cartFormatPrice(price) {

    return (
        "₹" +
        Number(price || 0)
            .toLocaleString("en-IN")
    );

}


/* =========================================================
   RENDER CART
========================================================= */

function renderCart() {

    const container =
        document.getElementById(
            "cartContainer"
        );


    if (!container) {

        return;

    }


    const cart =
        getCartItems();


    const emptyState =
        document.getElementById(
            "emptyCart"
        );


    const cartSummary =
        document.getElementById(
            "cartSummary"
        );


    if (cart.length === 0) {

        container.innerHTML = "";


        if (emptyState) {

            emptyState.classList.remove(
                "hidden"
            );

        }


        if (cartSummary) {

            cartSummary.classList.add(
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


    if (cartSummary) {

        cartSummary.classList.remove(
            "hidden"
        );

    }


    container.innerHTML = "";


    cart.forEach(
        (item, index) => {

            const price =
                Number(item.price) || 0;


            const quantity =
                Number(item.quantity) || 1;


            const itemTotal =
                price * quantity;


            const card =
                document.createElement(
                    "div"
                );


            card.className =
                "flex flex-col sm:flex-row gap-5 p-5 bg-white rounded-3xl border border-black/5";


            card.innerHTML = `

                <div
                    class="w-full sm:w-28 h-32 rounded-2xl overflow-hidden bg-gray-100 shrink-0"
                >

                    <img
                        src="${item.image || ""}"
                        alt="${item.name || "Product"}"
                        class="w-full h-full object-cover"
                    >

                </div>


                <div
                    class="flex-1 flex flex-col justify-between gap-4"
                >

                    <div>

                        <p
                            class="text-xs uppercase tracking-[2px] text-gray-400"
                        >
                            ${item.category || "Fashion"}
                        </p>

                        <h3
                            class="font-semibold text-lg mt-1"
                        >
                            ${item.name || "Product"}
                        </h3>

                        <p
                            class="text-sm text-gray-500 mt-1"
                        >
                            ${cartFormatPrice(price)}
                        </p>

                    </div>


                    <div
                        class="flex items-center justify-between gap-4"
                    >

                        <div
                            class="flex items-center border border-black/10 rounded-full overflow-hidden"
                        >

                            <button
                                type="button"
                                onclick="changeCartQuantity('${item.id}', -1)"
                                class="w-10 h-10 hover:bg-black hover:text-white transition"
                            >
                                −
                            </button>


                            <span
                                class="w-10 text-center text-sm font-semibold"
                            >
                                ${quantity}
                            </span>


                            <button
                                type="button"
                                onclick="changeCartQuantity('${item.id}', 1)"
                                class="w-10 h-10 hover:bg-black hover:text-white transition"
                            >
                                +
                            </button>

                        </div>


                        <div
                            class="flex items-center gap-4"
                        >

                            <span
                                class="font-semibold"
                            >
                                ${cartFormatPrice(itemTotal)}
                            </span>


                            <button
                                type="button"
                                onclick="removeCartItem('${item.id}')"
                                class="text-sm text-red-500 hover:underline"
                            >
                                Remove
                            </button>

                        </div>

                    </div>

                </div>

            `;


            container.appendChild(
                card
            );

        }
    );


    updateCartSummary(
        cart
    );

}


/* =========================================================
   UPDATE SUMMARY
========================================================= */

function updateCartSummary(
    cart = getCartItems()
) {

    const subtotal =
        calculateCartTotal(cart);


    const delivery =
        subtotal === 0
            ? 0
            : subtotal >= 999
                ? 0
                : 99;


    const total =
        subtotal +
        delivery;


    const subtotalElement =
        document.getElementById(
            "cartSubtotal"
        );


    const deliveryElement =
        document.getElementById(
            "cartDelivery"
        );


    const totalElement =
        document.getElementById(
            "cartTotal"
        );


    if (subtotalElement) {

        subtotalElement.textContent =
            cartFormatPrice(
                subtotal
            );

    }


    if (deliveryElement) {

        deliveryElement.textContent =
            delivery === 0
                ? "FREE"
                : cartFormatPrice(
                    delivery
                );

    }


    if (totalElement) {

        totalElement.textContent =
            cartFormatPrice(
                total
            );

    }

}


/* =========================================================
   GO TO CHECKOUT
========================================================= */

function proceedToCheckout() {

    const cart =
        getCartItems();


    if (cart.length === 0) {

        if (typeof showToast === "function") {

            showToast(
                "Your bag is empty."
            );

        }

        return;

    }


    window.location.href =
        "checkout.html";

}


/* =========================================================
   INITIALIZE
========================================================= */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        renderCart();

    }
);