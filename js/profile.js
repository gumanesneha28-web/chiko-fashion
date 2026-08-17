/* =========================================================
   LUMIÉ / CHIKO FASHION
   PROFILE JAVASCRIPT
========================================================= */

"use strict";


/* =========================================================
   GET CURRENT USER
========================================================= */

function getCurrentUser() {

    try {

        return JSON.parse(
            localStorage.getItem("lumie-current-user")
        );

    } catch (error) {

        console.error(
            "Unable to load user:",
            error
        );

        return null;

    }

}


/* =========================================================
   SAVE CURRENT USER
========================================================= */

function saveCurrentUser(user) {

    localStorage.setItem(
        "lumie-current-user",
        JSON.stringify(user)
    );

}


/* =========================================================
   LOAD PROFILE
========================================================= */

function loadProfile() {

    const user =
        getCurrentUser();


    if (!user) {

        showProfileLoggedOut();

        return;

    }


    const name =
        document.getElementById(
            "profileName"
        );


    const email =
        document.getElementById(
            "profileEmail"
        );


    const nameInput =
        document.getElementById(
            "profileNameInput"
        );


    const emailInput =
        document.getElementById(
            "profileEmailInput"
        );


    if (name) {

        name.textContent =
            user.name || "User";

    }


    if (email) {

        email.textContent =
            user.email || "";

    }


    if (nameInput) {

        nameInput.value =
            user.name || "";

    }


    if (emailInput) {

        emailInput.value =
            user.email || "";

    }


    updateProfileInitial(
        user
    );

}


/* =========================================================
   PROFILE INITIAL
========================================================= */

function updateProfileInitial(
    user
) {

    const initial =
        document.getElementById(
            "profileInitial"
        );


    if (!initial) {

        return;

    }


    const name =
        user?.name || "U";


    initial.textContent =
        name
            .charAt(0)
            .toUpperCase();

}


/* =========================================================
   SAVE PROFILE
========================================================= */

function saveProfile(event) {

    if (event) {

        event.preventDefault();

    }


    const currentUser =
        getCurrentUser();


    if (!currentUser) {

        showProfileToast(
            "Please login first."
        );

        return;

    }


    const nameInput =
        document.getElementById(
            "profileNameInput"
        );


    const emailInput =
        document.getElementById(
            "profileEmailInput"
        );


    const name =
        nameInput
            ? nameInput.value.trim()
            : currentUser.name;


    const email =
        emailInput
            ? emailInput.value.trim()
            : currentUser.email;


    if (!name) {

        showProfileToast(
            "Please enter your name."
        );

        return;

    }


    const updatedUser = {

        ...currentUser,

        name,

        email

    };


    saveCurrentUser(
        updatedUser
    );


    loadProfile();


    showProfileToast(
        "Profile updated successfully ✨"
    );

}


/* =========================================================
   LOGOUT
========================================================= */

function logoutUser() {

    localStorage.removeItem(
        "lumie-current-user"
    );


    showProfileToast(
        "Logged out successfully."
    );


    setTimeout(
        () => {

            window.location.href =
                "login.html";

        },
        500
    );

}


/* =========================================================
   CHECK LOGIN
========================================================= */

function requireLogin() {

    const user =
        getCurrentUser();


    if (user) {

        return true;

    }


    window.location.href =
        "login.html";


    return false;

}


/* =========================================================
   LOGGED OUT STATE
========================================================= */

function showProfileLoggedOut() {

    const name =
        document.getElementById(
            "profileName"
        );


    const email =
        document.getElementById(
            "profileEmail"
        );


    if (name) {

        name.textContent =
            "Guest";

    }


    if (email) {

        email.textContent =
            "Please login to view your profile.";

    }


    updateProfileInitial({
        name: "Guest"
    });

}


/* =========================================================
   PROFILE ORDERS COUNT
========================================================= */

function updateProfileOrderCount() {

    const element =
        document.getElementById(
            "profileOrderCount"
        );


    if (!element) {

        return;

    }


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


    element.textContent =
        orders.length;

}


/* =========================================================
   PROFILE WISHLIST COUNT
========================================================= */

function updateProfileWishlistCount() {

    const element =
        document.getElementById(
            "profileWishlistCount"
        );


    if (!element) {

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


    element.textContent =
        wishlist.length;

}


/* =========================================================
   PROFILE CART COUNT
========================================================= */

function updateProfileCartCount() {

    const element =
        document.getElementById(
            "profileCartCount"
        );


    if (!element) {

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


    const count =
        cart.reduce(
            (total, item) =>
                total +
                (
                    Number(item.quantity) || 1
                ),
            0
        );


    element.textContent =
        count;

}


/* =========================================================
   TOAST
========================================================= */

function showProfileToast(
    message
) {

    if (
        typeof showToast ===
        "function"
    ) {

        showToast(
            message
        );

        return;

    }


    console.log(
        message
    );

}


/* =========================================================
   INITIALIZE
========================================================= */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        loadProfile();

        updateProfileOrderCount();

        updateProfileWishlistCount();

        updateProfileCartCount();

    }
);