/* =========================================================
   LUMIÉ / CHIKO FASHION
   MODAL JAVASCRIPT
========================================================= */

"use strict";


/* =========================================================
   OPEN MODAL
========================================================= */

function openModal(
    modalId
) {

    const modal =
        document.getElementById(
            modalId
        );


    if (!modal) {
        return;
    }


    modal.classList.remove(
        "hidden"
    );


    modal.setAttribute(
        "aria-hidden",
        "false"
    );


    document.body.classList.add(
        "overflow-hidden"
    );


    const firstInput =
        modal.querySelector(
            "input, textarea, select, button"
        );


    if (firstInput) {

        setTimeout(
            () => firstInput.focus(),
            100
        );

    }

}


/* =========================================================
   CLOSE MODAL
========================================================= */

function closeModal(
    modalId
) {

    const modal =
        document.getElementById(
            modalId
        );


    if (!modal) {
        return;
    }


    modal.classList.add(
        "hidden"
    );


    modal.setAttribute(
        "aria-hidden",
        "true"
    );


    document.body.classList.remove(
        "overflow-hidden"
    );

}


/* =========================================================
   TOGGLE MODAL
========================================================= */

function toggleModal(
    modalId
) {

    const modal =
        document.getElementById(
            modalId
        );


    if (!modal) {
        return;
    }


    const isHidden =
        modal.classList.contains(
            "hidden"
        );


    if (isHidden) {

        openModal(
            modalId
        );

    } else {

        closeModal(
            modalId
        );

    }

}


/* =========================================================
   CLOSE ALL MODALS
========================================================= */

function closeAllModals() {

    document
        .querySelectorAll(
            "[data-modal]"
        )
        .forEach(
            modal => {

                modal.classList.add(
                    "hidden"
                );


                modal.setAttribute(
                    "aria-hidden",
                    "true"
                );

            }
        );


    document.body.classList.remove(
        "overflow-hidden"
    );

}


/* =========================================================
   CLOSE WHEN CLICKING BACKDROP
========================================================= */

function setupModalBackdrops() {

    document
        .querySelectorAll(
            "[data-modal]"
        )
        .forEach(
            modal => {

                modal.addEventListener(
                    "click",
                    event => {

                        if (
                            event.target ===
                            modal
                        ) {

                            closeModal(
                                modal.id
                            );

                        }

                    }
                );

            }
        );

}


/* =========================================================
   ESC KEY
========================================================= */

function setupModalKeyboard() {

    document.addEventListener(
        "keydown",
        event => {

            if (
                event.key !==
                "Escape"
            ) {

                return;

            }


            const openModals =
                document.querySelectorAll(
                    "[data-modal]:not(.hidden)"
                );


            if (!openModals.length) {
                return;
            }


            const lastModal =
                openModals[
                    openModals.length - 1
                ];


            closeModal(
                lastModal.id
            );

        }
    );

}


/* =========================================================
   CONFIRM MODAL
========================================================= */

function showConfirmModal(
    message,
    onConfirm
) {

    const modal =
        document.getElementById(
            "confirmModal"
        );


    const messageElement =
        document.getElementById(
            "confirmModalMessage"
        );


    const confirmButton =
        document.getElementById(
            "confirmModalButton"
        );


    if (
        !modal ||
        !messageElement ||
        !confirmButton
    ) {

        const confirmed =
            window.confirm(
                message
            );


        if (
            confirmed &&
            typeof onConfirm ===
            "function"
        ) {

            onConfirm();

        }


        return;

    }


    messageElement.textContent =
        message;


    confirmButton.onclick =
        () => {

            closeModal(
                "confirmModal"
            );


            if (
                typeof onConfirm ===
                "function"
            ) {

                onConfirm();

            }

        };


    openModal(
        "confirmModal"
    );

}


/* =========================================================
   IMAGE PREVIEW MODAL
========================================================= */

function openImageModal(
    imageUrl,
    altText = "Product image"
) {

    const modal =
        document.getElementById(
            "imageModal"
        );


    const image =
        document.getElementById(
            "modalPreviewImage"
        );


    if (
        !modal ||
        !image
    ) {

        return;

    }


    image.src =
        imageUrl;


    image.alt =
        altText;


    openModal(
        "imageModal"
    );

}


/* =========================================================
   INITIALIZE
========================================================= */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        setupModalBackdrops();

        setupModalKeyboard();

    }
);