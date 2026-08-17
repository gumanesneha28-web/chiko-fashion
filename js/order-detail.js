/* =========================================================
   LUMIÉ / CHIKO FASHION
   ORDER DETAILS JAVASCRIPT
========================================================= */

"use strict";


/* =========================================================
   GET ORDERS
========================================================= */

function getOrderDetailsOrders() {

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
   GET ORDER ID FROM URL
========================================================= */

function getOrderIdFromURL() {

    const params =
        new URLSearchParams(
            window.location.search
        );


    return (
        params.get("id") ||
        params.get("order")
    );

}


/* =========================================================
   FIND ORDER
========================================================= */

function getOrderDetailsOrder() {

    const orderId =
        getOrderIdFromURL();


    if (!orderId) {

        return null;

    }


    const orders =
        getOrderDetailsOrders();


    return (
        orders.find(
            order =>
                String(order.id) ===
                String(orderId)
        ) || null
    );

}


/* =========================================================
   FORMAT PRICE
========================================================= */

function formatOrderDetailsPrice(
    price
) {

    return (
        "₹" +
        Number(price || 0)
            .toLocaleString("en-IN")
    );

}


/* =========================================================
   FORMAT DATE
========================================================= */

function formatOrderDetailsDate(
    date
) {

    const orderDate =
        new Date(date);


    if (
        Number.isNaN(
            orderDate.getTime()
        )
    ) {

        return "";

    }


    return orderDate.toLocaleDateString(
        "en-IN",
        {
            day: "2-digit",
            month: "long",
            year: "numeric"
        }
    );

}


/* =========================================================
   RENDER ORDER DETAILS
========================================================= */

function renderOrderDetails() {

    const order =
        getOrderDetailsOrder();


    if (!order) {

        showOrderNotFound();

        return;

    }


    /* Order ID */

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


    /* Order date */

    document
        .querySelectorAll(
            "[data-order-date]"
        )
        .forEach(
            element => {

                element.textContent =
                    formatOrderDetailsDate(
                        order.date
                    );

            }
        );


    /* Order status */

    document
        .querySelectorAll(
            "[data-order-status]"
        )
        .forEach(
            element => {

                element.textContent =
                    order.status ||
                    "Confirmed";

            }
        );


    /* Customer details */

    document
        .querySelectorAll(
            "[data-customer-name]"
        )
        .forEach(
            element => {

                element.textContent =
                    order.customer?.name ||
                    "";

            }
        );


    document
        .querySelectorAll(
            "[data-customer-phone]"
        )
        .forEach(
            element => {

                element.textContent =
                    order.customer?.phone ||
                    "";

            }
        );


    document
        .querySelectorAll(
            "[data-customer-email]"
        )
        .forEach(
            element => {

                element.textContent =
                    order.customer?.email ||
                    "";

            }
        );


    document
        .querySelectorAll(
            "[data-customer-address]"
        )
        .forEach(
            element => {

                element.textContent =
                    order.customer?.address ||
                    "";

            }
        );


    document
        .querySelectorAll(
            "[data-customer-city]"
        )
        .forEach(
            element => {

                element.textContent =
                    order.customer?.city ||
                    "";

            }
        );


    document
        .querySelectorAll(
            "[data-customer-pincode]"
        )
        .forEach(
            element => {

                element.textContent =
                    order.customer?.pincode ||
                    "";

            }
        );


    renderOrderDetailItems(
        order
    );


    renderOrderDetailTotals(
        order
    );


    updateOrderStatusTimeline(
        order.status
    );

}


/* =========================================================
   RENDER ITEMS
========================================================= */

function renderOrderDetailItems(
    order
) {

    const container =
        document.getElementById(
            "orderItems"
        );


    if (!container) {

        return;

    }


    const items =
        Array.isArray(order.items)
            ? order.items
            : [];


    container.innerHTML = "";


    if (items.length === 0) {

        container.innerHTML = `

            <p class="text-gray-500 py-6">
                No products found for this order.
            </p>

        `;


        return;

    }


    items.forEach(
        item => {

            const quantity =
                Number(item.quantity) || 1;


            const price =
                Number(item.price) || 0;


            const row =
                document.createElement(
                    "div"
                );


            row.className =
                "flex gap-4 py-5 border-b border-black/10";


            row.innerHTML = `

                <img
                    src="${item.image || ""}"
                    alt="${escapeOrderDetailsHTML(item.name || "Product")}"
                    class="w-20 h-24 rounded-2xl object-cover bg-gray-100 shrink-0"
                >


                <div class="flex-1">

                    <h3
                        class="font-semibold"
                    >
                        ${escapeOrderDetailsHTML(
                            item.name || "Product"
                        )}
                    </h3>


                    <p
                        class="text-sm text-gray-500 mt-1"
                    >
                        Quantity: ${quantity}
                    </p>


                    <p
                        class="text-sm text-gray-500 mt-1"
                    >
                        ${formatOrderDetailsPrice(price)}
                        each
                    </p>

                </div>


                <p
                    class="font-semibold"
                >
                    ${formatOrderDetailsPrice(
                        price * quantity
                    )}
                </p>

            `;


            container.appendChild(
                row
            );

        }
    );

}


/* =========================================================
   RENDER TOTALS
========================================================= */

function renderOrderDetailTotals(
    order
) {

    const subtotal =
        Number(order.subtotal) || 0;


    const delivery =
        Number(order.delivery) || 0;


    const discount =
        Number(order.discount) || 0;


    const total =
        Number(order.total) ||
        Math.max(
            0,
            subtotal +
            delivery -
            discount
        );


    setOrderDetailText(
        "orderSubtotal",
        formatOrderDetailsPrice(
            subtotal
        )
    );


    setOrderDetailText(
        "orderDelivery",
        delivery === 0
            ? "FREE"
            : formatOrderDetailsPrice(
                delivery
            )
    );


    setOrderDetailText(
        "orderDiscount",
        discount > 0
            ? "- " +
              formatOrderDetailsPrice(
                  discount
              )
            : formatOrderDetailsPrice(0)
    );


    setOrderDetailText(
        "orderTotal",
        formatOrderDetailsPrice(
            total
        )
    );

}


/* =========================================================
   ORDER STATUS TIMELINE
========================================================= */

function updateOrderStatusTimeline(
    status
) {

    const statuses = [
        "Confirmed",
        "Processing",
        "Shipped",
        "Delivered"
    ];


    const currentStatus =
        String(
            status || "Confirmed"
        );


    let currentIndex =
        statuses.indexOf(
            currentStatus
        );


    if (currentIndex < 0) {

        currentIndex = 0;

    }


    document
        .querySelectorAll(
            "[data-order-step]"
        )
        .forEach(
            element => {

                const step =
                    String(
                        element.dataset.orderStep
                    );


                const stepIndex =
                    statuses.indexOf(
                        step
                    );


                element.classList.toggle(
                    "opacity-50",
                    stepIndex > currentIndex
                );


                element.classList.toggle(
                    "font-semibold",
                    stepIndex <= currentIndex
                );

            }
        );

}


/* =========================================================
   CANCEL ORDER
========================================================= */

function cancelOrderDetails() {

    const order =
        getOrderDetailsOrder();


    if (!order) {

        return;

    }


    if (
        order.status ===
        "Delivered"
    ) {

        showOrderDetailsToast(
            "Delivered orders cannot be cancelled."
        );

        return;

    }


    if (
        order.status ===
        "Cancelled"
    ) {

        showOrderDetailsToast(
            "This order is already cancelled."
        );

        return;

    }


    const confirmed =
        window.confirm(
            "Are you sure you want to cancel this order?"
        );


    if (!confirmed) {

        return;

    }


    const orders =
        getOrderDetailsOrders();


    const index =
        orders.findIndex(
            item =>
                String(item.id) ===
                String(order.id)
        );


    if (index === -1) {

        return;

    }


    orders[index].status =
        "Cancelled";


    localStorage.setItem(
        "lumie-orders",
        JSON.stringify(
            orders
        )
    );


    renderOrderDetails();


    showOrderDetailsToast(
        "Order cancelled successfully."
    );

}


/* =========================================================
   SET TEXT
========================================================= */

function setOrderDetailText(
    id,
    value
) {

    const element =
        document.getElementById(
            id
        );


    if (element) {

        element.textContent =
            value;

    }

}


/* =========================================================
   ORDER NOT FOUND
========================================================= */

function showOrderNotFound() {

    const container =
        document.getElementById(
            "orderDetailsContainer"
        );


    if (container) {

        container.innerHTML = `

            <div
                class="text-center py-20"
            >

                <h2
                    class="text-2xl font-semibold"
                >
                    Order not found
                </h2>


                <p
                    class="text-gray-500 mt-2"
                >
                    We couldn't find the requested order.
                </p>


                <a
                    href="orders.html"
                    class="inline-block mt-6 bg-black text-white px-6 py-3 rounded-full"
                >
                    View Orders
                </a>

            </div>

        `;

    }

}


/* =========================================================
   ESCAPE HTML
========================================================= */

function escapeOrderDetailsHTML(
    value
) {

    const div =
        document.createElement(
            "div"
        );


    div.textContent =
        String(value || "");


    return div.innerHTML;

}


/* =========================================================
   TOAST
========================================================= */

function showOrderDetailsToast(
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

        renderOrderDetails();

    }
);