/* =========================================================
   LUMIÉ / CHIKO FASHION
   ADDRESS JAVASCRIPT
========================================================= */

"use strict";


/* =========================================================
   GET SAVED ADDRESSES
========================================================= */

function getSavedAddresses() {

    try {

        return JSON.parse(
            localStorage.getItem(
                "lumie-addresses"
            )
        ) || [];

    } catch (error) {

        console.error(
            "Unable to load addresses:",
            error
        );

        return [];

    }

}


/* =========================================================
   SAVE ADDRESSES
========================================================= */

function saveAddresses(addresses) {

    localStorage.setItem(
        "lumie-addresses",
        JSON.stringify(addresses)
    );

}


/* =========================================================
   ADD ADDRESS
========================================================= */

function saveAddress(event) {

    if (event) {

        event.preventDefault();

    }


    const name =
        document.getElementById(
            "addressName"
        )?.value.trim();


    const phone =
        document.getElementById(
            "addressPhone"
        )?.value.trim();


    const address =
        document.getElementById(
            "addressLine"
        )?.value.trim();


    const city =
        document.getElementById(
            "addressCity"
        )?.value.trim();


    const state =
        document.getElementById(
            "addressState"
        )?.value.trim();


    const pincode =
        document.getElementById(
            "addressPincode"
        )?.value.trim();


    if (
        !name ||
        !phone ||
        !address ||
        !city ||
        !state ||
        !pincode
    ) {

        showAddressToast(
            "Please fill in all address details."
        );

        return;

    }


    if (
        !/^[0-9]{10}$/.test(
            phone
        )
    ) {

        showAddressToast(
            "Please enter a valid 10-digit phone number."
        );

        return;

    }


    if (
        !/^[0-9]{6}$/.test(
            pincode
        )
    ) {

        showAddressToast(
            "Please enter a valid 6-digit pincode."
        );

        return;

    }


    const addresses =
        getSavedAddresses();


    const newAddress = {

        id:
            "ADDR-" +
            Date.now(),

        name,

        phone,

        address,

        city,

        state,

        pincode,

        isDefault:
            addresses.length === 0,

        createdAt:
            new Date().toISOString()

    };


    addresses.push(
        newAddress
    );


    saveAddresses(
        addresses
    );


    showAddressToast(
        "Address saved successfully ✨"
    );


    renderAddresses();


    const form =
        document.getElementById(
            "addressForm"
        );


    if (form) {

        form.reset();

    }

}


/* =========================================================
   DELETE ADDRESS
========================================================= */

function deleteAddress(
    addressId
) {

    let addresses =
        getSavedAddresses();


    const deletedAddress =
        addresses.find(
            address =>
                String(address.id) ===
                String(addressId)
        );


    addresses =
        addresses.filter(
            address =>
                String(address.id) !==
                String(addressId)
        );


    if (
        deletedAddress &&
        deletedAddress.isDefault &&
        addresses.length > 0
    ) {

        addresses[0].isDefault =
            true;

    }


    saveAddresses(
        addresses
    );


    renderAddresses();


    showAddressToast(
        "Address removed."
    );

}


/* =========================================================
   SET DEFAULT ADDRESS
========================================================= */

function setDefaultAddress(
    addressId
) {

    const addresses =
        getSavedAddresses();


    addresses.forEach(
        address => {

            address.isDefault =
                String(address.id) ===
                String(addressId);

        }
    );


    saveAddresses(
        addresses
    );


    renderAddresses();


    showAddressToast(
        "Default address updated."
    );

}


/* =========================================================
   RENDER ADDRESSES
========================================================= */

function renderAddresses() {

    const container =
        document.getElementById(
            "addressesContainer"
        );


    if (!container) {

        return;

    }


    const addresses =
        getSavedAddresses();


    const emptyState =
        document.getElementById(
            "emptyAddresses"
        );


    if (addresses.length === 0) {

        container.innerHTML = "";


        if (emptyState) {

            emptyState.classList.remove(
                "hidden"
            );

        }


        return;

    }


    if (emptyState) {

        emptyState.classList.add(
            "hidden"
        );

    }


    container.innerHTML = "";


    addresses.forEach(
        address => {

            const card =
                document.createElement(
                    "div"
                );


            card.className =
                "bg-white rounded-3xl border border-black/5 p-5";


            card.innerHTML = `

                <div
                    class="flex items-start justify-between gap-4"
                >

                    <div>

                        <div
                            class="flex items-center gap-2"
                        >

                            <h3
                                class="font-semibold"
                            >
                                ${escapeAddressHTML(
                                    address.name
                                )}
                            </h3>


                            ${
                                address.isDefault
                                    ? `
                                        <span
                                            class="text-xs bg-black text-white px-3 py-1 rounded-full"
                                        >
                                            Default
                                        </span>
                                      `
                                    : ""
                            }

                        </div>


                        <p
                            class="text-sm text-gray-500 mt-2"
                        >
                            ${escapeAddressHTML(
                                address.phone
                            )}
                        </p>

                    </div>


                    <button
                        type="button"
                        onclick="deleteAddress('${address.id}')"
                        class="text-sm text-red-500 hover:underline"
                    >
                        Delete
                    </button>

                </div>


                <div
                    class="mt-4 text-sm text-gray-600 leading-6"
                >

                    <p>
                        ${escapeAddressHTML(
                            address.address
                        )}
                    </p>

                    <p>
                        ${escapeAddressHTML(
                            address.city
                        )},
                        ${escapeAddressHTML(
                            address.state
                        )}
                        -
                        ${escapeAddressHTML(
                            address.pincode
                        )}
                    </p>

                </div>


                ${
                    !address.isDefault
                        ? `
                            <button
                                type="button"
                                onclick="setDefaultAddress('${address.id}')"
                                class="mt-5 text-sm font-semibold underline underline-offset-4"
                            >
                                Set as default
                            </button>
                          `
                        : ""
                }

            `;


            container.appendChild(
                card
            );

        }
    );

}


/* =========================================================
   GET DEFAULT ADDRESS
========================================================= */

function getDefaultAddress() {

    const addresses =
        getSavedAddresses();


    return (
        addresses.find(
            address =>
                address.isDefault
        ) ||
        addresses[0] ||
        null
    );

}


/* =========================================================
   FILL CHECKOUT ADDRESS
========================================================= */

function useDefaultAddress() {

    const address =
        getDefaultAddress();


    if (!address) {

        showAddressToast(
            "No saved address found."
        );

        return;

    }


    const fields = {

        checkoutName:
            address.name,

        checkoutPhone:
            address.phone,

        checkoutAddress:
            address.address,

        checkoutCity:
            address.city,

        checkoutState:
            address.state,

        checkoutPincode:
            address.pincode

    };


    Object.entries(fields)
        .forEach(
            ([id, value]) => {

                const element =
                    document.getElementById(
                        id
                    );


                if (element) {

                    element.value =
                        value;

                }

            }
        );


    showAddressToast(
        "Default address added."
    );

}


/* =========================================================
   ESCAPE HTML
========================================================= */

function escapeAddressHTML(
    value
) {

    const div =
        document.createElement(
            "div"
        );


    div.textContent =
        String(value || "");


    return div.innerHTML;

}


/* =========================================================
   TOAST
========================================================= */

function showAddressToast(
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

        alert(message);

    }

}


/* =========================================================
   INITIALIZE
========================================================= */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        renderAddresses();

    }
);