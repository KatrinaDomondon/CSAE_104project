
import { notices } from "./notices.js";

/* LOGIN CHECK */

const campusDashboard = document.getElementById("campusDashboard");

if (localStorage.getItem("lnhs-logged-in") !== "enabled") {
    window.location.href = "./splash.html";
} else {
    campusDashboard.hidden = false;
}

/* CURRENT USER */

function getCurrentUser() {
    try {
        return JSON.parse(localStorage.getItem("lnhs-current-user")) || {};
    } catch {
        return {};
    }
}

const currentUser = getCurrentUser();

function getUserName() {
    return currentUser.fullName ||
        currentUser.name ||
        currentUser.username ||
        "LNHS Student";
}

function getUserEmail() {
    return currentUser.email || "No email available";
}

function getProfileStorageKey() {
    const identifier = getUserEmail() !== "No email available"
        ? getUserEmail()
        : getUserName();

    return "lnhs-profile-" + identifier;
}

/* ELEMENTS */

const sections = document.querySelectorAll("[data-section]");
const menuLinks = document.querySelectorAll(".menu-link");

const noticeList = document.getElementById("noticeList");
const activityList = document.getElementById("activityList");
const reminderList = document.getElementById("reminderList");

const globalSearch = document.getElementById("globalSearch");
const searchResultMessage = document.getElementById("searchResultMessage");

const notificationDropdown = document.getElementById("notificationDropdown");

/* SAFE TEXT */

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, character => {
        const replacements = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        };

        return replacements[character];
    });
}

/* SECTION NAVIGATION */

function closeDropdowns() {
    notificationDropdown.hidden = true;
}

function showSection(viewName) {
    sections.forEach(section => {
        section.hidden = section.dataset.section !== viewName;
    });

    menuLinks.forEach(link => {
        link.classList.toggle("active", link.dataset.view === viewName);
    });

    closeDropdowns();
    window.scrollTo({ top: 0, behavior: "smooth" });
}

menuLinks.forEach(link => {
    link.addEventListener("click", () => {
        showSection(link.dataset.view);
    });
});

/* NOTICE CARDS */

function createNoticeCard(notice) {
    const card = document.createElement("article");
    card.className = "notice-card";

    card.innerHTML = `
        <h3>${escapeHTML(notice.title)}</h3>
        <p class="notice-meta">
            ${escapeHTML(notice.category)} | ${escapeHTML(notice.date)}
        </p>
        <p>${escapeHTML(notice.description)}</p>
    `;

    return card;
}

function displayNotices(items, container) {
    container.innerHTML = "";

    if (!items.length) {
        container.innerHTML = `
            <div class="empty-message">No notices found.</div>
        `;
        return;
    }

    items.forEach(notice => {
        container.appendChild(createNoticeCard(notice));
    });
}

/* ACTIVITIES AND REMINDERS */

function getNoticesByCategory(category) {
    return notices.filter(notice =>
        String(notice.category || "").trim().toLowerCase() === category
    );
}

function displayActivities() {
    displayNotices(getNoticesByCategory("activities"), activityList);
}

function displayReminders() {
    displayNotices(getNoticesByCategory("reminders"), reminderList);
}

/* DASHBOARD TOTALS */

document.getElementById("totalNotices").textContent = notices.length;

document.getElementById("totalActivities").textContent =
    getNoticesByCategory("activities").length;

document.getElementById("totalReminders").textContent =
    getNoticesByCategory("reminders").length;

/* LOAD NOTICES */

displayNotices(notices, noticeList);
displayActivities();
displayReminders();

/* GLOBAL SEARCH */

globalSearch.addEventListener("input", () => {
    const searchText = globalSearch.value.trim().toLowerCase();

    showSection("notices");

    if (!searchText) {
        searchResultMessage.hidden = true;
        displayNotices(notices, noticeList);
        return;
    }

    const results = notices.filter(notice => {
        const searchableText = [
            notice.title,
            notice.category,
            notice.description,
            notice.date
        ].join(" ").toLowerCase();

        return searchableText.includes(searchText);
    });

    searchResultMessage.hidden = false;
    searchResultMessage.textContent =
        `Search results for "${searchText}": ${results.length} found.`;

    displayNotices(results, noticeList);
});

/* EXPLORE NOTICES */

document.getElementById("exploreBtn").addEventListener("click", () => {
    globalSearch.value = "";
    searchResultMessage.hidden = true;
    displayNotices(notices, noticeList);
    showSection("notices");
});

/* NOTIFICATIONS */

const notificationBtn = document.getElementById("notificationBtn");
const notificationList = document.getElementById("notificationList");

function loadNotifications() {
    notificationList.innerHTML = "";

    const latestNotices = [...notices].slice(-5).reverse();

    if (!latestNotices.length) {
        notificationList.innerHTML = `
            <p class="empty-message">No notifications available.</p>
        `;
        return;
    }

    latestNotices.forEach(notice => {
        const button = document.createElement("button");

        button.type = "button";
        button.className = "notification-item";

        button.innerHTML = `
            <strong>${escapeHTML(notice.title)}</strong>
            <small>${escapeHTML(notice.date)}</small>
        `;

        button.addEventListener("click", () => {
            globalSearch.value = "";
            searchResultMessage.hidden = true;
            displayNotices(notices, noticeList);
            showSection("notices");
        });

        notificationList.appendChild(button);
    });
}

loadNotifications();

notificationBtn.addEventListener("click", () => {
    const willOpen = notificationDropdown.hidden;

    closeDropdowns();
    notificationDropdown.hidden = !willOpen;
});

/* CLOSE DROPDOWNS WHEN CLICKING OUTSIDE */

document.addEventListener("click", event => {
    if (!event.target.closest(".dropdown-wrapper")) {
        closeDropdowns();
    }
});

/* PROFILE INFORMATION */

const profileName = document.getElementById("profileName");
const profileEmail = document.getElementById("profileEmail");

const profilePicture = document.getElementById("profilePicture");
const profileEmoji = document.getElementById("profileEmoji");
const profileUpload = document.getElementById("profileUpload");

const settingsName = document.getElementById("settingsName");
const settingsEmail = document.getElementById("settingsEmail");

let savedProfile = {};

try {
    savedProfile = JSON.parse(
        localStorage.getItem(getProfileStorageKey())
    ) || {};
} catch {
    savedProfile = {};
}

function updateProfileDisplay() {
    const name = savedProfile.name || getUserName();
    const email = getUserEmail();
    const avatar = savedProfile.avatar || "👤";

    profileName.textContent = name;
    profileEmail.textContent = email;

    settingsName.value = name;
    settingsEmail.value = email;

    if (savedProfile.photo) {
        profilePicture.src = savedProfile.photo;
        profilePicture.hidden = false;
        profileEmoji.hidden = true;
    } else {
        profilePicture.hidden = true;
        profileEmoji.hidden = false;
        profileEmoji.textContent = avatar;
    }
}

function saveProfile() {
    try {
        localStorage.setItem(
            getProfileStorageKey(),
            JSON.stringify(savedProfile)
        );

        updateProfileDisplay();
    } catch {
        alert("Unable to save this profile image. Please choose a smaller image.");
    }
}

updateProfileDisplay();

/* EMOJI AVATAR CHOICES */

document.querySelectorAll(".avatar-choice").forEach(button => {
    button.addEventListener("click", () => {
        savedProfile.avatar = button.dataset.avatar;
        savedProfile.photo = "";
        saveProfile();
    });
});

/* PROFILE PHOTO UPLOAD */

profileUpload.addEventListener("change", event => {
    const file = event.target.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
        alert("Please select an image file.");
        profileUpload.value = "";
        return;
    }

    if (file.size > 500 * 1024) {
        alert("Please choose an image smaller than 500 KB.");
        profileUpload.value = "";
        return;
    }

    const reader = new FileReader();

    reader.onload = () => {
        savedProfile.photo = reader.result;
        saveProfile();
        profileUpload.value = "";
    };

    reader.onerror = () => {
        alert("Unable to load this image. Please try again.");
        profileUpload.value = "";
    };

    reader.readAsDataURL(file);
});

/* SETTINGS BUTTON */

document.getElementById("settingsProfileBtn").addEventListener("click", () => {
    showSection("profile");
});

/* CALENDAR */

const calendarMonth = document.getElementById("calendarMonth");
const calendarDays = document.getElementById("calendarDays");
const selectedDateTitle = document.getElementById("selectedDateTitle");
const selectedDateEvents = document.getElementById("selectedDateEvents");
const upcomingNotices = document.getElementById("upcomingNotices");

/* GET ACTUAL DEVICE DATE */

function getToday() {
    const date = new Date();

    date.setHours(0, 0, 0, 0);

    return date;
}

let today = getToday();

let calendarDate = new Date(
    today.getFullYear(),
    today.getMonth(),
    1
);

let selectedDate = new Date(today);

/* READ NOTICE DATES */

/* Exact dates: December 8, 2026 */

function parseNoticeDate(dateText) {
    if (!dateText) return null;

    const text = String(dateText).trim();

    // Do not treat month-only dates as January 1, etc.
    if (/^[A-Za-z]+\s+\d{4}$/.test(text)) {
        return null;
    }

    // Handle ISO dates
    const isoMatch = text.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);

    if (isoMatch) {
        const year = Number(isoMatch[1]);
        const month = Number(isoMatch[2]) - 1;
        const day = Number(isoMatch[3]);

        const date = new Date(year, month, day);

        if (
            date.getFullYear() !== year ||
            date.getMonth() !== month ||
            date.getDate() !== day
        ) {
            return null;
        }

        return date;
    }

    const parsed = new Date(text);

    if (Number.isNaN(parsed.getTime())) {
        return null;
    }

    return new Date(
        parsed.getFullYear(),
        parsed.getMonth(),
        parsed.getDate()
    );
}

/* Month-only dates: January 2027 */

function parseNoticeMonth(dateText) {
    if (!dateText) return null;

    const match = String(dateText)
        .trim()
        .match(/^([A-Za-z]+)\s+(\d{4})$/);

    if (!match) return null;

    const parsed = new Date(`${match[1]} 1, ${match[2]}`);

    if (Number.isNaN(parsed.getTime())) {
        return null;
    }

    return new Date(
        parsed.getFullYear(),
        parsed.getMonth(),
        1
    );
}

/* DATE COMPARISON */

function sameDate(first, second) {
    return first.getFullYear() === second.getFullYear() &&
        first.getMonth() === second.getMonth() &&
        first.getDate() === second.getDate();
}

function formatDate(date) {
    return date.toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric"
    });
}

/* GET NOTICES FOR A CALENDAR DATE */

function getEventsForDate(date) {
    return notices.filter(notice => {
        const noticeDate = parseNoticeDate(notice.date);
        const noticeMonth = parseNoticeMonth(notice.date);

        // Exact-date notices
        if (noticeDate && sameDate(noticeDate, date)) {
            return true;
        }

        // Month-long notices
        if (
            noticeMonth &&
            noticeMonth.getFullYear() === date.getFullYear() &&
            noticeMonth.getMonth() === date.getMonth()
        ) {
            return true;
        }

        return false;
    });
}

/* SHOW NOTICES FOR SELECTED DATE */

function showSelectedDateEvents(date) {
    selectedDate = new Date(
        date.getFullYear(),
        date.getMonth(),
        date.getDate()
    );

    selectedDateTitle.textContent =
        formatDate(selectedDate) + " Notices";

    const events = getEventsForDate(selectedDate);

    selectedDateEvents.innerHTML = "";

    if (events.length === 0) {
        selectedDateEvents.innerHTML = `
            <p class="empty-message">
                No campus notices or programs scheduled for this date.
            </p>
        `;
        return;
    }

    events.forEach(notice => {
        selectedDateEvents.appendChild(createNoticeCard(notice));
    });
}

/* DISPLAY CALENDAR DAYS */

function renderCalendar() {
    const year = calendarDate.getFullYear();
    const month = calendarDate.getMonth();

    calendarMonth.textContent = calendarDate.toLocaleDateString("en-US", {
        month: "long",
        year: "numeric"
    });

    calendarDays.innerHTML = "";

    // Find the weekday of the first day of the month
    const firstDay = new Date(year, month, 1).getDay();

    // Get the total number of days in the month
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    // Empty spaces before the first day
    for (let i = 0; i < firstDay; i++) {
        const emptyDay = document.createElement("div");

        emptyDay.className = "calendar-day empty";

        calendarDays.appendChild(emptyDay);
    }

    // Display all dates
    for (let day = 1; day <= daysInMonth; day++) {
        const date = new Date(year, month, day);

        const button = document.createElement("button");

        button.type = "button";
        button.className = "calendar-day";
        button.textContent = day;

        const dayEvents = getEventsForDate(date);

        // Highlight today's date
        if (sameDate(date, today)) {
            button.classList.add("today");
        }

        // Highlight selected date
        if (sameDate(date, selectedDate)) {
            button.classList.add("selected");
        }

        // Highlight dates with campus notices
        if (dayEvents.length > 0) {
            button.classList.add("has-event");
        }

        const labels = [];

        if (sameDate(date, today)) {
            labels.push("Today");
        }

        if (dayEvents.length > 0) {
            labels.push("Has campus notices or events");
        }

        button.title = labels.join(" - ");

        // Display notices when a date is clicked
        button.addEventListener("click", () => {
            showSelectedDateEvents(date);
            renderCalendar();
        });

        calendarDays.appendChild(button);
    }
}

/* UPCOMING PROGRAMS AND OTHER NOTICES */

function displayUpcomingNotices() {
    upcomingNotices.innerHTML = "";

    const upcoming = notices
        .map(notice => ({
            ...notice,
            parsedDate: parseNoticeDate(notice.date),
            parsedMonth: parseNoticeMonth(notice.date)
        }))
        .filter(notice => {
            if (notice.parsedDate) {
                return notice.parsedDate >= today;
            }

            if (notice.parsedMonth) {
                const monthEnd = new Date(
                    notice.parsedMonth.getFullYear(),
                    notice.parsedMonth.getMonth() + 1,
                    0
                );

                return monthEnd >= today;
            }

            return false;
        })
        .sort((a, b) => {
            const dateA = a.parsedDate || a.parsedMonth;
            const dateB = b.parsedDate || b.parsedMonth;

            return dateA - dateB;
        });

    if (upcoming.length === 0) {
        upcomingNotices.innerHTML = `
            <p class="empty-message">
                There are no upcoming programs or notices at the moment.
            </p>
        `;
        return;
    }

    upcoming.forEach(notice => {
        const item = document.createElement("div");

        item.className = "upcoming-notice";

        const isMonthNotice = !notice.parsedDate;
        const displayDate = notice.parsedDate || notice.parsedMonth;

        item.innerHTML = `
            <div class="upcoming-date">
                <strong>${escapeHTML(
                    displayDate.toLocaleDateString("en-US", {
                        month: "short"
                    })
                )}</strong>

                <span>${isMonthNotice
                    ? displayDate.getFullYear()
                    : displayDate.getDate()
                }</span>
            </div>

            <div class="upcoming-details">
                <h4>${escapeHTML(notice.title)}</h4>

                <p>${escapeHTML(notice.category)}</p>

                <small>${isMonthNotice
                    ? escapeHTML(notice.date) + " (Month-long notice)"
                    : escapeHTML(formatDate(displayDate))
                }</small>

                <p>${escapeHTML(notice.description)}</p>
            </div>
        `;

        item.addEventListener("click", () => {
            calendarDate = new Date(
                displayDate.getFullYear(),
                displayDate.getMonth(),
                1
            );

            const selectedNoticeDate = notice.parsedDate || displayDate;

            showSelectedDateEvents(selectedNoticeDate);
            renderCalendar();

            document.querySelector('[data-view="calendar"]').click();
        });

        upcomingNotices.appendChild(item);
    });
}

/* CALENDAR MONTH NAVIGATION */

document.getElementById("prevMonth").addEventListener("click", () => {
    calendarDate = new Date(
        calendarDate.getFullYear(),
        calendarDate.getMonth() - 1,
        1
    );

    renderCalendar();
});

document.getElementById("nextMonth").addEventListener("click", () => {
    calendarDate = new Date(
        calendarDate.getFullYear(),
        calendarDate.getMonth() + 1,
        1
    );

    renderCalendar();
});

/* UPDATE DATE WHEN THE DAY CHANGES */

function refreshCalendarDate() {
    const newToday = getToday();

    if (!sameDate(newToday, today)) {
        const oldToday = new Date(today);

        const wasViewingCurrentMonth =
            calendarDate.getFullYear() === oldToday.getFullYear() &&
            calendarDate.getMonth() === oldToday.getMonth();

        const wasSelectedToday = sameDate(selectedDate, oldToday);

        today = newToday;

        // Follow the new month if the calendar was showing today's month
        if (wasViewingCurrentMonth) {
            calendarDate = new Date(
                today.getFullYear(),
                today.getMonth(),
                1
            );
        }

        // Update the selected date if it was previously today
        if (wasSelectedToday) {
            selectedDate = new Date(today);
            showSelectedDateEvents(today);
        }

        renderCalendar();
        displayUpcomingNotices();
    }
}

// Update when the student returns to the page
document.addEventListener("visibilitychange", () => {
    if (!document.hidden) {
        refreshCalendarDate();
    }
});

// Also update when the browser window becomes active
window.addEventListener("focus", refreshCalendarDate);

/* INITIALIZE CALENDAR */

renderCalendar();
showSelectedDateEvents(today);
displayUpcomingNotices();


/* DARK MODE AND LIGHT MODE */

const campusDarkModeBtn = document.getElementById("campusDarkModeBtn");

function applyDarkMode() {
    const isDark = localStorage.getItem("lnhs-dark-mode") === "enabled";

    document.body.classList.toggle("dark-mode", isDark);

    if (campusDarkModeBtn) {
        campusDarkModeBtn.textContent = isDark
            ? "☀️ Light Mode"
            : "🌙 Dark Mode";
    }
}

// Load the saved theme
applyDarkMode();

// Button click
if (campusDarkModeBtn) {
    campusDarkModeBtn.addEventListener("click", function() {
        const isDark = document.body.classList.contains("dark-mode");

        localStorage.setItem(
            "lnhs-dark-mode",
            isDark ? "disabled" : "enabled"
        );

        applyDarkMode();
    });
}


/* LOGOUT */

const profileMenuBtn = document.getElementById("profileMenuBtn");

profileMenuBtn.addEventListener("click", () => {
    const confirmLogout = confirm("Are you sure you want to log out?");

    if (!confirmLogout) return;

    localStorage.removeItem("lnhs-logged-in");
    localStorage.removeItem("lnhs-current-user");

    window.location.href = "./splash.html";
});

/* INITIAL PAGE */

showSection("overview");

/* JAVASCRIPT PRACTICE */

console.log("Welcome to LNHS Campus Notices Board!");
console.log("All Notices:", notices);

const activityNotices = notices.filter(notice =>
    String(notice.category || "").trim().toLowerCase() === "activities"
);

console.log("Activity Notices:", activityNotices);

const totalNoticeCount = notices.reduce(
    total => total + 1,
    0
);

console.log("Total Notices:", totalNoticeCount);
