/* =========================================================
   LUMIÉ / CHIKO FASHION
   ORDERS JAVASCRIPT
========================================================= */

"use strict";


/* =========================================================
   GET ORDERS
========================================================= */

function getUserOrders() {

    try {

        return JSON.parse(
            localStorage.getItem("lumie-orders")
        ) || [];

    } catch (error) {

        console.error(
            "Unable to load orders:",
            error
        );

        return [];

    }

}


/* =========================================================
   FORMAT PRICE
========================================================= */

function formatOrderPrice(price) {

    return (
        "₹" +
        Number(price || 0)
            .toLocaleString("en-IN")
    );

}


/* =========================================================
   FORMAT DATE
========================================================= */

function formatOrderDate(date) {

    if (!date) {

        return "Date unavailable";

    }


    const orderDate =
        new Date(date);


    if (
        Number.isNaN(
            orderDate.getTime()
        )
    ) {

        return "Date unavailable";

    }


    return orderDate.toLocaleDateString(
        "en-IN",
        {
            day: "2-digit",
            month: "short",
            year: "numeric"
        }
    );

}


/* =========================================================
   RENDER ORDERS
========================================================= */

function renderOrders() {

    const container =
        document.getElementById(
            "ordersContainer"
        );


    if (!container) {

        return;

    }


    const orders =
        getUserOrders();


    const emptyState =
        document.getElementById(
            "emptyOrders"
        );


    if (orders.length === 0) {

        container.innerHTML = "";


        if (emptyState) {

            emptyState.classList.remove(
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


    container.innerHTML = "";


    orders.forEach(
        order => {

            const card =
                document.createElement(
                    "article"
                );


            card.className =
                "bg-white rounded-3xl border border-black/5 p-5 md:p-6";


            const items =
                Array.isArray(order.items)
                    ? order.items
                    : [];


            const itemCount =
                items.reduce(
                    (total, item) =>
                        total +
                        (
                            Number(
                                item.quantity
                            ) || 1
                        ),
                    0
                );


            card.innerHTML = `

                <div
                    class="flex flex-col md:flex-row md:items-center md:justify-between gap-4"
                >

                    <div>

                        <p
                            class="text-xs uppercase tracking-[2px] text-gray-400"
                        >
                            Order
                        </p>


                        <h3
                            class="font-semibold text-lg mt-1"
                        >
                            ${order.id || "LUMIE Order"}
                        </h3>


                        <p
                            class="text-sm text-gray-500 mt-1"
                        >
                            ${formatOrderDate(order.date)}
                        </p>

                    </div>


                    <span
                        class="inline-flex w-fit px-4 py-2 rounded-full bg-black text-white text-xs"
                    >
                        ${order.status || "Confirmed"}
                    </span>

                </div>


                <div
                    class="mt-5 space-y-3"
                >

                    ${
                        items.map(
                            item => `

                                <div
                                    class="flex items-center gap-4"
                                >

                                    <img
                                        src="${item.image || ""}"
                                        alt="${item.name || "Product"}"
                                        class="w-16 h-20 rounded-xl object-cover bg-gray-100"
                                    >


                                    <div class="flex-1">

                                        <h4
                                            class="font-medium"
                                        >
                                            ${item.name || "Product"}
                                        </h4>


                                        <p
                                            class="text-sm text-gray-500 mt-1"
                                        >
                                            Qty:
                                            ${Number(item.quantity) || 1}
                                        </p>

                                    </div>


                                    <span
                                        class="font-semibold text-sm"
                                    >
                                        ${formatOrderPrice(
                                            (
                                                Number(item.price) || 0
                                            ) *
                                            (
                                                Number(item.quantity) || 1
                                            )
                                        )}
                                    </span>

                                </div>

                            `
                        ).join("")
                    }

                </div>


                <div
                    class="mt-5 pt-5 border-t border-black/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
                >

                    <p
                        class="text-sm text-gray-500"
                    >
                        ${itemCount}
                        ${itemCount === 1 ? "item" : "items"}
                    </p>


                    <p
                        class="text-lg font-semibold"
                    >
                        Total:
                        ${formatOrderPrice(order.total)}
                    </p>

                </div>

            `;


            container.appendChild(
                card
            );

        }
    );

}


/* =========================================================
   GET LAST ORDER
========================================================= */

function renderLastOrder() {

    const order =
        getLastOrder();


    if (!order) {

        return;

    }


    document
        .querySelectorAll(
            "[data-order-id]"
        )
        .forEach(
            element => {

                element.textContent =
                    order.id || "";

            }
        );


    document
        .querySelectorAll(
            "[data-order-total]"
        )
        .forEach(
            element => {

                element.textContent =
                    formatOrderPrice(
                        order.total
                    );

            }
        );


    document
        .querySelectorAll(
            "[data-order-date]"
        )
        .forEach(
            element => {

                element.textContent =
                    formatOrderDate(
                        order.date
                    );

            }
        );

}


/* =========================================================
   CANCEL ORDER
========================================================= */

function cancelOrder(
    orderId
) {

    const orders =
        getUserOrders();


    const order =
        orders.find(
            item =>
                String(item.id) ===
                String(orderId)
        );


    if (!order) {

        return;

    }


    order.status =
        "Cancelled";


    localStorage.setItem(
        "lumie-orders",
        JSON.stringify(
            orders
        )
    );


    renderOrders();


    showOrderToast(
        "Order cancelled"
    );

}


/* =========================================================
   REORDER
========================================================= */

function reorderItems(
    orderId
) {

    const orders =
        getUserOrders();


    const order =
        orders.find(
            item =>
                String(item.id) ===
                String(orderId)
        );


    if (
        !order ||
        !Array.isArray(order.items)
    ) {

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


    order.items.forEach(
        product => {

            const existing =
                cart.find(
                    item =>
                        String(item.id) ===
                        String(product.id)
                );


            if (existing) {

                existing.quantity =
                    (
                        Number(
                            existing.quantity
                        ) || 1
                    ) +
                    (
                        Number(
                            product.quantity
                        ) || 1
                    );

            } else {

                cart.push({
                    ...product
                });

            }

        }
    );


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


    showOrderToast(
        "Items added to your bag ✨"
    );


    setTimeout(
        () => {

            window.location.href =
                "cart.html";

        },
        600
    );

}


/* =========================================================
   TOAST
========================================================= */

function showOrderToast(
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

        alert(message);

    }

}


/* =========================================================
   INITIALIZE
========================================================= */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        renderOrders();

        renderLastOrder();

    }
);