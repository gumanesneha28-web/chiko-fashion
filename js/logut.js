/* =========================================================
   LUMIÉ / CHIKO FASHION
   LOGOUT JAVASCRIPT
========================================================= */

"use strict";


/* =========================================================
   LOGOUT USER
========================================================= */

function logoutUser() {

    localStorage.removeItem(
        "lumie-current-user"
    );


    showLogoutMessage(
        "You have been logged out successfully."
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
   LOGOUT WITHOUT REDIRECT
========================================================= */

function clearUserSession() {

    localStorage.removeItem(
        "lumie-current-user"
    );

}


/* =========================================================
   CHECK LOGIN STATUS
========================================================= */

function isUserLoggedIn() {

    return Boolean(
        localStorage.getItem(
            "lumie-current-user"
        )
    );

}


/* =========================================================
   GET CURRENT USER
========================================================= */

function getLoggedInUser() {

    try {

        return JSON.parse(
            localStorage.getItem(
                "lumie-current-user"
            )
        );

    } catch (error) {

        console.error(
            "Unable to load current user:",
            error
        );

        return null;

    }

}


/* =========================================================
   UPDATE LOGIN / LOGOUT BUTTON
========================================================= */

function updateAuthButton() {

    const button =
        document.getElementById(
            "authButton"
        );


    if (!button) {

        return;

    }


    if (isUserLoggedIn()) {

        button.textContent =
            "Logout";

        button.onclick =
            logoutUser;

    } else {

        button.textContent =
            "Login";

        button.onclick =
            () => {

                window.location.href =
                    "login.html";

            };

    }

}


/* =========================================================
   SHOW MESSAGE
========================================================= */

function showLogoutMessage(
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

        updateAuthButton();

    }
);