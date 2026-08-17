/* =========================================================
   LUMIÉ / CHIKO FASHION
   LOADING JAVASCRIPT
========================================================= */

"use strict";


/* =========================================================
   LOADING OVERLAY
========================================================= */

function getLoadingOverlay() {

    let overlay =
        document.getElementById(
            "loadingOverlay"
        );


    if (!overlay) {

        overlay =
            document.createElement(
                "div"
            );


        overlay.id =
            "loadingOverlay";


        overlay.className =
            "fixed inset-0 z-[9998] hidden items-center justify-center bg-white/90 backdrop-blur-sm";


        overlay.innerHTML = `

            <div class="text-center">

                <div
                    class="w-10 h-10 border-2 border-gray-300 border-t-black rounded-full animate-spin mx-auto"
                    aria-hidden="true"
                ></div>


                <p
                    id="loadingMessage"
                    class="mt-4 text-sm text-gray-600"
                >
                    Please wait...
                </p>

            </div>

        `;


        document.body.appendChild(
            overlay
        );

    }


    return overlay;

}


/* =========================================================
   SHOW LOADING
========================================================= */

function showLoading(
    message = "Please wait..."
) {

    const overlay =
        getLoadingOverlay();


    const messageElement =
        document.getElementById(
            "loadingMessage"
        );


    if (messageElement) {

        messageElement.textContent =
            message;

    }


    overlay.classList.remove(
        "hidden"
    );


    overlay.classList.add(
        "flex"
    );


    overlay.setAttribute(
        "aria-hidden",
        "false"
    );


    document.body.classList.add(
        "overflow-hidden"
    );

}


/* =========================================================
   HIDE LOADING
========================================================= */

function hideLoading() {

    const overlay =
        document.getElementById(
            "loadingOverlay"
        );


    if (!overlay) {
        return;
    }


    overlay.classList.add(
        "hidden"
    );


    overlay.classList.remove(
        "flex"
    );


    overlay.setAttribute(
        "aria-hidden",
        "true"
    );


    document.body.classList.remove(
        "overflow-hidden"
    );

}


/* =========================================================
   TOGGLE LOADING
========================================================= */

function toggleLoading(
    message = "Please wait..."
) {

    const overlay =
        document.getElementById(
            "loadingOverlay"
        );


    if (
        overlay &&
        !overlay.classList.contains(
            "hidden"
        )
    ) {

        hideLoading();

    } else {

        showLoading(
            message
        );

    }

}


/* =========================================================
   BUTTON LOADING STATE
========================================================= */

function setButtonLoading(
    button,
    loading = true,
    loadingText = "Loading..."
) {

    if (!button) {
        return;
    }


    if (loading) {

        if (
            !button.dataset.originalText
        ) {

            button.dataset.originalText =
                button.innerHTML;

        }


        button.disabled =
            true;


        button.classList.add(
            "opacity-70",
            "cursor-not-allowed"
        );


        button.innerHTML = `

            <span
                class="inline-block w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin mr-2 align-middle"
                aria-hidden="true"
            ></span>

            ${loadingText}

        `;

    } else {

        button.disabled =
            false;


        button.classList.remove(
            "opacity-70",
            "cursor-not-allowed"
        );


        if (
            button.dataset.originalText
        ) {

            button.innerHTML =
                button.dataset.originalText;

            delete button.dataset.originalText;

        }

    }

}


/* =========================================================
   PAGE LOADING
========================================================= */

function initPageLoading() {

    const loader =
        document.getElementById(
            "pageLoader"
        );


    if (!loader) {
        return;
    }


    window.addEventListener(
        "load",
        () => {

            loader.classList.add(
                "opacity-0"
            );


            setTimeout(
                () => {

                    loader.classList.add(
                        "hidden"
                    );

                },
                300
            );

        }
    );

}


/* =========================================================
   SHOW LOADING DURING FORM SUBMISSION
========================================================= */

function enableFormLoading() {

    document
        .querySelectorAll(
            "form[data-loading]"
        )
        .forEach(
            form => {

                form.addEventListener(
                    "submit",
                    () => {

                        const button =
                            form.querySelector(
                                "button[type='submit']"
                            );


                        if (button) {

                            setButtonLoading(
                                button,
                                true,
                                button.dataset.loadingText ||
                                "Please wait..."
                            );

                        }

                    }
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

        getLoadingOverlay();

        initPageLoading();

        enableFormLoading();

    }
);