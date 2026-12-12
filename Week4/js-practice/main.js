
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
        "Leonesians Profile";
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

const profileDropdown = document.getElementById("profileDropdown");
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
    profileDropdown.hidden = true;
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

/* PROFILE DROPDOWN */

const profileMenuBtn = document.getElementById("profileMenuBtn");

profileMenuBtn.addEventListener("click", () => {
    const willOpen = profileDropdown.hidden;

    closeDropdowns();
    profileDropdown.hidden = !willOpen;
});

document.querySelectorAll("[data-profile-view]").forEach(button => {
    button.addEventListener("click", () => {
        showSection(button.dataset.profileView);
    });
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
const headerProfileName = document.getElementById("headerProfileName");
const headerAvatar = document.getElementById("headerAvatar");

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

    headerProfileName.textContent = name;
    headerAvatar.textContent = avatar;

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

// Get today's date from the device.
const today = new Date();
today.setHours(0, 0, 0, 0);

// Start the calendar at the current month and year.
let calendarDate = new Date(
    today.getFullYear(),
    today.getMonth(),
    1
);

let selectedDate = new Date(today);

/* READ NOTICE DATES */

function parseNoticeDate(dateText) {
    if (!dateText) return null;

    const text = String(dateText).trim();

    // Handle YYYY-MM-DD without timezone shifting.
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

    // Handle readable dates such as Dec 8, 2026.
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

function getEventsForDate(date) {
    return notices.filter(notice => {
        const noticeDate = parseNoticeDate(notice.date);
        return noticeDate && sameDate(noticeDate, date);
    });
}

/* SHOW NOTICES FOR SELECTED DATE */

function showSelectedDateEvents(date) {
    selectedDate = new Date(
        date.getFullYear(),
        date.getMonth(),
        date.getDate()
    );

    selectedDateTitle.textContent = formatDate(selectedDate) + " Notices";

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

    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    // Empty spaces before the first day.
    for (let i = 0; i < firstDay; i++) {
        const emptyDay = document.createElement("div");
        emptyDay.className = "calendar-day empty";
        calendarDays.appendChild(emptyDay);
    }

    // Create the days of the current month.
    for (let day = 1; day <= daysInMonth; day++) {
        const date = new Date(year, month, day);
        const button = document.createElement("button");

        button.type = "button";
        button.className = "calendar-day";
        button.textContent = day;

        // Highlight today's date.
        if (sameDate(date, today)) {
            button.classList.add("today");
            button.title = "Today";
        }

        // Highlight the selected date.
        if (sameDate(date, selectedDate)) {
            button.classList.add("selected");
        }

        // Add a dot to every date with a campus notice.
        if (getEventsForDate(date).length > 0) {
            button.classList.add("has-event");
            button.title = "Has campus notices or events";
        }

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
            parsedDate: parseNoticeDate(notice.date)
        }))
        .filter(notice =>
            notice.parsedDate && notice.parsedDate >= today
        )
        .sort((a, b) =>
            a.parsedDate - b.parsedDate
        );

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

        item.innerHTML = `
            <div class="upcoming-date">
                <strong>${escapeHTML(
                    notice.parsedDate.toLocaleDateString("en-US", {
                        month: "short"
                    })
                )}</strong>
                <span>${notice.parsedDate.getDate()}</span>
            </div>

            <div class="upcoming-details">
                <h4>${escapeHTML(notice.title)}</h4>
                <p>${escapeHTML(notice.category)}</p>
                <small>${escapeHTML(formatDate(notice.parsedDate))}</small>
                <p>${escapeHTML(notice.description)}</p>
            </div>
        `;

        item.addEventListener("click", () => {
            calendarDate = new Date(
                notice.parsedDate.getFullYear(),
                notice.parsedDate.getMonth(),
                1
            );

            showSelectedDateEvents(notice.parsedDate);
            renderCalendar();

            document.querySelector('[data-view="calendar"]').click();
        });

        upcomingNotices.appendChild(item);
    });
}

/* CALENDAR MONTH NAVIGATION */

document.getElementById("prevMonth").addEventListener("click", () => {
    calendarDate.setMonth(calendarDate.getMonth() - 1);
    renderCalendar();
});

document.getElementById("nextMonth").addEventListener("click", () => {
    calendarDate.setMonth(calendarDate.getMonth() + 1);
    renderCalendar();
});

/* INITIALIZE CALENDAR */

renderCalendar();
showSelectedDateEvents(today);
displayUpcomingNotices();

/* DARK MODE AND LIGHT MODE */

const campusDarkModeBtn = document.getElementById("campusDarkModeBtn");

function applyDarkMode() {
    const isDark = localStorage.getItem("lnhs-dark-mode") === "enabled";

    document.body.classList.toggle("dark-mode", isDark);

    campusDarkModeBtn.textContent = isDark
        ? "☀️ Light Mode"
        : "🌙 Dark Mode";
}

applyDarkMode();

campusDarkModeBtn.addEventListener("click", () => {
    const isDark = document.body.classList.contains("dark-mode");

    localStorage.setItem(
        "lnhs-dark-mode",
        isDark ? "disabled" : "enabled"
    );

    applyDarkMode();
});

/* LOGOUT */

document.getElementById("dropdownLogoutBtn").addEventListener("click", () => {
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
