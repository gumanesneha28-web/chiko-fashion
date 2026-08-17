/* =========================================================
   LUMIÉ / CHIKO FASHION
   LOGIN JAVASCRIPT
========================================================= */

"use strict";


/* =========================================================
   LOGIN FORM
========================================================= */

function handleLogin(event) {

    if (event) {
        event.preventDefault();
    }


    const email =
        document.getElementById("loginEmail")
            ?.value.trim()
            .toLowerCase();


    const password =
        document.getElementById("loginPassword")
            ?.value;


    if (!email || !password) {

        showLoginMessage(
            "Please enter your email and password.",
            "error"
        );

        return;

    }


    if (!isValidLoginEmail(email)) {

        showLoginMessage(
            "Please enter a valid email address.",
            "error"
        );

        return;

    }


    const users =
        getRegisteredUsers();


    const user =
        users.find(
            item =>
                String(item.email).toLowerCase() ===
                email &&
                item.password ===
                password
        );


    if (!user) {

        showLoginMessage(
            "Incorrect email or password.",
            "error"
        );

        return;

    }


    const currentUser = {

        id:
            user.id,

        name:
            user.name,

        email:
            user.email

    };


    localStorage.setItem(
        "lumie-current-user",
        JSON.stringify(
            currentUser
        )
    );


    showLoginMessage(
        "Login successful! Welcome back ✨",
        "success"
    );


    const redirect =
        new URLSearchParams(
            window.location.search
        ).get("redirect");


    setTimeout(
        () => {

            window.location.href =
                redirect ||
                "profile.html";

        },
        600
    );

}


/* =========================================================
   GET REGISTERED USERS
========================================================= */

function getRegisteredUsers() {

    try {

        return JSON.parse(
            localStorage.getItem(
                "lumie-users"
            )
        ) || [];

    } catch (error) {

        console.error(
            "Unable to load users:",
            error
        );

        return [];

    }

}


/* =========================================================
   EMAIL VALIDATION
========================================================= */

function isValidLoginEmail(
    email
) {

    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        .test(email);

}


/* =========================================================
   SHOW LOGIN MESSAGE
========================================================= */

function showLoginMessage(
    message,
    type = "info"
) {

    const element =
        document.getElementById(
            "loginMessage"
        );


    if (!element) {

        console.log(message);

        return;

    }


    element.textContent =
        message;


    element.classList.remove(
        "hidden"
    );


    element.dataset.type =
        type;

}


/* =========================================================
   TOGGLE PASSWORD
========================================================= */

function toggleLoginPassword() {

    const password =
        document.getElementById(
            "loginPassword"
        );


    const button =
        document.getElementById(
            "toggleLoginPassword"
        );


    if (!password) {

        return;

    }


    const isPassword =
        password.type ===
        "password";


    password.type =
        isPassword
            ? "text"
            : "password";


    if (button) {

        button.textContent =
            isPassword
                ? "Hide"
                : "Show";

    }

}


/* =========================================================
   REMEMBER EMAIL
========================================================= */

function saveRememberedEmail(
    checkbox
) {

    const email =
        document.getElementById(
            "loginEmail"
        )?.value.trim();


    if (
        checkbox &&
        checkbox.checked &&
        email
    ) {

        localStorage.setItem(
            "lumie-remembered-email",
            email
        );

    } else {

        localStorage.removeItem(
            "lumie-remembered-email"
        );

    }

}


/* =========================================================
   LOAD REMEMBERED EMAIL
========================================================= */

function loadRememberedEmail() {

    const email =
        localStorage.getItem(
            "lumie-remembered-email"
        );


    const input =
        document.getElementById(
            "loginEmail"
        );


    if (
        input &&
        email
    ) {

        input.value =
            email;

    }

}


/* =========================================================
   FORGOT PASSWORD
========================================================= */

function forgotPassword() {

    const email =
        document.getElementById(
            "loginEmail"
        )?.value.trim();


    if (!email) {

        showLoginMessage(
            "Enter your email first.",
            "error"
        );

        return;

    }


    if (!isValidLoginEmail(email)) {

        showLoginMessage(
            "Please enter a valid email address.",
            "error"
        );

        return;

    }


    showLoginMessage(
        "Password reset instructions would be sent to your email.",
        "success"
    );

}


/* =========================================================
   INITIALIZE
========================================================= */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        loadRememberedEmail();

    }
);