/* =========================================================
   LUMIÉ / CHIKO FASHION
   CHECKOUT JAVASCRIPT
========================================================= */

"use strict";


/* =========================================================
   CHECKOUT STATE
========================================================= */

let checkoutCart = [];


/* =========================================================
   LOAD CHECKOUT CART
========================================================= */

function loadCheckoutCart() {

    try {

        checkoutCart =
            JSON.parse(
                localStorage.getItem(
                    "lumie-cart"
                )
            ) || [];

    } catch (error) {

        console.error(
            "Unable to load checkout cart:",
            error
        );

        checkoutCart = [];

    }


    renderCheckoutItems();

    calculateCheckoutTotal();

}


/* =========================================================
   FORMAT PRICE
========================================================= */

function checkoutPrice(price) {

    return (
        "₹" +
        Number(price || 0)
            .toLocaleString("en-IN")
    );

}


/* =========================================================
   RENDER CHECKOUT ITEMS
========================================================= */

function renderCheckoutItems() {

    const container =
        document.getElementById(
            "checkoutItems"
        );


    if (!container) {

        return;

    }


    container.innerHTML = "";


    if (checkoutCart.length === 0) {

        container.innerHTML = `

            <div class="text-center py-10">

                <p class="text-gray-500">
                    Your bag is empty.
                </p>


                <a
                    href="shop.html"
                    class="inline-block mt-5 bg-black text-white px-6 py-3 rounded-full"
                >
                    Continue Shopping
                </a>

            </div>

        `;


        return;

    }


    checkoutCart.forEach(
        item => {

            const quantity =
                Number(item.quantity) || 1;


            const price =
                Number(item.price) || 0;


            const itemTotal =
                price * quantity;


            const element =
                document.createElement(
                    "div"
                );


            element.className =
                "flex gap-4 py-4 border-b border-black/10";


            element.innerHTML = `

                <div
                    class="w-20 h-24 rounded-2xl overflow-hidden bg-gray-100 shrink-0"
                >

                    <img
                        src="${item.image || ""}"
                        alt="${item.name || "Product"}"
                        class="w-full h-full object-cover"
                    >

                </div>


                <div class="flex-1">

                    <h3
                        class="font-semibold"
                    >
                        ${item.name || "Product"}
                    </h3>


                    <p
                        class="text-sm text-gray-500 mt-1"
                    >
                        Qty: ${quantity}
                    </p>


                    <p
                        class="font-semibold mt-2"
                    >
                        ${checkoutPrice(itemTotal)}
                    </p>

                </div>

            `;


            container.appendChild(
                element
            );

        }
    );

}


/* =========================================================
   CALCULATE TOTAL
========================================================= */

function calculateCheckoutTotal() {

    const subtotal =
        checkoutCart.reduce(
            (total, item) => {

                return total +
                    (
                        Number(item.price) || 0
                    ) *
                    (
                        Number(item.quantity) || 1
                    );

            },
            0
        );


    const delivery =
        subtotal === 0
            ? 0
            : subtotal >= 999
                ? 0
                : 99;


    const discount =
        getCheckoutDiscount(
            subtotal
        );


    const total =
        Math.max(
            0,
            subtotal +
            delivery -
            discount
        );


    const subtotalElement =
        document.getElementById(
            "checkoutSubtotal"
        );


    const deliveryElement =
        document.getElementById(
            "checkoutDelivery"
        );


    const discountElement =
        document.getElementById(
            "checkoutDiscount"
        );


    const totalElement =
        document.getElementById(
            "checkoutTotal"
        );


    if (subtotalElement) {

        subtotalElement.textContent =
            checkoutPrice(
                subtotal
            );

    }


    if (deliveryElement) {

        deliveryElement.textContent =
            delivery === 0
                ? "FREE"
                : checkoutPrice(
                    delivery
                );

    }


    if (discountElement) {

        discountElement.textContent =
            discount > 0
                ? "- " +
                  checkoutPrice(discount)
                : checkoutPrice(0);

    }


    if (totalElement) {

        totalElement.textContent =
            checkoutPrice(
                total
            );

    }


    return {

        subtotal,

        delivery,

        discount,

        total

    };

}


/* =========================================================
   COUPON
========================================================= */

function getCheckoutDiscount(
    subtotal
) {

    const coupon =
        localStorage.getItem(
            "lumie-coupon"
        );


    if (
        !coupon ||
        subtotal <= 0
    ) {

        return 0;

    }


    if (
        coupon.toUpperCase() ===
        "LUMIE10"
    ) {

        return Math.round(
            subtotal * 0.10
        );

    }


    return 0;

}


/* =========================================================
   APPLY COUPON
========================================================= */

function applyCoupon() {

    const input =
        document.getElementById(
            "couponCode"
        );


    if (!input) {

        return;

    }


    const code =
        input.value
            .trim()
            .toUpperCase();


    if (!code) {

        showCheckoutToast(
            "Enter a coupon code."
        );

        return;

    }


    if (code === "LUMIE10") {

        localStorage.setItem(
            "lumie-coupon",
            code
        );


        calculateCheckoutTotal();


        showCheckoutToast(
            "10% discount applied ✨"
        );


    } else {

        localStorage.removeItem(
            "lumie-coupon"
        );


        calculateCheckoutTotal();


        showCheckoutToast(
            "Invalid coupon code."
        );

    }

}


/* =========================================================
   PLACE ORDER
========================================================= */

function placeOrder(event) {

    if (event) {

        event.preventDefault();

    }


    if (checkoutCart.length === 0) {

        showCheckoutToast(
            "Your bag is empty."
        );

        return;

    }


    const name =
        document.getElementById(
            "checkoutName"
        )?.value.trim();


    const email =
        document.getElementById(
            "checkoutEmail"
        )?.value.trim();


    const phone =
        document.getElementById(
            "checkoutPhone"
        )?.value.trim();


    const address =
        document.getElementById(
            "checkoutAddress"
        )?.value.trim();


    const city =
        document.getElementById(
            "checkoutCity"
        )?.value.trim();


    const pincode =
        document.getElementById(
            "checkoutPincode"
        )?.value.trim();


    if (
        !name ||
        !email ||
        !phone ||
        !address ||
        !city ||
        !pincode
    ) {

        showCheckoutToast(
            "Please complete your delivery details."
        );

        return;

    }


    const totals =
        calculateCheckoutTotal();


    const order = {

        id:
            typeof generateOrderNumber ===
            "function"
                ? generateOrderNumber()
                : "LUMIE-" +
                  Date.now(),

        date:
            new Date().toISOString(),

        status:
            "Confirmed",

        customer: {

            name,

            email,

            phone,

            address,

            city,

            pincode

        },

        items:
            checkoutCart,

        subtotal:
            totals.subtotal,

        delivery:
            totals.delivery,

        discount:
            totals.discount,

        total:
            totals.total

    };


    let orders = [];


    try {

        orders =
            JSON.parse(
                localStorage.getItem(
                    "lumie-orders"
                )
            ) || [];

    } catch (error) {

        orders = [];

    }


    orders.unshift(
        order
    );


    localStorage.setItem(
        "lumie-orders",
        JSON.stringify(
            orders
        )
    );


    localStorage.removeItem(
        "lumie-cart"
    );


    localStorage.removeItem(
        "lumie-coupon"
    );


    localStorage.setItem(
        "lumie-last-order",
        JSON.stringify(
            order
        )
    );


    window.location.href =
        "order-successful.html";

}


/* =========================================================
   SHOW ORDER TOTAL
========================================================= */

function getLastOrder() {

    try {

        return JSON.parse(
            localStorage.getItem(
                "lumie-last-order"
            )
        );

    } catch (error) {

        return null;

    }

}


/* =========================================================
   TOAST
========================================================= */

function showCheckoutToast(
    message
) {

    if (
        typeof showToast ===
        "function"
    ) {

        showToast(message);

    } else {

        alert(message);

    }

}


/* =========================================================
   INITIALIZE
========================================================= */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        loadCheckoutCart();

    }
);