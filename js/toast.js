/* =========================================================
   LUMIÉ / CHIKO FASHION
   TOAST NOTIFICATION JAVASCRIPT
========================================================= */

"use strict";


/* =========================================================
   TOAST CONTAINER
========================================================= */

function getToastContainer() {

    let container =
        document.getElementById(
            "toastContainer"
        );


    if (!container) {

        container =
            document.createElement(
                "div"
            );


        container.id =
            "toastContainer";


        container.className =
            "fixed bottom-6 right-6 z-[9999] flex flex-col gap-3 pointer-events-none";


        document.body.appendChild(
            container
        );

    }


    return container;

}


/* =========================================================
   SHOW TOAST
========================================================= */

function showToast(
    message,
    type = "success",
    duration = 3000
) {

    if (!message) {
        return;
    }


    const container =
        getToastContainer();


    const toast =
        document.createElement(
            "div"
        );


    toast.className =
        "pointer-events-auto min-w-[280px] max-w-sm rounded-2xl bg-black text-white px-5 py-4 shadow-xl flex items-center gap-3 translate-y-4 opacity-0 transition-all duration-300";


    const icon =
        getToastIcon(
            type
        );


    toast.innerHTML = `

        <span
            class="text-lg shrink-0"
            aria-hidden="true"
        >
            ${icon}
        </span>

        <span
            class="flex-1 text-sm leading-5"
        >
            ${escapeToastHTML(message)}
        </span>

        <button
            type="button"
            class="text-white/60 hover:text-white text-lg"
            aria-label="Close notification"
        >
            ×
        </button>

    `;


    container.appendChild(
        toast
    );


    requestAnimationFrame(
        () => {

            toast.classList.remove(
                "translate-y-4",
                "opacity-0"
            );

        }
    );


    const closeButton =
        toast.querySelector(
            "button"
        );


    if (closeButton) {

        closeButton.addEventListener(
            "click",
            () => {

                removeToast(
                    toast
                );

            }
        );

    }


    const timeout =
        setTimeout(
            () => {

                removeToast(
                    toast
                );

            },
            duration
        );


    toast.dataset.timeout =
        String(timeout);


    return toast;

}


/* =========================================================
   REMOVE TOAST
========================================================= */

function removeToast(
    toast
) {

    if (!toast) {
        return;
    }


    const timeout =
        Number(
            toast.dataset.timeout
        );


    if (timeout) {

        clearTimeout(
            timeout
        );

    }


    toast.classList.add(
        "translate-y-4",
        "opacity-0"
    );


    setTimeout(
        () => {

            toast.remove();

        },
        300
    );

}


/* =========================================================
   TOAST ICON
========================================================= */

function getToastIcon(
    type
) {

    const icons = {

        success: "✓",

        error: "✕",

        warning: "!",

        info: "i"

    };


    return (
        icons[type] ||
        icons.info
    );

}


/* =========================================================
   QUICK TOAST FUNCTIONS
========================================================= */

function showSuccessToast(
    message
) {

    return showToast(
        message,
        "success"
    );

}


function showErrorToast(
    message
) {

    return showToast(
        message,
        "error"
    );

}


function showWarningToast(
    message
) {

    return showToast(
        message,
        "warning"
    );

}


function showInfoToast(
    message
) {

    return showToast(
        message,
        "info"
    );

}


/* =========================================================
   ESCAPE HTML
========================================================= */

function escapeToastHTML(
    value
) {

    const div =
        document.createElement(
            "div"
        );


    div.textContent =
        String(value);


    return div.innerHTML;

}


/* =========================================================
   CLEAR ALL TOASTS
========================================================= */

function clearAllToasts() {

    const container =
        document.getElementById(
            "toastContainer"
        );


    if (!container) {
        return;
    }


    container
        .querySelectorAll(
            ":scope > div"
        )
        .forEach(
            toast => {

                removeToast(
                    toast
                );

            }
        );

}


/* =========================================================
   INITIALIZE
========================================================= */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        getToastContainer();

    }
);