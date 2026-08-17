/* =========================================================
   LUMIÉ / CHIKO FASHION
   UTILITY FUNCTIONS
========================================================= */

"use strict";


/* =========================================================
   FORMAT PRICE
========================================================= */

function formatPrice(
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

function formatDate(
    date
) {

    const value =
        new Date(date);


    if (
        Number.isNaN(
            value.getTime()
        )
    ) {

        return "";

    }


    return value.toLocaleDateString(
        "en-IN",
        {
            day: "2-digit",
            month: "short",
            year: "numeric"
        }
    );

}


/* =========================================================
   FORMAT DATE & TIME
========================================================= */

function formatDateTime(
    date
) {

    const value =
        new Date(date);


    if (
        Number.isNaN(
            value.getTime()
        )
    ) {

        return "";

    }


    return value.toLocaleString(
        "en-IN",
        {
            day: "2-digit",
            month: "short",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit"
        }
    );

}


/* =========================================================
   GENERATE ID
========================================================= */

function generateId(
    prefix = "ID"
) {

    return (
        prefix +
        "-" +
        Date.now() +
        "-" +
        Math.random()
            .toString(36)
            .substring(2, 8)
            .toUpperCase()
    );

}


/* =========================================================
   GET LOCAL STORAGE
========================================================= */

function getStorage(
    key,
    defaultValue = null
) {

    try {

        const value =
            localStorage.getItem(
                key
            );


        if (value === null) {

            return defaultValue;

        }


        return JSON.parse(
            value
        );

    } catch (error) {

        console.error(
            "Storage read error:",
            error
        );


        return defaultValue;

    }

}


/* =========================================================
   SET LOCAL STORAGE
========================================================= */

function setStorage(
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
   REMOVE LOCAL STORAGE
========================================================= */

function removeStorage(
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
   GET URL PARAMETER
========================================================= */

function getURLParameter(
    name
) {

    const params =
        new URLSearchParams(
            window.location.search
        );


    return params.get(
        name
    );

}


/* =========================================================
   DEBOUNCE
========================================================= */

function debounce(
    callback,
    delay = 300
) {

    let timeout;


    return function (...args) {

        clearTimeout(
            timeout
        );


        timeout =
            setTimeout(
                () => {

                    callback.apply(
                        this,
                        args
                    );

                },
                delay
            );

    };

}


/* =========================================================
   THROTTLE
========================================================= */

function throttle(
    callback,
    delay = 300
) {

    let waiting =
        false;


    return function (...args) {

        if (waiting) {
            return;
        }


        callback.apply(
            this,
            args
        );


        waiting =
            true;


        setTimeout(
            () => {

                waiting =
                    false;

            },
            delay
        );

    };

}


/* =========================================================
   ESCAPE HTML
========================================================= */

function escapeHTML(
    value
) {

    const element =
        document.createElement(
            "div"
        );


    element.textContent =
        String(value ?? "");


    return element.innerHTML;

}


/* =========================================================
   CAPITALIZE
========================================================= */

function capitalize(
    value
) {

    const text =
        String(value || "")
            .trim();


    if (!text) {
        return "";
    }


    return (
        text.charAt(0)
            .toUpperCase() +
        text.slice(1)
    );

}


/* =========================================================
   TITLE CASE
========================================================= */

function titleCase(
    value
) {

    return String(value || "")
        .toLowerCase()
        .replace(
            /\b\w/g,
            letter =>
                letter.toUpperCase()
        );

}


/* =========================================================
   SCROLL TO TOP
========================================================= */

function scrollToTopSmooth() {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

}


/* =========================================================
   SCROLL TO ELEMENT
========================================================= */

function scrollToElement(
    selector
) {

    const element =
        document.querySelector(
            selector
        );


    if (!element) {
        return;
    }


    element.scrollIntoView({

        behavior: "smooth",

        block: "start"

    });

}


/* =========================================================
   CHECK MOBILE
========================================================= */

function isMobileDevice() {

    return window.innerWidth <= 768;

}


/* =========================================================
   CLAMP NUMBER
========================================================= */

function clamp(
    value,
    min,
    max
) {

    return Math.min(
        Math.max(
            Number(value),
            min
        ),
        max
    );

}


/* =========================================================
   WAIT
========================================================= */

function wait(
    milliseconds
) {

    return new Promise(
        resolve =>
            setTimeout(
                resolve,
                milliseconds
            )
    );

}


/* =========================================================
   INITIALIZE
========================================================= */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        console.log(
            "Lumié utilities loaded."
        );

    }
);