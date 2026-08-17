/* =========================================================
   LUMIÉ / CHIKO FASHION
   FORM VALIDATION JAVASCRIPT
========================================================= */

"use strict";


/* =========================================================
   EMAIL VALIDATION
========================================================= */

function isValidEmail(email) {

    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        .test(
            String(email || "").trim()
        );

}


/* =========================================================
   PHONE VALIDATION
========================================================= */

function isValidPhone(phone) {

    const value =
        String(phone || "")
            .replace(/\s+/g, "")
            .replace(/^\+91/, "");


    return /^[6-9]\d{9}$/.test(
        value
    );

}


/* =========================================================
   PINCODE VALIDATION
========================================================= */

function isValidPincode(pincode) {

    return /^\d{6}$/.test(
        String(pincode || "").trim()
    );

}


/* =========================================================
   PASSWORD VALIDATION
========================================================= */

function isValidPassword(password) {

    return String(password || "")
        .length >= 6;

}


/* =========================================================
   REQUIRED FIELD
========================================================= */

function isRequired(value) {

    return String(value || "")
        .trim()
        .length > 0;

}


/* =========================================================
   VALIDATE SINGLE FIELD
========================================================= */

function validateField(
    field
) {

    if (!field) {
        return true;
    }


    const value =
        field.value.trim();


    let valid = true;
    let message = "";


    if (
        field.hasAttribute(
            "required"
        ) &&
        !isRequired(value)
    ) {

        valid = false;

        message =
            "This field is required.";

    }


    if (
        valid &&
        field.type === "email" &&
        value &&
        !isValidEmail(value)
    ) {

        valid = false;

        message =
            "Please enter a valid email address.";

    }


    if (
        valid &&
        field.dataset.validate ===
        "phone" &&
        value &&
        !isValidPhone(value)
    ) {

        valid = false;

        message =
            "Please enter a valid 10-digit mobile number.";

    }


    if (
        valid &&
        field.dataset.validate ===
        "pincode" &&
        value &&
        !isValidPincode(value)
    ) {

        valid = false;

        message =
            "Please enter a valid 6-digit pincode.";

    }


    if (
        valid &&
        field.dataset.validate ===
        "password" &&
        value &&
        !isValidPassword(value)
    ) {

        valid = false;

        message =
            "Password must contain at least 6 characters.";

    }


    setFieldValidationState(
        field,
        valid,
        message
    );


    return valid;

}


/* =========================================================
   SET FIELD STATE
========================================================= */

function setFieldValidationState(
    field,
    valid,
    message = ""
) {

    if (!field) {
        return;
    }


    const errorElement =
        document.getElementById(
            field.id + "Error"
        );


    field.classList.toggle(
        "border-red-500",
        !valid
    );


    field.classList.toggle(
        "border-green-500",
        valid &&
        field.value.trim() !== ""
    );


    field.setAttribute(
        "aria-invalid",
        String(!valid)
    );


    if (errorElement) {

        errorElement.textContent =
            valid
                ? ""
                : message;


        errorElement.classList.toggle(
            "hidden",
            valid
        );

    }

}


/* =========================================================
   VALIDATE FORM
========================================================= */

function validateForm(
    form
) {

    if (!form) {
        return false;
    }


    const fields =
        form.querySelectorAll(
            "input, textarea, select"
        );


    let formValid = true;


    fields.forEach(
        field => {

            const valid =
                validateField(
                    field
                );


            if (!valid) {

                formValid =
                    false;

            }

        }
    );


    if (!formValid) {

        const firstInvalid =
            form.querySelector(
                "[aria-invalid='true']"
            );


        if (firstInvalid) {

            firstInvalid.focus();

        }

    }


    return formValid;

}


/* =========================================================
   PASSWORD MATCH
========================================================= */

function validatePasswordMatch(
    passwordId,
    confirmPasswordId
) {

    const password =
        document.getElementById(
            passwordId
        );


    const confirmPassword =
        document.getElementById(
            confirmPasswordId
        );


    if (
        !password ||
        !confirmPassword
    ) {

        return true;

    }


    const valid =
        password.value ===
        confirmPassword.value;


    const error =
        document.getElementById(
            confirmPasswordId +
            "Error"
        );


    if (error) {

        error.textContent =
            valid
                ? ""
                : "Passwords do not match.";

        error.classList.toggle(
            "hidden",
            valid
        );

    }


    confirmPassword.classList.toggle(
        "border-red-500",
        !valid
    );


    confirmPassword.classList.toggle(
        "border-green-500",
        valid &&
        confirmPassword.value !== ""
    );


    return valid;

}


/* =========================================================
   LIVE VALIDATION
========================================================= */

function enableLiveValidation() {

    document
        .querySelectorAll(
            "form[data-validate]"
        )
        .forEach(
            form => {

                form
                    .querySelectorAll(
                        "input, textarea, select"
                    )
                    .forEach(
                        field => {

                            field.addEventListener(
                                "blur",
                                () => {

                                    validateField(
                                        field
                                    );

                                }
                            );


                            field.addEventListener(
                                "input",
                                () => {

                                    if (
                                        field.getAttribute(
                                            "aria-invalid"
                                        ) === "true"
                                    ) {

                                        validateField(
                                            field
                                        );

                                    }

                                }
                            );

                        }
                    );


                form.addEventListener(
                    "submit",
                    event => {

                        if (
                            !validateForm(
                                form
                            )
                        ) {

                            event.preventDefault();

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

        enableLiveValidation();

    }
);