/* =========================================================
   LUMIÉ / CHIKO FASHION
   PAYMENT JAVASCRIPT
========================================================= */

"use strict";


/* =========================================================
   PAYMENT STATE
========================================================= */

let selectedPaymentMethod = "cod";


/* =========================================================
   SELECT PAYMENT METHOD
========================================================= */

function selectPaymentMethod(method) {

    const validMethods = [
        "cod",
        "upi",
        "card",
        "netbanking"
    ];


    if (!validMethods.includes(method)) {

        return;

    }


    selectedPaymentMethod =
        method;


    localStorage.setItem(
        "lumie-payment-method",
        method
    );


    updatePaymentUI();

}


/* =========================================================
   UPDATE PAYMENT UI
========================================================= */

function updatePaymentUI() {

    document
        .querySelectorAll(
            "[data-payment-method]"
        )
        .forEach(
            element => {

                const method =
                    element.dataset.paymentMethod;


                const selected =
                    method ===
                    selectedPaymentMethod;


                element.classList.toggle(
                    "border-black",
                    selected
                );


                element.classList.toggle(
                    "border-gray-200",
                    !selected
                );


                element.classList.toggle(
                    "bg-gray-50",
                    selected
                );


                element.setAttribute(
                    "aria-checked",
                    String(selected)
                );

            }
        );


    document
        .querySelectorAll(
            "[data-payment-details]"
        )
        .forEach(
            element => {

                const method =
                    element.dataset.paymentDetails;


                element.classList.toggle(
                    "hidden",
                    method !==
                    selectedPaymentMethod
                );

            }
        );

}


/* =========================================================
   GET SAVED PAYMENT METHOD
========================================================= */

function getSavedPaymentMethod() {

    return (
        localStorage.getItem(
            "lumie-payment-method"
        ) ||
        "cod"
    );

}


/* =========================================================
   VALIDATE CARD
========================================================= */

function validateCardPayment() {

    const cardNumber =
        document.getElementById(
            "cardNumber"
        )?.value.replace(
            /\s/g,
            ""
        );


    const expiry =
        document.getElementById(
            "cardExpiry"
        )?.value.trim();


    const cvv =
        document.getElementById(
            "cardCVV"
        )?.value.trim();


    const cardName =
        document.getElementById(
            "cardName"
        )?.value.trim();


    if (
        !cardName ||
        !cardNumber ||
        !expiry ||
        !cvv
    ) {

        showPaymentToast(
            "Please enter all card details."
        );

        return false;

    }


    if (
        !/^\d{16}$/.test(
            cardNumber
        )
    ) {

        showPaymentToast(
            "Please enter a valid 16-digit card number."
        );

        return false;

    }


    if (
        !/^\d{2}\/\d{2}$/.test(
            expiry
        )
    ) {

        showPaymentToast(
            "Please enter expiry as MM/YY."
        );

        return false;

    }


    if (
        !/^\d{3,4}$/.test(
            cvv
        )
    ) {

        showPaymentToast(
            "Please enter a valid CVV."
        );

        return false;

    }


    return true;

}


/* =========================================================
   VALIDATE UPI
========================================================= */

function validateUPI() {

    const upi =
        document.getElementById(
            "upiId"
        )?.value.trim();


    if (!upi) {

        showPaymentToast(
            "Please enter your UPI ID."
        );

        return false;

    }


    if (
        !/^[\w.-]+@[\w.-]+$/.test(
            upi
        )
    ) {

        showPaymentToast(
            "Please enter a valid UPI ID."
        );

        return false;

    }


    return true;

}


/* =========================================================
   VALIDATE PAYMENT
========================================================= */

function validatePayment() {

    switch (
        selectedPaymentMethod
    ) {

        case "card":

            return validateCardPayment();


        case "upi":

            return validateUPI();


        case "netbanking":

            return validateNetBanking();


        case "cod":

            return true;


        default:

            return false;

    }

}


/* =========================================================
   VALIDATE NET BANKING
========================================================= */

function validateNetBanking() {

    const bank =
        document.getElementById(
            "bankName"
        )?.value;


    if (!bank) {

        showPaymentToast(
            "Please select your bank."
        );

        return false;

    }


    return true;

}


/* =========================================================
   FORMAT CARD NUMBER
========================================================= */

function formatCardNumber(
    input
) {

    if (!input) {

        return;

    }


    let value =
        input.value
            .replace(/\D/g, "")
            .slice(0, 16);


    value =
        value.match(/.{1,4}/g)?.join(" ")
        || "";


    input.value =
        value;

}


/* =========================================================
   FORMAT EXPIRY
========================================================= */

function formatCardExpiry(
    input
) {

    if (!input) {

        return;

    }


    let value =
        input.value
            .replace(/\D/g, "")
            .slice(0, 4);


    if (value.length > 2) {

        value =
            value.slice(0, 2) +
            "/" +
            value.slice(2);

    }


    input.value =
        value;

}


/* =========================================================
   PAYMENT SUCCESS
========================================================= */

function completePayment() {

    if (!validatePayment()) {

        return false;

    }


    const payment = {

        method:
            selectedPaymentMethod,

        status:
            "Paid",

        transactionId:
            "TXN-" +
            Date.now(),

        date:
            new Date().toISOString()

    };


    localStorage.setItem(
        "lumie-last-payment",
        JSON.stringify(
            payment
        )
    );


    return true;

}


/* =========================================================
   TOAST
========================================================= */

function showPaymentToast(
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


    alert(message);

}


/* =========================================================
   INITIALIZE
========================================================= */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        selectedPaymentMethod =
            getSavedPaymentMethod();


        updatePaymentUI();


        const cardNumber =
            document.getElementById(
                "cardNumber"
            );


        if (cardNumber) {

            cardNumber.addEventListener(
                "input",
                () => {

                    formatCardNumber(
                        cardNumber
                    );

                }
            );

        }


        const expiry =
            document.getElementById(
                "cardExpiry"
            );


        if (expiry) {

            expiry.addEventListener(
                "input",
                () => {

                    formatCardExpiry(
                        expiry
                    );

                }
            );

        }

    }
);