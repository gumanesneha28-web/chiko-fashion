/* =========================================================
   LUMIÉ / CHIKO FASHION
   FAQ JAVASCRIPT
========================================================= */

"use strict";


/* =========================================================
   TOGGLE FAQ
========================================================= */

function toggleFAQ(button) {

    if (!button) {
        return;
    }


    const answer =
        button.nextElementSibling;


    if (!answer) {
        return;
    }


    const isOpen =
        !answer.classList.contains("hidden");


    /* Close all other FAQs */

    document
        .querySelectorAll(".faq-answer")
        .forEach(item => {

            item.classList.add("hidden");

        });


    document
        .querySelectorAll(".faq-question")
        .forEach(item => {

            item.setAttribute(
                "aria-expanded",
                "false"
            );

        });


    /* Open selected FAQ */

    if (!isOpen) {

        answer.classList.remove(
            "hidden"
        );


        button.setAttribute(
            "aria-expanded",
            "true"
        );

    }

}


/* =========================================================
   OPEN FAQ BY ID
========================================================= */

function openFAQ(id) {

    const button =
        document.getElementById(id);


    if (!button) {
        return;
    }


    toggleFAQ(button);

}


/* =========================================================
   CLOSE ALL FAQS
========================================================= */

function closeAllFAQs() {

    document
        .querySelectorAll(".faq-answer")
        .forEach(answer => {

            answer.classList.add(
                "hidden"
            );

        });


    document
        .querySelectorAll(".faq-question")
        .forEach(button => {

            button.setAttribute(
                "aria-expanded",
                "false"
            );

        });

}


/* =========================================================
   FAQ SEARCH
========================================================= */

function searchFAQs() {

    const input =
        document.getElementById(
            "faqSearch"
        );


    const query =
        input
            ? input.value.trim().toLowerCase()
            : "";


    const items =
        document.querySelectorAll(
            ".faq-item"
        );


    let visibleCount = 0;


    items.forEach(item => {

        const text =
            item.textContent.toLowerCase();


        const match =
            !query ||
            text.includes(query);


        if (match) {

            item.classList.remove(
                "hidden"
            );

            visibleCount++;

        } else {

            item.classList.add(
                "hidden"
            );

        }

    });


    const noResults =
        document.getElementById(
            "faqNoResults"
        );


    if (noResults) {

        noResults.classList.toggle(
            "hidden",
            visibleCount !== 0
        );

    }


    closeAllFAQs();

}


/* =========================================================
   FILTER FAQ CATEGORY
========================================================= */

function filterFAQCategory(
    category
) {

    const items =
        document.querySelectorAll(
            ".faq-item"
        );


    const selected =
        String(category || "all")
            .toLowerCase();


    items.forEach(item => {

        const itemCategory =
            String(
                item.dataset.category || "all"
            ).toLowerCase();


        if (
            selected === "all" ||
            itemCategory === selected
        ) {

            item.classList.remove(
                "hidden"
            );

        } else {

            item.classList.add(
                "hidden"
            );

        }

    });


    closeAllFAQs();

}


/* =========================================================
   INITIALIZE FAQ
========================================================= */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        document
            .querySelectorAll(
                ".faq-question"
            )
            .forEach(button => {

                button.setAttribute(
                    "aria-expanded",
                    "false"
                );


                button.addEventListener(
                    "click",
                    () => {

                        toggleFAQ(
                            button
                        );

                    }
                );

            });


        const searchInput =
            document.getElementById(
                "faqSearch"
            );


        if (searchInput) {

            searchInput.addEventListener(
                "input",
                searchFAQs
            );

        }

    }
);