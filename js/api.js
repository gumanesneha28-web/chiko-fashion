/* =========================================================
   LUMIÉ / CHIKO FASHION
   API / DATA HELPER JAVASCRIPT
========================================================= */

"use strict";


/* =========================================================
   API CONFIGURATION
========================================================= */

const API_CONFIG = {

    baseURL:
        localStorage.getItem(
            "lumie-api-url"
        ) || "",

    timeout:
        10000

};


/* =========================================================
   SET API URL
========================================================= */

function setAPIBaseURL(
    url
) {

    API_CONFIG.baseURL =
        String(url || "")
            .replace(/\/+$/, "");


    localStorage.setItem(
        "lumie-api-url",
        API_CONFIG.baseURL
    );

}


/* =========================================================
   BUILD API URL
========================================================= */

function buildAPIURL(
    endpoint
) {

    const path =
        String(endpoint || "");


    if (!API_CONFIG.baseURL) {

        return path;

    }


    return (
        API_CONFIG.baseURL +
        "/" +
        path.replace(/^\/+/, "")
    );

}


/* =========================================================
   API REQUEST
========================================================= */

async function apiRequest(
    endpoint,
    options = {}
) {

    const controller =
        new AbortController();


    const timeout =
        setTimeout(
            () => {

                controller.abort();

            },
            API_CONFIG.timeout
        );


    try {

        const headers = {

            "Content-Type":
                "application/json",

            ...(options.headers || {})

        };


        const response =
            await fetch(
                buildAPIURL(
                    endpoint
                ),
                {

                    ...options,

                    headers,

                    signal:
                        controller.signal

                }
            );


        const contentType =
            response.headers.get(
                "content-type"
            ) || "";


        let data;


        if (
            contentType.includes(
                "application/json"
            )
        ) {

            data =
                await response.json();

        } else {

            data =
                await response.text();

        }


        if (!response.ok) {

            throw new Error(
                data?.message ||
                `Request failed: ${response.status}`
            );

        }


        return data;

    } catch (error) {

        if (
            error.name ===
            "AbortError"
        ) {

            throw new Error(
                "Request timed out. Please try again."
            );

        }


        throw error;

    } finally {

        clearTimeout(
            timeout
        );

    }

}


/* =========================================================
   GET REQUEST
========================================================= */

async function apiGet(
    endpoint,
    options = {}
) {

    return apiRequest(
        endpoint,
        {

            ...options,

            method:
                "GET"

        }
    );

}


/* =========================================================
   POST REQUEST
========================================================= */

async function apiPost(
    endpoint,
    body = {},
    options = {}
) {

    return apiRequest(
        endpoint,
        {

            ...options,

            method:
                "POST",

            body:
                JSON.stringify(
                    body
                )

        }
    );

}


/* =========================================================
   PUT REQUEST
========================================================= */

async function apiPut(
    endpoint,
    body = {},
    options = {}
) {

    return apiRequest(
        endpoint,
        {

            ...options,

            method:
                "PUT",

            body:
                JSON.stringify(
                    body
                )

        }
    );

}


/* =========================================================
   DELETE REQUEST
========================================================= */

async function apiDelete(
    endpoint,
    options = {}
) {

    return apiRequest(
        endpoint,
        {

            ...options,

            method:
                "DELETE"

        }
    );

}


/* =========================================================
   API ERROR HANDLER
========================================================= */

function handleAPIError(
    error,
    fallbackMessage =
        "Something went wrong. Please try again."
) {

    console.error(
        "API Error:",
        error
    );


    const message =
        error?.message ||
        fallbackMessage;


    if (
        typeof showErrorToast ===
        "function"
    ) {

        showErrorToast(
            message
        );

    }


    return message;

}


/* =========================================================
   CHECK API AVAILABILITY
========================================================= */

async function checkAPIStatus() {

    if (!API_CONFIG.baseURL) {

        return false;

    }


    try {

        await apiGet(
            "/"
        );


        return true;

    } catch (error) {

        return false;

    }

}


/* =========================================================
   INITIALIZE
========================================================= */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        console.log(
            "Lumié API helper loaded."
        );

    }
);