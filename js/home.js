/* =========================================================
   LUMIÉ / CHIKO FASHION
   HOME PAGE JAVASCRIPT
========================================================= */

"use strict";


/* =========================================================
   HERO SLIDER
========================================================= */

let currentHeroSlide = 0;
let heroSlides = [];


function initHeroSlider() {

    heroSlides =
        document.querySelectorAll(
            "[data-hero-slide]"
        );


    if (heroSlides.length <= 1) {
        return;
    }


    showHeroSlide(
        currentHeroSlide
    );


    setInterval(
        () => {

            currentHeroSlide =
                (
                    currentHeroSlide + 1
                ) %
                heroSlides.length;


            showHeroSlide(
                currentHeroSlide
            );

        },
        5000
    );

}


function showHeroSlide(index) {

    heroSlides.forEach(
        (slide, i) => {

            slide.classList.toggle(
                "hidden",
                i !== index
            );

        }
    );

}


function nextHeroSlide() {

    if (!heroSlides.length) {
        return;
    }


    currentHeroSlide =
        (
            currentHeroSlide + 1
        ) %
        heroSlides.length;


    showHeroSlide(
        currentHeroSlide
    );

}


function previousHeroSlide() {

    if (!heroSlides.length) {
        return;
    }


    currentHeroSlide =
        (
            currentHeroSlide -
            1 +
            heroSlides.length
        ) %
        heroSlides.length;


    showHeroSlide(
        currentHeroSlide
    );

}


/* =========================================================
   PRODUCT SECTION
========================================================= */

function renderHomeProducts() {

    const container =
        document.getElementById(
            "homeProducts"
        );


    if (!container) {
        return;
    }


    if (
        typeof products ===
        "undefined"
    ) {

        return;

    }


    const featuredProducts =
        products.slice(
            0,
            8
        );


    container.innerHTML = "";


    featuredProducts.forEach(
        product => {

            const card =
                document.createElement(
                    "article"
                );


            card.className =
                "group";


            card.innerHTML = `

                <a
                    href="product-details.html?id=${encodeURIComponent(product.id)}"
                    class="block"
                >

                    <div
                        class="aspect-[4/5] overflow-hidden rounded-3xl bg-gray-100"
                    >

                        <img
                            src="${product.image || ""}"
                            alt="${escapeHomeHTML(product.name || "Product")}"
                            loading="lazy"
                            class="w-full h-full object-cover transition duration-500 group-hover:scale-105"
                        >

                    </div>


                    <div class="pt-4">

                        <p
                            class="text-xs uppercase tracking-[2px] text-gray-400"
                        >
                            ${escapeHomeHTML(product.category || "")}
                        </p>


                        <h3
                            class="font-semibold mt-2"
                        >
                            ${escapeHomeHTML(product.name || "Product")}
                        </h3>


                        <p
                            class="font-medium mt-2"
                        >
                            ₹${Number(product.price || 0).toLocaleString("en-IN")}
                        </p>

                    </div>

                </a>

            `;


            container.appendChild(
                card
            );

        }
    );

}


/* =========================================================
   NEWSLETTER
========================================================= */

function subscribeNewsletter(event) {

    if (event) {
        event.preventDefault();
    }


    const input =
        document.getElementById(
            "newsletterEmail"
        );


    const email =
        input
            ? input.value.trim().toLowerCase()
            : "";


    if (!email) {

        showHomeToast(
            "Please enter your email."
        );

        return;

    }


    if (
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/
            .test(email)
    ) {

        showHomeToast(
            "Please enter a valid email address."
        );

        return;

    }


    let subscribers = [];


    try {

        subscribers =
            JSON.parse(
                localStorage.getItem(
                    "lumie-newsletter"
                )
            ) || [];

    } catch (error) {

        subscribers = [];

    }


    if (
        subscribers.includes(email)
    ) {

        showHomeToast(
            "You're already subscribed ✨"
        );

        return;

    }


    subscribers.push(
        email
    );


    localStorage.setItem(
        "lumie-newsletter",
        JSON.stringify(
            subscribers
        )
    );


    if (input) {
        input.value = "";
    }


    showHomeToast(
        "You're subscribed to Lumié ✨"
    );

}


/* =========================================================
   ESCAPE HTML
========================================================= */

function escapeHomeHTML(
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

function showHomeToast(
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

        console.log(
            message
        );

    }

}


/* =========================================================
   INITIALIZE
========================================================= */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        initHeroSlider();

        renderHomeProducts();

    }
);