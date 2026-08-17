/* =========================================================
   LUMIÉ / CHIKO FASHION
   NOTIFICATIONS JAVASCRIPT
========================================================= */

"use strict";


/* =========================================================
   GET NOTIFICATIONS
========================================================= */

function getNotifications() {

    try {

        return JSON.parse(
            localStorage.getItem(
                "lumie-notifications"
            )
        ) || [];

    } catch (error) {

        console.error(
            "Unable to load notifications:",
            error
        );

        return [];

    }

}


/* =========================================================
   SAVE NOTIFICATIONS
========================================================= */

function saveNotifications(
    notifications
) {

    localStorage.setItem(
        "lumie-notifications",
        JSON.stringify(
            notifications
        )
    );

}


/* =========================================================
   ADD NOTIFICATION
========================================================= */

function addNotification(
    title,
    message,
    type = "info"
) {

    const notifications =
        getNotifications();


    notifications.unshift({

        id:
            "NOTIF-" +
            Date.now(),

        title,

        message,

        type,

        read: false,

        date:
            new Date().toISOString()

    });


    saveNotifications(
        notifications
    );


    updateNotificationCount();

}


/* =========================================================
   MARK AS READ
========================================================= */

function markNotificationRead(
    notificationId
) {

    const notifications =
        getNotifications();


    const notification =
        notifications.find(
            item =>
                String(item.id) ===
                String(notificationId)
        );


    if (!notification) {

        return;

    }


    notification.read =
        true;


    saveNotifications(
        notifications
    );


    renderNotifications();

    updateNotificationCount();

}


/* =========================================================
   MARK ALL AS READ
========================================================= */

function markAllNotificationsRead() {

    const notifications =
        getNotifications();


    notifications.forEach(
        notification => {

            notification.read =
                true;

        }
    );


    saveNotifications(
        notifications
    );


    renderNotifications();

    updateNotificationCount();

}


/* =========================================================
   DELETE NOTIFICATION
========================================================= */

function deleteNotification(
    notificationId
) {

    let notifications =
        getNotifications();


    notifications =
        notifications.filter(
            notification =>
                String(notification.id) !==
                String(notificationId)
        );


    saveNotifications(
        notifications
    );


    renderNotifications();

    updateNotificationCount();

}


/* =========================================================
   CLEAR NOTIFICATIONS
========================================================= */

function clearNotifications() {

    localStorage.removeItem(
        "lumie-notifications"
    );


    renderNotifications();

    updateNotificationCount();

}


/* =========================================================
   RENDER NOTIFICATIONS
========================================================= */

function renderNotifications() {

    const container =
        document.getElementById(
            "notificationsContainer"
        );


    if (!container) {

        return;

    }


    const notifications =
        getNotifications();


    const emptyState =
        document.getElementById(
            "emptyNotifications"
        );


    if (notifications.length === 0) {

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


    notifications.forEach(
        notification => {

            const item =
                document.createElement(
                    "article"
                );


            item.className =
                notification.read
                    ? "p-5 rounded-2xl border border-black/5 bg-white"
                    : "p-5 rounded-2xl border border-black/10 bg-gray-50";


            item.innerHTML = `

                <div
                    class="flex items-start gap-4"
                >

                    <div
                        class="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center shrink-0"
                    >
                        ${
                            notification.type === "success"
                                ? "✓"
                                : notification.type === "warning"
                                    ? "!"
                                    : "✦"
                        }
                    </div>


                    <div class="flex-1">

                        <div
                            class="flex items-start justify-between gap-4"
                        >

                            <div>

                                <h3
                                    class="font-semibold"
                                >
                                    ${escapeNotificationHTML(
                                        notification.title
                                    )}
                                </h3>


                                <p
                                    class="text-sm text-gray-500 mt-1"
                                >
                                    ${formatNotificationDate(
                                        notification.date
                                    )}
                                </p>

                            </div>


                            ${
                                !notification.read
                                    ? `
                                        <span
                                            class="w-2.5 h-2.5 rounded-full bg-black shrink-0 mt-2"
                                        ></span>
                                      `
                                    : ""
                            }

                        </div>


                        <p
                            class="text-sm text-gray-600 mt-3 leading-relaxed"
                        >
                            ${escapeNotificationHTML(
                                notification.message
                            )}
                        </p>


                        <div
                            class="flex gap-4 mt-4"
                        >

                            ${
                                !notification.read
                                    ? `
                                        <button
                                            type="button"
                                            onclick="markNotificationRead('${notification.id}')"
                                            class="text-sm font-semibold underline underline-offset-4"
                                        >
                                            Mark as read
                                        </button>
                                      `
                                    : ""
                            }


                            <button
                                type="button"
                                onclick="deleteNotification('${notification.id}')"
                                class="text-sm text-red-500 hover:underline"
                            >
                                Delete
                            </button>

                        </div>

                    </div>

                </div>

            `;


            container.appendChild(
                item
            );

        }
    );

}


/* =========================================================
   UPDATE NOTIFICATION COUNT
========================================================= */

function updateNotificationCount() {

    const notifications =
        getNotifications();


    const unreadCount =
        notifications.filter(
            notification =>
                !notification.read
        ).length;


    document
        .querySelectorAll(
            "[data-notification-count]"
        )
        .forEach(
            element => {

                element.textContent =
                    unreadCount;

                element.classList.toggle(
                    "hidden",
                    unreadCount === 0
                );

            }
        );

}


/* =========================================================
   DATE FORMAT
========================================================= */

function formatNotificationDate(
    date
) {

    const notificationDate =
        new Date(date);


    if (
        Number.isNaN(
            notificationDate.getTime()
        )
    ) {

        return "";

    }


    return notificationDate.toLocaleDateString(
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

function escapeNotificationHTML(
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

function showNotificationToast(
    message
) {

    if (
        typeof showToast ===
        "function"
    ) {

        showToast(message);

    } else {

        console.log(message);

    }

}


/* =========================================================
   INITIALIZE
========================================================= */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        renderNotifications();

        updateNotificationCount();

    }
);