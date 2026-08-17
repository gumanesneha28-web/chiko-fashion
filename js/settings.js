/* =========================================================
   LUMIÉ / CHIKO FASHION
   SETTINGS JAVASCRIPT
========================================================= */

"use strict";


/* =========================================================
   DEFAULT SETTINGS
========================================================= */

const DEFAULT_SETTINGS = {

    notifications: true,

    orderUpdates: true,

    promotionalEmails: true,

    darkMode: false

};


/* =========================================================
   GET SETTINGS
========================================================= */

function getUserSettings() {

    try {

        const saved =
            JSON.parse(
                localStorage.getItem(
                    "lumie-settings"
                )
            );


        return {
            ...DEFAULT_SETTINGS,
            ...(saved || {})
        };

    } catch (error) {

        console.error(
            "Unable to load settings:",
            error
        );

        return {
            ...DEFAULT_SETTINGS
        };

    }

}


/* =========================================================
   SAVE SETTINGS
========================================================= */

function saveUserSettings(
    settings
) {

    localStorage.setItem(
        "lumie-settings",
        JSON.stringify(
            settings
        )
    );

}


/* =========================================================
   GET SETTING
========================================================= */

function getSetting(
    key
) {

    const settings =
        getUserSettings();


    return settings[key];

}


/* =========================================================
   UPDATE SETTING
========================================================= */

function updateSetting(
    key,
    value
) {

    const settings =
        getUserSettings();


    settings[key] =
        value;


    saveUserSettings(
        settings
    );


    applySettings();


    showSettingsToast(
        "Settings updated."
    );

}


/* =========================================================
   TOGGLE SETTING
========================================================= */

function toggleSetting(
    key
) {

    const currentValue =
        getSetting(key);


    updateSetting(
        key,
        !currentValue
    );

}


/* =========================================================
   APPLY SETTINGS
========================================================= */

function applySettings() {

    const settings =
        getUserSettings();


    /* Notifications */

    document
        .querySelectorAll(
            "[data-setting='notifications']"
        )
        .forEach(
            element => {

                element.checked =
                    Boolean(
                        settings.notifications
                    );

            }
        );


    /* Order updates */

    document
        .querySelectorAll(
            "[data-setting='orderUpdates']"
        )
        .forEach(
            element => {

                element.checked =
                    Boolean(
                        settings.orderUpdates
                    );

            }
        );


    /* Promotional emails */

    document
        .querySelectorAll(
            "[data-setting='promotionalEmails']"
        )
        .forEach(
            element => {

                element.checked =
                    Boolean(
                        settings.promotionalEmails
                    );

            }
        );


    /* Dark mode */

    document
        .querySelectorAll(
            "[data-setting='darkMode']"
        )
        .forEach(
            element => {

                element.checked =
                    Boolean(
                        settings.darkMode
                    );

            }
        );


    document.documentElement.classList.toggle(
        "dark",
        Boolean(
            settings.darkMode
        )
    );

}


/* =========================================================
   HANDLE SETTING CHANGE
========================================================= */

function handleSettingChange(
    element
) {

    if (!element) {

        return;

    }


    const key =
        element.dataset.setting;


    if (!key) {

        return;

    }


    updateSetting(
        key,
        element.checked
    );

}


/* =========================================================
   RESET SETTINGS
========================================================= */

function resetSettings() {

    saveUserSettings({
        ...DEFAULT_SETTINGS
    });


    applySettings();


    showSettingsToast(
        "Settings restored to default."
    );

}


/* =========================================================
   SAVE SETTINGS FORM
========================================================= */

function saveSettingsForm(
    event
) {

    if (event) {

        event.preventDefault();

    }


    const settings = {

        notifications:
            getCheckboxValue(
                "notifications"
            ),

        orderUpdates:
            getCheckboxValue(
                "orderUpdates"
            ),

        promotionalEmails:
            getCheckboxValue(
                "promotionalEmails"
            ),

        darkMode:
            getCheckboxValue(
                "darkMode"
            )

    };


    saveUserSettings(
        settings
    );


    applySettings();


    showSettingsToast(
        "Your preferences have been saved ✨"
    );

}


/* =========================================================
   GET CHECKBOX VALUE
========================================================= */

function getCheckboxValue(
    key
) {

    const element =
        document.querySelector(
            `[data-setting="${key}"]`
        );


    if (!element) {

        return Boolean(
            getSetting(key)
        );

    }


    return element.checked;

}


/* =========================================================
   DARK MODE
========================================================= */

function toggleDarkMode() {

    toggleSetting(
        "darkMode"
    );

}


/* =========================================================
   TOAST
========================================================= */

function showSettingsToast(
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


    console.log(
        message
    );

}


/* =========================================================
   INITIALIZE
========================================================= */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        applySettings();


        document
            .querySelectorAll(
                "[data-setting]"
            )
            .forEach(
                element => {

                    element.addEventListener(
                        "change",
                        () => {

                            handleSettingChange(
                                element
                            );

                        }
                    );

                }
            );

    }
);