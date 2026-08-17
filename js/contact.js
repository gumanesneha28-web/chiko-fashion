/* =========================================================
   LUMIÉ / CHIKO FASHION
   CONTACT JAVASCRIPT
========================================================= */

"use strict";


/* =========================================================
   CONTACT FORM SUBMIT
========================================================= */

function submitContactForm(event) {

    if (event) {
        event.preventDefault();
    }


    const name =
        document.getElementById("contactName")?.value.trim();

    const email =
        document.getElementById("contactEmail")?.value.trim();

    const subject =
        document.getElementById("contactSubject")?.value.trim();

    const message =
        document.getElementById("contactMessage")?.value.trim();


    if (!name || !email || !message) {

        showContactToast(
            "Please fill in all required fields."
        );

        return;

    }


    if (!isValidContactEmail(email)) {

        showContactToast(
            "Please enter a valid email address."
        );

        return;

    }


    const contactMessage = {

        id:
            "MSG-" +
            Date.now(),

        name,

        email,

        subject:
            subject || "General Enquiry",

        message,

        date:
            new Date().toISOString(),

        status:
            "Submitted"

    };


    let messages = [];


    try {

        messages =
            JSON.parse(
                localStorage.getItem(
                    "lumie-contact-messages"
                )
            ) || [];

    } catch (error) {

        messages = [];

    }


    messages.unshift(
        contactMessage
    );


    localStorage.setItem(
        "lumie-contact-messages",
        JSON.stringify(messages)
    );


    showContactToast(
        "Thank you! Your message has been sent ✨"
    );


    resetContactForm();

}


/* =========================================================
   EMAIL VALIDATION
========================================================= */

function isValidContactEmail(email) {

    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        .test(email);

}


/* =========================================================
   RESET CONTACT FORM
========================================================= */

function resetContactForm() {

    const form =
        document.getElementById(
            "contactForm"
        );


    if (form) {

        form.reset();

    }

}


/* =========================================================
   CHARACTER COUNTER
========================================================= */

function updateMessageCharacterCount() {

    const message =
        document.getElementById(
            "contactMessage"
        );


    const counter =
        document.getElementById(
            "messageCharacterCount"
        );


    if (!message || !counter) {

        return;

    }


    counter.textContent =
        message.value.length;

}


/* =========================================================
   CONTACT FAQ
========================================================= */

function toggleContactFAQ(button) {

    if (!button) {

        return;

    }


    const answer =
        button.nextElementSibling;


    if (!answer) {

        return;

    }


    const isOpen =
        !answer.classList.contains(
            "hidden"
        );


    document
        .querySelectorAll(
            ".contact-faq-answer"
        )
        .forEach(
            item => {

                item.classList.add(
                    "hidden"
                );

            }
        );


    document
        .querySelectorAll(
            ".contact-faq-button"
        )
        .forEach(
            item => {

                item.setAttribute(
                    "aria-expanded",
                    "false"
                );

            }
        );


    if (!isOpen) {

        answer.classList.remove(
            "hidden"
        );


        button.setAttribute(
            "aria-expanded",
            "true"
        );

    }

}


/* =========================================================
   TOAST
========================================================= */

function showContactToast(message) {

    if (
        typeof showToast ===
        "function"
    ) {

        showToast(message);

        return;

    }


    alert(message);

}


/* =========================================================
   INITIALIZE
========================================================= */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        const message =
            document.getElementById(
                "contactMessage"
            );


        if (message) {

            message.addEventListener(
                "input",
                updateMessageCharacterCount
            );

        }


        updateMessageCharacterCount();

    }
);