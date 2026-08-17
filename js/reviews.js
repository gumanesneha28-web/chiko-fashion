/* =========================================================
   LUMIÉ / CHIKO FASHION
   REVIEWS JAVASCRIPT
========================================================= */

"use strict";


/* =========================================================
   GET REVIEWS
========================================================= */

function getProductReviews(productId) {

    try {

        const allReviews =
            JSON.parse(
                localStorage.getItem(
                    "lumie-reviews"
                )
            ) || {};


        return allReviews[productId] || [];

    } catch (error) {

        console.error(
            "Unable to load reviews:",
            error
        );

        return [];

    }

}


/* =========================================================
   SAVE REVIEW
========================================================= */

function saveProductReview(
    productId,
    review
) {

    let allReviews = {};

    try {

        allReviews =
            JSON.parse(
                localStorage.getItem(
                    "lumie-reviews"
                )
            ) || {};

    } catch (error) {

        allReviews = {};

    }


    if (!allReviews[productId]) {

        allReviews[productId] = [];

    }


    allReviews[productId].unshift(
        review
    );


    localStorage.setItem(
        "lumie-reviews",
        JSON.stringify(
            allReviews
        )
    );

}


/* =========================================================
   SUBMIT REVIEW
========================================================= */

function submitReview(event) {

    if (event) {

        event.preventDefault();

    }


    const productId =
        document.getElementById(
            "reviewProductId"
        )?.value ||
        new URLSearchParams(
            window.location.search
        ).get("id");


    const name =
        document.getElementById(
            "reviewName"
        )?.value.trim();


    const rating =
        Number(
            document.getElementById(
                "reviewRating"
            )?.value
        );


    const reviewText =
        document.getElementById(
            "reviewText"
        )?.value.trim();


    if (!productId) {

        showReviewToast(
            "Product not found."
        );

        return;

    }


    if (!name) {

        showReviewToast(
            "Please enter your name."
        );

        return;

    }


    if (
        !rating ||
        rating < 1 ||
        rating > 5
    ) {

        showReviewToast(
            "Please select a rating."
        );

        return;

    }


    if (!reviewText) {

        showReviewToast(
            "Please write a review."
        );

        return;

    }


    const review = {

        id:
            "REV-" +
            Date.now(),

        productId,

        name,

        rating,

        text:
            reviewText,

        date:
            new Date().toISOString()

    };


    saveProductReview(
        productId,
        review
    );


    showReviewToast(
        "Thank you for your review! ⭐"
    );


    const form =
        document.getElementById(
            "reviewForm"
        );


    if (form) {

        form.reset();

    }


    renderProductReviews(
        productId
    );

}


/* =========================================================
   RENDER REVIEWS
========================================================= */

function renderProductReviews(
    productId
) {

    const container =
        document.getElementById(
            "reviewsContainer"
        );


    if (!container) {

        return;

    }


    const reviews =
        getProductReviews(
            productId
        );


    container.innerHTML = "";


    if (reviews.length === 0) {

        container.innerHTML = `

            <div
                class="text-center py-8 text-gray-500"
            >
                No reviews yet. Be the first to review this product.
            </div>

        `;


        updateReviewSummary(
            reviews
        );

        return;

    }


    reviews.forEach(
        review => {

            const item =
                document.createElement(
                    "article"
                );


            item.className =
                "py-6 border-b border-black/10";


            item.innerHTML = `

                <div
                    class="flex items-center justify-between gap-4"
                >

                    <div>

                        <h4
                            class="font-semibold"
                        >
                            ${escapeReviewHTML(
                                review.name
                            )}
                        </h4>


                        <p
                            class="text-xs text-gray-400 mt-1"
                        >
                            ${formatReviewDate(
                                review.date
                            )}
                        </p>

                    </div>


                    <div
                        class="text-sm"
                    >
                        ${"★".repeat(
                            Number(review.rating) || 0
                        )}
                        ${"☆".repeat(
                            5 -
                            (
                                Number(review.rating) || 0
                            )
                        )}
                    </div>

                </div>


                <p
                    class="text-gray-600 mt-4 leading-relaxed"
                >
                    ${escapeReviewHTML(
                        review.text
                    )}
                </p>

            `;


            container.appendChild(
                item
            );

        }
    );


    updateReviewSummary(
        reviews
    );

}


/* =========================================================
   REVIEW SUMMARY
========================================================= */

function updateReviewSummary(
    reviews
) {

    const count =
        reviews.length;


    const average =
        count
            ? (
                reviews.reduce(
                    (total, review) =>
                        total +
                        (
                            Number(
                                review.rating
                            ) || 0
                        ),
                    0
                ) / count
            ).toFixed(1)
            : "0.0";


    const averageElement =
        document.getElementById(
            "averageRating"
        );


    const countElement =
        document.getElementById(
            "reviewCount"
        );


    if (averageElement) {

        averageElement.textContent =
            average;

    }


    if (countElement) {

        countElement.textContent =
            count;

    }

}


/* =========================================================
   DATE FORMAT
========================================================= */

function formatReviewDate(
    date
) {

    const reviewDate =
        new Date(date);


    if (
        Number.isNaN(
            reviewDate.getTime()
        )
    ) {

        return "";

    }


    return reviewDate.toLocaleDateString(
        "en-IN",
        {
            day: "2-digit",
            month: "short",
            year: "numeric"
        }
    );

}


/* =========================================================
   ESCAPE HTML
========================================================= */

function escapeReviewHTML(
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

function showReviewToast(
    message
) {

    if (
        typeof showToast ===
        "function"
    ) {

        showToast(message);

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

        const productId =
            new URLSearchParams(
                window.location.search
            ).get("id");


        if (productId) {

            renderProductReviews(
                productId
            );

        }

    }
);