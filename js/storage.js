/* =========================================================
   LUMIÉ / CHIKO FASHION
   STORAGE JAVASCRIPT
========================================================= */

"use strict";


/* =========================================================
   STORAGE KEYS
========================================================= */

const STORAGE_KEYS = {

    user:
        "lumie-current-user",

    users:
        "lumie-users",

    cart:
        "lumie-cart",

    wishlist:
        "lumie-wishlist",

    orders:
        "lumie-orders",

    addresses:
        "lumie-addresses",

    notifications:
        "lumie-notifications",

    settings:
        "lumie-settings",

    newsletter:
        "lumie-newsletter"

};


/* =========================================================
   READ STORAGE
========================================================= */

function storageGet(
    key,
    fallback = null
) {

    try {

        const value =
            localStorage.getItem(
                key
            );


        if (value === null) {

            return fallback;

        }


        return JSON.parse(
            value
        );

    } catch (error) {

        console.error(
            "Storage read error:",
            error
        );


        return fallback;

    }

}


/* =========================================================
   WRITE STORAGE
========================================================= */

function storageSet(
    key,
    value
) {

    try {

        localStorage.setItem(
            key,
            JSON.stringify(
                value
            )
        );


        return true;

    } catch (error) {

        console.error(
            "Storage write error:",
            error
        );


        return false;

    }

}


/* =========================================================
   REMOVE STORAGE
========================================================= */

function storageRemove(
    key
) {

    try {

        localStorage.removeItem(
            key
        );


        return true;

    } catch (error) {

        console.error(
            "Storage remove error:",
            error
        );


        return false;

    }

}


/* =========================================================
   CLEAR APP STORAGE
========================================================= */

function clearAppStorage() {

    Object.values(
        STORAGE_KEYS
    ).forEach(
        key => {

            storageRemove(
                key
            );

        }
    );

}


/* =========================================================
   GET CART
========================================================= */

function getStoredCart() {

    return storageGet(
        STORAGE_KEYS.cart,
        []
    );

}


/* =========================================================
   SAVE CART
========================================================= */

function saveStoredCart(
    cart
) {

    return storageSet(
        STORAGE_KEYS.cart,
        Array.isArray(cart)
            ? cart
            : []
    );

}


/* =========================================================
   GET WISHLIST
========================================================= */

function getStoredWishlist() {

    return storageGet(
        STORAGE_KEYS.wishlist,
        []
    );

}


/* =========================================================
   SAVE WISHLIST
========================================================= */

function saveStoredWishlist(
    wishlist
) {

    return storageSet(
        STORAGE_KEYS.wishlist,
        Array.isArray(wishlist)
            ? wishlist
            : []
    );

}


/* =========================================================
   GET CURRENT USER
========================================================= */

function getStoredUser() {

    return storageGet(
        STORAGE_KEYS.user,
        null
    );

}


/* =========================================================
   SAVE CURRENT USER
========================================================= */

function saveStoredUser(
    user
) {

    return storageSet(
        STORAGE_KEYS.user,
        user
    );

}


/* =========================================================
   REMOVE CURRENT USER
========================================================= */

function removeStoredUser() {

    return storageRemove(
        STORAGE_KEYS.user
    );

}


/* =========================================================
   GET ORDERS
========================================================= */

function getStoredOrders() {

    return storageGet(
        STORAGE_KEYS.orders,
        []
    );

}


/* =========================================================
   SAVE ORDERS
========================================================= */

function saveStoredOrders(
    orders
) {

    return storageSet(
        STORAGE_KEYS.orders,
        Array.isArray(orders)
            ? orders
            : []
    );

}


/* =========================================================
   GET ADDRESSES
========================================================= */

function getStoredAddresses() {

    return storageGet(
        STORAGE_KEYS.addresses,
        []
    );

}


/* =========================================================
   SAVE ADDRESSES
========================================================= */

function saveStoredAddresses(
    addresses
) {

    return storageSet(
        STORAGE_KEYS.addresses,
        Array.isArray(addresses)
            ? addresses
            : []
    );

}


/* =========================================================
   GET SETTINGS
========================================================= */

function getStoredSettings() {

    return storageGet(
        STORAGE_KEYS.settings,
        {}
    );

}


/* =========================================================
   SAVE SETTINGS
========================================================= */

function saveStoredSettings(
    settings
) {

    return storageSet(
        STORAGE_KEYS.settings,
        settings || {}
    );

}


/* =========================================================
   STORAGE AVAILABILITY
========================================================= */

function isStorageAvailable() {

    try {

        const testKey =
            "__lumie_storage_test__";


        localStorage.setItem(
            testKey,
            "1"
        );


        localStorage.removeItem(
            testKey
        );


        return true;

    } catch (error) {

        return false;

    }

}


/* =========================================================
   INITIALIZE
========================================================= */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        if (
            !isStorageAvailable()
        ) {

            console.warn(
                "Local storage is not available."
            );

        }

    }
);