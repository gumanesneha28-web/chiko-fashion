/* =========================================================
   LUMIÉ / CHIKO FASHION
   REGISTER JAVASCRIPT
========================================================= */

"use strict";


/* =========================================================
   REGISTER FORM
========================================================= */

function handleRegister(event) {

    if (event) {
        event.preventDefault();
    }


    const name =
        document.getElementById("registerName")
            ?.value.trim();


    const email =
        document.getElementById("registerEmail")
            ?.value.trim()
            .toLowerCase();


    const password =
        document.getElementById("registerPassword")
            ?.value;


    const confirmPassword =
        document.getElementById("registerConfirmPassword")
            ?.value;


    if (
        !name ||
        !email ||
        !password ||
        !confirmPassword
    ) {

        showRegisterMessage(
            "Please fill in all fields.",
            "error"
        );

        return;

    }


    if (!isValidRegisterEmail(email)) {

        showRegisterMessage(
            "Please enter a valid email address.",
            "error"
        );

        return;

    }


    if (password.length < 6) {

        showRegisterMessage(
            "Password must contain at least 6 characters.",
            "error"
        );

        return;

    }


    if (password !== confirmPassword) {

        showRegisterMessage(
            "Passwords do not match.",
            "error"
        );

        return;

    }


    const users =
        getRegisteredUsers();


    const existingUser =
        users.find(
            user =>
                String(user.email).toLowerCase() ===
                email
        );


    if (existingUser) {

        showRegisterMessage(
            "An account with this email already exists.",
            "error"
        );

        return;

    }


    const newUser = {

        id:
            "USER-" +
            Date.now(),

        name,

        email,

        password,

        createdAt:
            new Date().toISOString()

    };


    users.push(
        newUser
    );


    localStorage.setItem(
        "lumie-users",
        JSON.stringify(users)
    );


    /* Automatically log the user in */

    const currentUser = {

        id:
            newUser.id,

        name:
            newUser.name,

        email:
            newUser.email

    };


    localStorage.setItem(
        "lumie-current-user",
        JSON.stringify(
            currentUser
        )
    );


    showRegisterMessage(
        "Account created successfully! Welcome to Lumié ✨",
        "success"
    );


    const form =
        document.getElementById(
            "registerForm"
        );


    if (form) {

        form.reset();

    }


    setTimeout(
        () => {

            window.location.href =
                "profile.html";

        },
        700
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

function isValidRegisterEmail(
    email
) {

    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        .test(email);

}


/* =========================================================
   PASSWORD STRENGTH
========================================================= */

function checkPasswordStrength(
    password
) {

    const value =
        String(password || "");


    let score = 0;


    if (value.length >= 6) {

        score++;

    }


    if (value.length >= 10) {

        score++;

    }


    if (/[A-Z]/.test(value)) {

        score++;

    }


    if (/[0-9]/.test(value)) {

        score++;

    }


    if (/[^A-Za-z0-9]/.test(value)) {

        score++;

    }


    return score;

}


/* =========================================================
   UPDATE PASSWORD STRENGTH UI
========================================================= */

function updatePasswordStrength() {

    const input =
        document.getElementById(
            "registerPassword"
        );


    const strength =
        document.getElementById(
            "passwordStrength"
        );


    if (
        !input ||
        !strength
    ) {

        return;

    }


    const score =
        checkPasswordStrength(
            input.value
        );


    const labels = [
        "",
        "Very weak",
        "Weak",
        "Medium",
        "Strong",
        "Very strong"
    ];


    strength.textContent =
        labels[score] ||
        "";

}


/* =========================================================
   TOGGLE PASSWORD
========================================================= */

function toggleRegisterPassword(
    inputId,
    buttonId
) {

    const input =
        document.getElementById(
            inputId
        );


    const button =
        document.getElementById(
            buttonId
        );


    if (!input) {

        return;

    }


    const isPassword =
        input.type === "password";


    input.type =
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
   SHOW REGISTER MESSAGE
========================================================= */

function showRegisterMessage(
    message,
    type = "info"
) {

    const element =
        document.getElementById(
            "registerMessage"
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
   INITIALIZE
========================================================= */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        const password =
            document.getElementById(
                "registerPassword"
            );


        if (password) {

            password.addEventListener(
                "input",
                updatePasswordStrength
            );

        }

    }
);