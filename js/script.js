/* =========================================================
   LUMIÉ / CHIKO FASHION
   GLOBAL JAVASCRIPT
========================================================= */

"use strict";


/* =========================================================
   LOCAL STORAGE KEYS
========================================================= */

const STORAGE = {

    cart: "lumie-cart",

    wishlist: "lumie-wishlist",

    orders: "lumie-orders",

    user: "lumie-user",

    loggedIn: "lumie-logged-in",

    theme: "lumie-theme"

};


/* =========================================================
   SAFE JSON PARSER
========================================================= */

function getStorage(key, fallback = []) {

    try {

        const value =
            localStorage.getItem(key);

        return value
            ? JSON.parse(value)
            : fallback;

    } catch (error) {

        console.error(
            "Storage error:",
            error
        );

        return fallback;

    }

}


/* =========================================================
   SAVE STORAGE
========================================================= */

function saveStorage(key, value) {

    try {

        localStorage.setItem(
            key,
            JSON.stringify(value)
        );

    } catch (error) {

        console.error(
            "Unable to save data:",
            error
        );

    }

}


/* =========================================================
   GET CART
========================================================= */

function getCart() {

    return getStorage(
        STORAGE.cart,
        []
    );

}


/* =========================================================
   SAVE CART
========================================================= */

function saveCart(cart) {

    saveStorage(
        STORAGE.cart,
        cart
    );

    updateCartCount();

}


/* =========================================================
   CART COUNT
========================================================= */

function updateCartCount() {

    const cart =
        getCart();


    const count =
        cart.reduce(
            (total, item) => {

                return total +
                    (Number(item.quantity) || 1);

            },
            0
        );


    document
        .querySelectorAll(
            "[data-cart-count]"
        )
        .forEach(element => {

            element.textContent =
                count;

            element.classList.toggle(
                "hidden",
                count === 0
            );

        });

}


/* =========================================================
   ADD TO CART
========================================================= */

function addToCart(product) {

    if (!product || !product.id) {

        console.warn(
            "Invalid product."
        );

        return;

    }


    const cart =
        getCart();


    const existing =
        cart.find(
            item =>
                String(item.id) ===
                String(product.id)
        );


    if (existing) {

        existing.quantity =
            (Number(existing.quantity) || 1) +
            (Number(product.quantity) || 1);

    } else {

        cart.push({

            ...product,

            quantity:
                Number(product.quantity) || 1

        });

    }


    saveCart(cart);


    showToast(
        "Added to your bag ✨"
    );

}


/* =========================================================
   REMOVE FROM CART
========================================================= */

function removeFromCart(productId) {

    const cart =
        getCart();


    const updatedCart =
        cart.filter(
            item =>
                String(item.id) !==
                String(productId)
        );


    saveCart(
        updatedCart
    );


    showToast(
        "Item removed from bag"
    );

}


/* =========================================================
   UPDATE CART QUANTITY
========================================================= */

function updateCartQuantity(
    productId,
    quantity
) {

    const cart =
        getCart();


    const item =
        cart.find(
            product =>
                String(product.id) ===
                String(productId)
        );


    if (!item) {

        return;

    }


    quantity =
        Math.max(
            1,
            Number(quantity) || 1
        );


    item.quantity =
        quantity;


    saveCart(cart);

}


/* =========================================================
   WISHLIST
========================================================= */

function getWishlist() {

    return getStorage(
        STORAGE.wishlist,
        []
    );

}


/* =========================================================
   SAVE WISHLIST
========================================================= */

function saveWishlist(items) {

    saveStorage(
        STORAGE.wishlist,
        items
    );

}


/* =========================================================
   TOGGLE WISHLIST
========================================================= */

function toggleWishlist(product) {

    if (!product || !product.id) {

        return;

    }


    const wishlist =
        getWishlist();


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

        showToast(
            "Removed from wishlist"
        );

    } else {

        wishlist.push(product);

        showToast(
            "Added to wishlist ♡"
        );

    }


    saveWishlist(
        wishlist
    );

}


/* =========================================================
   CHECK WISHLIST
========================================================= */

function isInWishlist(productId) {

    const wishlist =
        getWishlist();


    return wishlist.some(
        item =>
            String(item.id) ===
            String(productId)
    );

}


/* =========================================================
   MOBILE MENU
========================================================= */

function toggleMobileMenu(menuId = "mobileMenu") {

    const menu =
        document.getElementById(
            menuId
        );


    if (!menu) {

        return;

    }


    menu.classList.toggle(
        "hidden"
    );

}


/* =========================================================
   TOAST NOTIFICATION
========================================================= */

function showToast(message) {

    const oldToast =
        document.getElementById(
            "lumieToast"
        );


    if (oldToast) {

        oldToast.remove();

    }


    const toast =
        document.createElement(
            "div"
        );


    toast.id =
        "lumieToast";


    toast.textContent =
        message;


    toast.style.cssText = `

        position: fixed;

        left: 50%;

        bottom: 30px;

        transform:
            translateX(-50%);

        z-index: 99999;

        background: #191817;

        color: white;

        padding:
            13px 22px;

        border-radius:
            999px;

        font-family:
            "DM Sans",
            sans-serif;

        font-size:
            14px;

        box-shadow:
            0 15px 40px
            rgba(0,0,0,.2);

        animation:
            lumieToastIn
            .3s ease;

    `;


    document.body.appendChild(
        toast
    );


    setTimeout(
        () => {

            toast.style.opacity =
                "0";

            toast.style.transition =
                ".3s ease";

            setTimeout(
                () => toast.remove(),
                300
            );

        },
        2500
    );

}


/* =========================================================
   PRICE CONVERTER
========================================================= */

function getNumericPrice(price) {

    if (
        typeof price ===
        "number"
    ) {

        return price;

    }


    return Number(
        String(price)
            .replace(/[₹,\s]/g, "")
    ) || 0;

}


/* =========================================================
   FORMAT PRICE
========================================================= */

function formatPrice(price) {

    return (
        "₹" +
        getNumericPrice(price)
            .toLocaleString("en-IN")
    );

}


/* =========================================================
   USER LOGIN STATUS
========================================================= */

function isUserLoggedIn() {

    return (
        localStorage.getItem(
            STORAGE.loggedIn
        ) === "true"
    );

}


/* =========================================================
   LOGOUT
========================================================= */

function logoutUser() {

    localStorage.removeItem(
        STORAGE.loggedIn
    );


    localStorage.removeItem(
        STORAGE.user
    );


    showToast(
        "You have been logged out"
    );


    setTimeout(
        () => {

            window.location.href =
                "login.html";

        },
        700
    );

}


/* =========================================================
   GENERATE ORDER NUMBER
========================================================= */

function generateOrderNumber() {

    return (
        "LUMIE-" +
        Math.floor(
            100000 +
            Math.random() *
            900000
        )
    );

}


/* =========================================================
   GET ORDERS
========================================================= */

function getOrders() {

    return getStorage(
        STORAGE.orders,
        []
    );

}


/* =========================================================
   SAVE ORDER
========================================================= */

function saveOrder(order) {

    const orders =
        getOrders();


    orders.unshift(
        order
    );


    saveStorage(
        STORAGE.orders,
        orders
    );

}


/* =========================================================
   CLEAR CART
========================================================= */

function clearCart() {

    localStorage.removeItem(
        STORAGE.cart
    );


    updateCartCount();

}


/* =========================================================
   SEARCH PRODUCTS
========================================================= */

function searchProducts(
    products,
    query
) {

    if (
        !Array.isArray(products)
    ) {

        return [];

    }


    const search =
        String(query)
            .toLowerCase()
            .trim();


    if (!search) {

        return products;

    }


    return products.filter(
        product => {

            const name =
                String(
                    product.name || ""
                ).toLowerCase();


            const category =
                String(
                    product.category || ""
                ).toLowerCase();


            const description =
                String(
                    product.description || ""
                ).toLowerCase();


            return (
                name.includes(search) ||
                category.includes(search) ||
                description.includes(search)
            );

        }
    );

}


/* =========================================================
   SCROLL TO TOP
========================================================= */

function scrollToTop() {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

}


/* =========================================================
   CURRENT YEAR
========================================================= */

function updateCopyrightYear() {

    document
        .querySelectorAll(
            "[data-current-year]"
        )
        .forEach(element => {

            element.textContent =
                new Date()
                    .getFullYear();

        });

}


/* =========================================================
   INITIALIZE GLOBAL FUNCTIONS
========================================================= */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        updateCartCount();

        updateCopyrightYear();

    }
);


/* =========================================================
   TOAST ANIMATION
========================================================= */

const toastStyle =
    document.createElement(
        "style"
    );


toastStyle.textContent = `

    @keyframes lumieToastIn {

        from {

            opacity: 0;

            transform:
                translate(-50%, 20px);

        }

        to {

            opacity: 1;

            transform:
                translate(-50%, 0);

        }

    }

`;


document.head.appendChild(
    toastStyle
);