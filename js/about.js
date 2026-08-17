/* =========================================================
   LUMIÉ / CHIKO FASHION
   ABOUT PAGE JAVASCRIPT
========================================================= */

"use strict";


/* =========================================================
   REVEAL ABOUT SECTIONS
========================================================= */

function initAboutAnimations() {

    const sections =
        document.querySelectorAll(
            "[data-about-section]"
        );


    if (!sections.length) {
        return;
    }


    const observer =
        new IntersectionObserver(
            entries => {

                entries.forEach(
                    entry => {

                        if (
                            entry.isIntersecting
                        ) {

                            entry.target.classList.add(
                                "about-visible"
                            );

                            observer.unobserve(
                                entry.target
                            );

                        }

                    }
                );

            },
            {
                threshold: 0.15
            }
        );


    sections.forEach(
        section => {

            observer.observe(
                section
            );

        }
    );

}


/* =========================================================
   STATISTICS COUNTER
========================================================= */

function initAboutCounters() {

    const counters =
        document.querySelectorAll(
            "[data-about-counter]"
        );


    if (!counters.length) {
        return;
    }


    const observer =
        new IntersectionObserver(
            entries => {

                entries.forEach(
                    entry => {

                        if (
                            !entry.isIntersecting
                        ) {

                            return;

                        }


                        animateAboutCounter(
                            entry.target
                        );


                        observer.unobserve(
                            entry.target
                        );

                    }
                );

            },
            {
                threshold: 0.5
            }
        );


    counters.forEach(
        counter => {

            observer.observe(
                counter
            );

        }
    );

}


function animateAboutCounter(
    element
) {

    const target =
        Number(
            element.dataset.aboutCounter
        ) || 0;


    const duration =
        1200;


    const startTime =
        performance.now();


    function update(
        currentTime
    ) {

        const elapsed =
            currentTime -
            startTime;


        const progress =
            Math.min(
                elapsed / duration,
                1
            );


        const value =
            Math.floor(
                progress * target
            );


        element.textContent =
            value.toLocaleString(
                "en-IN"
            );


        if (progress < 1) {

            requestAnimationFrame(
                update
            );

        }

    }


    requestAnimationFrame(
        update
    );

}


/* =========================================================
   FAQ / ABOUT ACCORDION
========================================================= */

function toggleAboutItem(
    button
) {

    if (!button) {
        return;
    }


    const contentId =
        button.getAttribute(
            "aria-controls"
        );


    if (!contentId) {
        return;
    }


    const content =
        document.getElementById(
            contentId
        );


    if (!content) {
        return;
    }


    const isOpen =
        button.getAttribute(
            "aria-expanded"
        ) === "true";


    button.setAttribute(
        "aria-expanded",
        String(!isOpen)
    );


    content.classList.toggle(
        "hidden",
        isOpen
    );

}


/* =========================================================
   CONTACT CTA
========================================================= */

function goToContact() {

    window.location.href =
        "contact.html";

}


/* =========================================================
   SHOP CTA
========================================================= */

function goToShop() {

    window.location.href =
        "shop.html";

}


/* =========================================================
   INITIALIZE
========================================================= */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        initAboutAnimations();

        initAboutCounters();


        document
            .querySelectorAll(
                "[data-about-toggle]"
            )
            .forEach(
                button => {

                    button.addEventListener(
                        "click",
                        () => {

                            toggleAboutItem(
                                button
                            );

                        }
                    );

                }
            );

    }
);