/* =========================================================
   LUMIÉ / CHIKO FASHION
   HEADER JAVASCRIPT
========================================================= */

"use strict";


/* =========================================================
   MOBILE MENU
========================================================= */

function toggleMobileMenu() {

    const menu =
        document.getElementById(
            "mobileMenu"
        );

    const button =
        document.getElementById(
            "mobileMenuButton"
        );


    if (!menu) {
        return;
    }


    const isOpen =
        !menu.classList.contains(
            "hidden"
        );


    menu.classList.toggle(
        "hidden",
        isOpen
    );


    if (button) {

        button.setAttribute(
            "aria-expanded",
            String(!isOpen)
        );

    }

}


/* =========================================================
   CLOSE MOBILE MENU
========================================================= */

function closeMobileMenu() {

    const menu =
        document.getElementById(
            "mobileMenu"
        );


    const button =
        document.getElementById(
            "mobileMenuButton"
        );


    if (menu) {

        menu.classList.add(
            "hidden"
        );

    }


    if (button) {

        button.setAttribute(
            "aria-expanded",
            "false"
        );

    }

}


/* =========================================================
   SEARCH TOGGLE
========================================================= */

function toggleHeaderSearch() {

    const search =
        document.getElementById(
            "headerSearch"
        );


    if (!search) {
        return;
    }


    const isHidden =
        search.classList.contains(
            "hidden"
        );


    search.classList.toggle(
        "hidden",
        !isHidden
    );


    if (isHidden) {

        const input =
            search.querySelector(
                "input"
            );


        if (input) {

            setTimeout(
                () => input.focus(),
                100
            );

        }

    }

}


/* =========================================================
   HEADER SEARCH
========================================================= */

function handleHeaderSearch(
    event
) {

    if (event) {

        event.preventDefault();

    }


    const input =
        document.getElementById(
            "headerSearchInput"
        );


    const query =
        input
            ? input.value.trim()
            : "";


    if (!query) {

        return;

    }


    window.location.href =
        "shop.html?search=" +
        encodeURIComponent(
            query
        );

}


/* =========================================================
   UPDATE CART COUNT
========================================================= */

function updateHeaderCartCount() {

    let cart = [];


    try {

        cart =
            JSON.parse(
                localStorage.getItem(
                    "lumie-cart"
                )
            ) || [];

    } catch (error) {

        cart = [];

    }


    const count =
        cart.reduce(
            (
                total,
                item
            ) => {

                return (
                    total +
                    (
                        Number(
                            item.quantity
                        ) || 1
                    )
                );

            },
            0
        );


    document
        .querySelectorAll(
            "[data-cart-count]"
        )
        .forEach(
            element => {

                element.textContent =
                    count;

                element.classList.toggle(
                    "hidden",
                    count === 0
                );

            }
        );

}


/* =========================================================
   UPDATE WISHLIST COUNT
========================================================= */

function updateHeaderWishlistCount() {

    let wishlist = [];


    try {

        wishlist =
            JSON.parse(
                localStorage.getItem(
                    "lumie-wishlist"
                )
            ) || [];

    } catch (error) {

        wishlist = [];

    }


    const count =
        wishlist.length;


    document
        .querySelectorAll(
            "[data-wishlist-count]"
        )
        .forEach(
            element => {

                element.textContent =
                    count;

                element.classList.toggle(
                    "hidden",
                    count === 0
                );

            }
        );

}


/* =========================================================
   UPDATE AUTH UI
========================================================= */

function updateHeaderAuth() {

    const user =
        getHeaderCurrentUser();


    document
        .querySelectorAll(
            "[data-user-name]"
        )
        .forEach(
            element => {

                element.textContent =
                    user?.name ||
                    "Account";

            }
        );


    document
        .querySelectorAll(
            "[data-auth-state]"
        )
        .forEach(
            element => {

                element.dataset.authState =
                    user
                        ? "logged-in"
                        : "logged-out";

            }
        );

}


/* =========================================================
   GET CURRENT USER
========================================================= */

function getHeaderCurrentUser() {

    try {

        return JSON.parse(
            localStorage.getItem(
                "lumie-current-user"
            )
        );

    } catch (error) {

        return null;

    }

}


/* =========================================================
   CLOSE MENU ON LINK CLICK
========================================================= */

function setupHeaderLinks() {

    document
        .querySelectorAll(
            "#mobileMenu a"
        )
        .forEach(
            link => {

                link.addEventListener(
                    "click",
                    closeMobileMenu
                );

            }
        );

}


/* =========================================================
   INITIALIZE HEADER
========================================================= */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        updateHeaderCartCount();

        updateHeaderWishlistCount();

        updateHeaderAuth();

        setupHeaderLinks();


        const searchForm =
            document.getElementById(
                "headerSearchForm"
            );


        if (searchForm) {

            searchForm.addEventListener(
                "submit",
                handleHeaderSearch
            );

        }


        document.addEventListener(
            "click",
            event => {

                const menu =
                    document.getElementById(
                        "mobileMenu"
                    );


                const button =
                    document.getElementById(
                        "mobileMenuButton"
                    );


                if (
                    !menu ||
                    !button
                ) {

                    return;

                }


                if (
                    menu.classList.contains(
                        "hidden"
                    )
                ) {

                    return;

                }


                if (
                    !menu.contains(
                        event.target
                    ) &&
                    !button.contains(
                        event.target
                    )
                ) {

                    closeMobileMenu();

                }

            }
        );


        window.addEventListener(
            "storage",
            () => {

                updateHeaderCartCount();

                updateHeaderWishlistCount();

                updateHeaderAuth();

            }
        );

    }
);