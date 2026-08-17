/* =========================================================
   LUMIÉ / CHIKO FASHION
   AUTHENTICATION JAVASCRIPT
========================================================= */

"use strict";


/* =========================================================
   SIGNUP
========================================================= */

function registerUser(event) {

    event.preventDefault();


    const name =
        document.getElementById("signupName")?.value.trim();

    const email =
        document.getElementById("signupEmail")?.value.trim().toLowerCase();

    const password =
        document.getElementById("signupPassword")?.value;

    const confirmPassword =
        document.getElementById("confirmPassword")?.value;


    if (!name || !email || !password || !confirmPassword) {

        showToast("Please fill all fields.");

        return;

    }


    if (password !== confirmPassword) {

        showToast("Passwords do not match.");

        return;

    }


    if (password.length < 6) {

        showToast(
            "Password must be at least 6 characters."
        );

        return;

    }


    const users =
        JSON.parse(
            localStorage.getItem("lumie-users")
        ) || [];


    const existingUser =
        users.find(
            user =>
                user.email === email
        );


    if (existingUser) {

        showToast(
            "An account with this email already exists."
        );

        return;

    }


    const user = {

        id:
            "user-" +
            Date.now(),

        name,

        email,

        password,

        createdAt:
            new Date().toISOString()

    };


    users.push(user);


    localStorage.setItem(
        "lumie-users",
        JSON.stringify(users)
    );


    localStorage.setItem(
        "lumie-user",
        JSON.stringify({
            id: user.id,
            name: user.name,
            email: user.email
        })
    );


    localStorage.setItem(
        "lumie-logged-in",
        "true"
    );


    showToast(
        "Account created successfully ✨"
    );


    setTimeout(
        () => {

            window.location.href =
                "index.html";

        },
        800
    );

}


/* =========================================================
   LOGIN
========================================================= */

function loginUser(event) {

    event.preventDefault();


    const email =
        document.getElementById("loginEmail")?.value.trim().toLowerCase();

    const password =
        document.getElementById("loginPassword")?.value;


    if (!email || !password) {

        showToast(
            "Please enter your email and password."
        );

        return;

    }


    const users =
        JSON.parse(
            localStorage.getItem("lumie-users")
        ) || [];


    const user =
        users.find(
            item =>
                item.email === email &&
                item.password === password
        );


    if (!user) {

        showToast(
            "Invalid email or password."
        );

        return;

    }


    localStorage.setItem(
        "lumie-user",
        JSON.stringify({

            id: user.id,

            name: user.name,

            email: user.email

        })
    );


    localStorage.setItem(
        "lumie-logged-in",
        "true"
    );


    showToast(
        "Welcome back ✨"
    );


    setTimeout(
        () => {

            window.location.href =
                "index.html";

        },
        800
    );

}


/* =========================================================
   LOGOUT
========================================================= */

function authLogout() {

    localStorage.removeItem(
        "lumie-user"
    );


    localStorage.removeItem(
        "lumie-logged-in"
    );


    showToast(
        "Logged out successfully."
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
   GET CURRENT USER
========================================================= */

function getCurrentUser() {

    try {

        return JSON.parse(
            localStorage.getItem(
                "lumie-user"
            )
        );

    } catch (error) {

        return null;

    }

}


/* =========================================================
   CHECK LOGIN
========================================================= */

function isLoggedIn() {

    return (
        localStorage.getItem(
            "lumie-logged-in"
        ) === "true"
    );

}


/* =========================================================
   PROTECT PAGE
========================================================= */

function requireLogin() {

    if (!isLoggedIn()) {

        window.location.href =
            "login.html";

    }

}


/* =========================================================
   DISPLAY USER NAME
========================================================= */

function displayUserName() {

    const user =
        getCurrentUser();


    if (!user) {

        return;

    }


    document
        .querySelectorAll(
            "[data-user-name]"
        )
        .forEach(
            element => {

                element.textContent =
                    user.name;

            }
        );


    document
        .querySelectorAll(
            "[data-user-email]"
        )
        .forEach(
            element => {

                element.textContent =
                    user.email;

            }
        );

}


/* =========================================================
   UPDATE AUTH UI
========================================================= */

function updateAuthUI() {

    const loggedIn =
        isLoggedIn();


    document
        .querySelectorAll(
            "[data-auth-only]"
        )
        .forEach(
            element => {

                element.classList.toggle(
                    "hidden",
                    !loggedIn
                );

            }
        );


    document
        .querySelectorAll(
            "[data-guest-only]"
        )
        .forEach(
            element => {

                element.classList.toggle(
                    "hidden",
                    loggedIn
                );

            }
        );


    displayUserName();

}


/* =========================================================
   INITIALIZE AUTH
========================================================= */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        updateAuthUI();

    }
);