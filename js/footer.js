/* =========================================================
   LUMIÉ / CHIKO FASHION
   FOOTER JAVASCRIPT
========================================================= */

"use strict";


/* =========================================================
   CURRENT YEAR
========================================================= */

function setFooterYear() {

    const year =
        new Date().getFullYear();


    document
        .querySelectorAll(
            "[data-footer-year]"
        )
        .forEach(
            element => {

                element.textContent =
                    year;

            }
        );

}


/* =========================================================
   NEWSLETTER
========================================================= */

function handleFooterNewsletter(
    event
) {

    if (event) {

        event.preventDefault();

    }


    const form =
        event?.currentTarget ||
        document.getElementById(
            "footerNewsletterForm"
        );


    const input =
        form?.querySelector(
            "input[type='email']"
        );


    const email =
        input
            ? input.value.trim().toLowerCase()
            : "";


    if (!email) {

        showFooterToast(
            "Please enter your email address."
        );

        return;

    }


    if (
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
            email
        )
    ) {

        showFooterToast(
            "Please enter a valid email address."
        );

        return;

    }


    let subscribers = [];


    try {

        subscribers =
            JSON.parse(
                localStorage.getItem(
                    "lumie-newsletter"
                )
            ) || [];

    } catch (error) {

        subscribers = [];

    }


    if (
        subscribers.includes(email)
    ) {

        showFooterToast(
            "You're already subscribed ✨"
        );

        return;

    }


    subscribers.push(
        email
    );


    localStorage.setItem(
        "lumie-newsletter",
        JSON.stringify(
            subscribers
        )
    );


    if (input) {

        input.value = "";

    }


    showFooterToast(
        "Thanks for subscribing to Lumié ✨"
    );

}


/* =========================================================
   BACK TO TOP
========================================================= */

function scrollToTop() {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

}


/* =========================================================
   BACK TO TOP VISIBILITY
========================================================= */

function updateBackToTopButton() {

    const button =
        document.getElementById(
            "backToTop"
        );


    if (!button) {

        return;

    }


    button.classList.toggle(
        "hidden",
        window.scrollY < 400
    );

}


/* =========================================================
   EXTERNAL SOCIAL LINKS
========================================================= */

function openSocialLink(
    platform
) {

    const links = {

        instagram:
            "https://www.instagram.com/",

        facebook:
            "https://www.facebook.com/",

        pinterest:
            "https://www.pinterest.com/",

        youtube:
            "https://www.youtube.com/"

    };


    const url =
        links[platform];


    if (!url) {

        return;

    }


    window.open(
        url,
        "_blank",
        "noopener,noreferrer"
    );

}


/* =========================================================
   FOOTER TOAST
========================================================= */

function showFooterToast(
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

        console.log(
            message
        );

    }

}


/* =========================================================
   INITIALIZE
========================================================= */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        setFooterYear();

        updateBackToTopButton();


        window.addEventListener(
            "scroll",
            updateBackToTopButton
        );


        const newsletterForm =
            document.getElementById(
                "footerNewsletterForm"
            );


        if (newsletterForm) {

            newsletterForm.addEventListener(
                "submit",
                handleFooterNewsletter
            );

        }


        const backToTop =
            document.getElementById(
                "backToTop"
            );


        if (backToTop) {

            backToTop.addEventListener(
                "click",
                scrollToTop
            );

        }

    }
);