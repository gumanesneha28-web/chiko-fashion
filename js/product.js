/* =========================================================
   LUMIÉ / CHIKO FASHION
   PRODUCT DATA
========================================================= */

"use strict";


const products = [

    /* =====================================================
       FASHION
    ===================================================== */

    {
        id: "fashion-001",
        name: "Satin Slip Dress",
        category: "Fashion",
        subcategory: "Dresses",
        price: 2499,
        oldPrice: 3299,
        image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=800&q=80",
        rating: 4.8,
        reviews: 124,
        description:
            "A sophisticated satin slip dress designed for effortless elegance."
    },

    {
        id: "fashion-002",
        name: "Classic Oversized Blazer",
        category: "Fashion",
        subcategory: "Blazers",
        price: 3499,
        oldPrice: 4499,
        image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=800&q=80",
        rating: 4.7,
        reviews: 98,
        description:
            "A timeless oversized blazer that elevates everyday outfits."
    },

    {
        id: "fashion-003",
        name: "Minimal Knit Top",
        category: "Fashion",
        subcategory: "Tops",
        price: 1299,
        oldPrice: 1699,
        image: "https://images.unsplash.com/photo-1564257577054-3e7d7e9b2c8a?auto=format&fit=crop&w=800&q=80",
        rating: 4.6,
        reviews: 76,
        description:
            "A soft minimal knit top perfect for everyday styling."
    },

    {
        id: "fashion-004",
        name: "Pleated Wide-Leg Trousers",
        category: "Fashion",
        subcategory: "Trousers",
        price: 2199,
        oldPrice: 2799,
        image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=800&q=80",
        rating: 4.7,
        reviews: 87,
        description:
            "Elegant wide-leg trousers with a flattering pleated silhouette."
    },

    {
        id: "fashion-005",
        name: "Linen Co-Ord Set",
        category: "Fashion",
        subcategory: "Co-ords",
        price: 2899,
        oldPrice: 3699,
        image: "https://images.unsplash.com/photo-1618932260643-eee4a2f652a6?auto=format&fit=crop&w=800&q=80",
        rating: 4.8,
        reviews: 112,
        description:
            "A relaxed linen co-ord set made for effortless summer styling."
    },

    {
        id: "fashion-006",
        name: "Soft Everyday Cardigan",
        category: "Fashion",
        subcategory: "Knitwear",
        price: 1899,
        oldPrice: 2399,
        image: "https://images.unsplash.com/photo-1608234807905-4466023792f5?auto=format&fit=crop&w=800&q=80",
        rating: 4.5,
        reviews: 64,
        description:
            "A comfortable cardigan with a clean and elegant finish."
    },


    /* =====================================================
       BEAUTY
    ===================================================== */

    {
        id: "beauty-001",
        name: "Dewy Glow Serum",
        category: "Beauty",
        subcategory: "Skincare",
        price: 1599,
        oldPrice: 1999,
        image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80",
        rating: 4.9,
        reviews: 231,
        description:
            "A lightweight serum designed to give skin a fresh, luminous glow."
    },

    {
        id: "beauty-002",
        name: "Hydrating Face Cream",
        category: "Beauty",
        subcategory: "Skincare",
        price: 1299,
        oldPrice: 1599,
        image: "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?auto=format&fit=crop&w=800&q=80",
        rating: 4.7,
        reviews: 154,
        description:
            "A nourishing daily moisturizer for soft and hydrated skin."
    },

    {
        id: "beauty-003",
        name: "Soft Matte Lip Tint",
        category: "Beauty",
        subcategory: "Makeup",
        price: 899,
        oldPrice: 1199,
        image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=800&q=80",
        rating: 4.8,
        reviews: 189,
        description:
            "A comfortable matte lip tint with buildable everyday color."
    },

    {
        id: "beauty-004",
        name: "Rose Facial Mist",
        category: "Beauty",
        subcategory: "Skincare",
        price: 749,
        oldPrice: 999,
        image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=800&q=80",
        rating: 4.6,
        reviews: 91,
        description:
            "A refreshing facial mist for an instant boost of hydration."
    },


    /* =====================================================
       ACCESSORIES
    ===================================================== */

    {
        id: "accessory-001",
        name: "Structured Mini Bag",
        category: "Accessories",
        subcategory: "Bags",
        price: 2299,
        oldPrice: 2999,
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=80",
        rating: 4.8,
        reviews: 143,
        description:
            "A structured mini bag with a polished and modern silhouette."
    },

    {
        id: "accessory-002",
        name: "Classic Gold Watch",
        category: "Accessories",
        subcategory: "Watches",
        price: 3199,
        oldPrice: 3999,
        image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=800&q=80",
        rating: 4.7,
        reviews: 118,
        description:
            "A refined gold-tone watch designed for timeless everyday wear."
    },

    {
        id: "accessory-003",
        name: "Minimal Hoop Earrings",
        category: "Accessories",
        subcategory: "Jewellery",
        price: 699,
        oldPrice: 999,
        image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80",
        rating: 4.9,
        reviews: 207,
        description:
            "Minimal hoops that add a polished finish to any outfit."
    },

    {
        id: "accessory-004",
        name: "Layered Pendant Necklace",
        category: "Accessories",
        subcategory: "Jewellery",
        price: 899,
        oldPrice: 1299,
        image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80",
        rating: 4.8,
        reviews: 164,
        description:
            "A delicate layered necklace with a modern feminine look."
    },


    /* =====================================================
       BEAUTY / LIFESTYLE
    ===================================================== */

    {
        id: "lifestyle-001",
        name: "Signature Floral Perfume",
        category: "Lifestyle",
        subcategory: "Fragrance",
        price: 2499,
        oldPrice: 3199,
        image: "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=800&q=80",
        rating: 4.9,
        reviews: 276,
        description:
            "A soft floral fragrance created for an elegant everyday signature."
    },

    {
        id: "lifestyle-002",
        name: "Aesthetic Travel Candle",
        category: "Lifestyle",
        subcategory: "Home",
        price: 999,
        oldPrice: 1299,
        image: "https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=800&q=80",
        rating: 4.6,
        reviews: 83,
        description:
            "A beautifully scented candle for calm and cozy spaces."
    },

    {
        id: "lifestyle-003",
        name: "Silk Sleep Mask",
        category: "Lifestyle",
        subcategory: "Self Care",
        price: 799,
        oldPrice: 1099,
        image: "https://images.unsplash.com/photo-1576073719676-aa95576db207?auto=format&fit=crop&w=800&q=80",
        rating: 4.7,
        reviews: 72,
        description:
            "A soft silk sleep mask designed for comfortable rest."
    },

    {
        id: "lifestyle-004",
        name: "Minimal Ceramic Mug",
        category: "Lifestyle",
        subcategory: "Home",
        price: 599,
        oldPrice: 799,
        image: "https://images.unsplash.com/photo-1514228742587-6b1558fcf93a?auto=format&fit=crop&w=800&q=80",
        rating: 4.5,
        reviews: 58,
        description:
            "A minimal ceramic mug that brings a beautiful touch to your daily routine."
    }

];


/* =========================================================
   FIND PRODUCT BY ID
========================================================= */

function getProductById(id) {

    return products.find(
        product =>
            String(product.id) ===
            String(id)
    );

}


/* =========================================================
   GET PRODUCTS BY CATEGORY
========================================================= */

function getProductsByCategory(category) {

    return products.filter(
        product =>
            product.category
                .toLowerCase() ===
            category.toLowerCase()
    );

}


/* =========================================================
   GET FEATURED PRODUCTS
========================================================= */

function getFeaturedProducts(limit = 8) {

    return products
        .slice(0, limit);

}


/* =========================================================
   GET BEST SELLERS
========================================================= */

function getBestSellers(limit = 8) {

    return [...products]
        .sort(
            (a, b) =>
                b.reviews - a.reviews
        )
        .slice(0, limit);

}


/* =========================================================
   GET TOP RATED
========================================================= */

function getTopRated(limit = 8) {

    return [...products]
        .sort(
            (a, b) =>
                b.rating - a.rating
        )
        .slice(0, limit);

}


/* =========================================================
   PRODUCT PRICE
========================================================= */

function productPrice(product) {

    if (!product) {

        return 0;

    }

    return Number(
        product.price
    ) || 0;

}


/* =========================================================
   DISCOUNT PERCENTAGE
========================================================= */

function getDiscountPercentage(product) {

    if (
        !product ||
        !product.oldPrice ||
        !product.price
    ) {

        return 0;

    }


    return Math.round(

        (
            (
                product.oldPrice -
                product.price
            ) /
            product.oldPrice
        ) * 100

    );

}