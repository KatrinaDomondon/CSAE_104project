
import { notices } from "./notices.js";

console.log("MAIN JS IS RUNNING!");
console.log("Notices loaded:", notices);

// CHECK LOGIN STATUS

const campusDashboard = document.getElementById("campusDashboard");

if (localStorage.getItem("lnhs-logged-in") !== "enabled") {
    window.location.replace("./splash.html");
} else {
    campusDashboard.hidden = false;
}

// HELPER FUNCTIONS

function getCurrentUser() {
    const rawUser = localStorage.getItem("lnhs-current-user");

    if (!rawUser) return {};

    try {
        const user = JSON.parse(rawUser);
        return typeof user === "object" && user !== null
            ? user
            : { name: String(user) };
    } catch {
        return { name: rawUser };
    }
}

const currentUser = getCurrentUser();

const studentName =
    currentUser.name ||
    currentUser.fullName ||
    currentUser.username ||
    currentUser.email ||
    "Student";

const studentEmail = currentUser.email || "Email not available";

function getCategory(notice) {
    return String(notice.category || "").trim().toLowerCase();
}

// NAVIGATION

const menuLinks = document.querySelectorAll(".menu-link");
const sections = document.querySelectorAll("[data-section]");

function showSection(viewName) {
    sections.forEach(section => {
        section.hidden = section.dataset.section !== viewName;
    });

    menuLinks.forEach(link => {
        link.classList.toggle(
            "active",
            link.dataset.view === viewName
        );
    });

    document.getElementById("profileDropdown").hidden = true;
    document.getElementById("notificationDropdown").hidden = true;
}

menuLinks.forEach(link => {
    link.addEventListener("click", function(event) {
        event.preventDefault();
        showSection(this.dataset.view);
    });
});

showSection("overview");

// NOTICE CARDS

function createNoticeCard(notice) {
    const card = document.createElement("div");
    card.className = "notice-card";

    const title = document.createElement("h3");
    title.textContent = notice.title || "Untitled Notice";

    const category = document.createElement("p");
    category.textContent = "Category: " + (notice.category || "General");

    const date = document.createElement("p");
    date.textContent = "Date: " + (notice.date || "Date not specified");

    const description = document.createElement("p");
    description.textContent = notice.description || "";

    card.append(title, category, date, description);

    return card;
}

// DISPLAY NOTICES

function displayNotices(items) {
    const noticeList = document.getElementById("noticeList");
    noticeList.innerHTML = "";

    if (items.length === 0) {
        noticeList.textContent = "No notices found.";
        return;
    }

    items.forEach(notice => {
        noticeList.appendChild(createNoticeCard(notice));
    });
}

// DISPLAY ACTIVITIES

function displayActivities() {
    const activityList = document.getElementById("activityList");
    activityList.innerHTML = "";

    const activities = notices.filter(notice =>
        getCategory(notice) === "activities"
    );

    if (activities.length === 0) {
        activityList.textContent = "No activities available.";
        return;
    }

    activities.forEach(activity => {
        activityList.appendChild(createNoticeCard(activity));
    });
}

// DISPLAY REMINDERS

function displayReminders() {
    const reminderList = document.getElementById("reminderList");
    reminderList.innerHTML = "";

    const reminders = notices.filter(notice =>
        getCategory(notice) === "reminders"
    );

    if (reminders.length === 0) {
        reminderList.textContent = "No reminders available.";
        return;
    }

    reminders.forEach(reminder => {
        reminderList.appendChild(createNoticeCard(reminder));
    });
}

displayNotices(notices);
displayActivities();
displayReminders();

// DASHBOARD TOTALS

const totalActivities = notices.filter(notice =>
    getCategory(notice) === "activities"
).length;

const totalReminders = notices.filter(notice =>
    getCategory(notice) === "reminders"
).length;

document.getElementById("totalNotices").textContent = notices.length;
document.getElementById("totalActivities").textContent = totalActivities;
document.getElementById("totalReminders").textContent = totalReminders;

// GLOBAL SEARCH

const globalSearch = document.getElementById("globalSearch");

globalSearch.addEventListener("input", function() {
    const searchText = this.value.trim().toLowerCase();

    const filteredNotices = notices.filter(notice => {
        return (
            String(notice.title || "").toLowerCase().includes(searchText) ||
            String(notice.category || "").toLowerCase().includes(searchText) ||
            String(notice.description || "").toLowerCase().includes(searchText) ||
            String(notice.date || "").toLowerCase().includes(searchText)
        );
    });

    showSection("notices");
    displayNotices(filteredNotices);
});

// EXPLORE NOTICES

document.getElementById("exploreBtn").addEventListener("click", function() {
    globalSearch.value = "";
    displayNotices(notices);
    showSection("notices");
});

// NOTIFICATIONS

const notificationBtn = document.getElementById("notificationBtn");
const notificationDropdown = document.getElementById("notificationDropdown");
const notificationList = document.getElementById("notificationList");

function loadNotifications() {
    notificationList.innerHTML = "";

    if (notices.length === 0) {
        notificationList.textContent = "No new announcements.";
        return;
    }

    notices.slice(-5).reverse().forEach(notice => {
        const item = document.createElement("button");
        item.type = "button";
        item.className = "notification-item";

        const title = document.createElement("strong");
        title.textContent = notice.title || "School Announcement";

        const date = document.createElement("small");
        date.textContent = notice.date || "Date not specified";

        item.append(title, date);

        item.addEventListener("click", function() {
            globalSearch.value = "";
            displayNotices(notices);
            showSection("notices");
        });

        notificationList.appendChild(item);
    });
}

loadNotifications();

notificationBtn.addEventListener("click", function() {
    notificationDropdown.hidden = !notificationDropdown.hidden;
    document.getElementById("profileDropdown").hidden = true;
});

// PROFILE MENU

const profileMenuBtn = document.getElementById("profileMenuBtn");
const profileDropdown = document.getElementById("profileDropdown");

profileMenuBtn.addEventListener("click", function() {
    profileDropdown.hidden = !profileDropdown.hidden;
    notificationDropdown.hidden = true;
});

document.querySelectorAll("[data-profile-view]").forEach(button => {
    button.addEventListener("click", function() {
        showSection(this.dataset.profileView);
        updateProfile();
    });
});

// CLOSE DROPDOWNS WHEN CLICKING OUTSIDE

document.addEventListener("click", function(event) {
    if (!event.target.closest(".dropdown-container")) {
        profileDropdown.hidden = true;
        notificationDropdown.hidden = true;
    }
});

// PROFILE INFORMATION

const profilePicture = document.getElementById("profilePicture");
const profileName = document.getElementById("profileName");
const profileEmail = document.getElementById("profileEmail");

function getProfileStorageKey() {
    const accountKey = currentUser.email || currentUser.username || studentName;
    return "lnhs-profile-" + String(accountKey).toLowerCase();
}

function updateProfile() {
    profileName.textContent = studentName;
    profileEmail.textContent = studentEmail;

    document.getElementById("settingsName").textContent = studentName;
    document.getElementById("settingsEmail").textContent = studentEmail;

    const savedProfile = localStorage.getItem(getProfileStorageKey());

    if (savedProfile) {
        profilePicture.src = savedProfile;
    } else {
        profilePicture.src = "data:image/svg+xml," +
            encodeURIComponent(
                '<svg xmlns="http://www.w3.org/2000/svg" width="150" height="150"><rect width="100%" height="100%" fill="#f7c4da"/><text x="50%" y="55%" font-size="70" text-anchor="middle">🌸</text></svg>'
            );
    }
}

updateProfile();

// AVATAR CHOICES

document.querySelectorAll(".avatar-choice").forEach(button => {
    button.addEventListener("click", function() {
        const emoji = this.textContent;

        const avatar = "data:image/svg+xml," +
            encodeURIComponent(
                `<svg xmlns="http://www.w3.org/2000/svg" width="150" height="150"><rect width="100%" height="100%" rx="75" fill="#f7c4da"/><text x="50%" y="58%" font-size="85" text-anchor="middle">${emoji}</text></svg>`
            );

        try {
            localStorage.setItem(getProfileStorageKey(), avatar);
            profilePicture.src = avatar;
        } catch {
            alert("Unable to save this avatar. Please try again.");
        }
    });
});

// UPLOAD PROFILE PHOTO

document.getElementById("profileUpload").addEventListener("change", function() {
    const file = this.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
        alert("Please choose an image file.");
        this.value = "";
        return;
    }

    if (file.size > 500 * 1024) {
        alert("Please choose an image smaller than 500 KB.");
        this.value = "";
        return;
    }

    const reader = new FileReader();

    reader.onload = function(event) {
        try {
            localStorage.setItem(
                getProfileStorageKey(),
                event.target.result
            );

            profilePicture.src = event.target.result;
            alert("Profile photo updated!");
        } catch {
            alert("Unable to save the photo. Try a smaller image.");
        }
    };

    reader.readAsDataURL(file);
});

// ACCOUNT SETTINGS BUTTON

document.getElementById("settingsProfileBtn").addEventListener("click", function() {
    showSection("profile");
    updateProfile();
});

// CALENDAR

let calendarDate = new Date();
let selectedCalendarDate = new Date(
    calendarDate.getFullYear(),
    calendarDate.getMonth(),
    calendarDate.getDate()
);

const calendarMonth = document.getElementById("calendarMonth");
const calendarDays = document.getElementById("calendarDays");
const selectedDateEvents = document.getElementById("selectedDateEvents");

function parseNoticeDate(dateText) {
    if (!dateText) return null;

    const parsed = new Date(dateText);

    if (!Number.isNaN(parsed.getTime())) {
        return new Date(
            parsed.getFullYear(),
            parsed.getMonth(),
            parsed.getDate()
        );
    }

    return null;
}

function sameDay(first, second) {
    return first.getFullYear() === second.getFullYear() &&
        first.getMonth() === second.getMonth() &&
        first.getDate() === second.getDate();
}

function displaySelectedDateEvents() {
    selectedDateEvents.innerHTML = "";

    const events = notices.filter(notice => {
        const noticeDate = parseNoticeDate(notice.date);
        return noticeDate && sameDay(noticeDate, selectedCalendarDate);
    });

    const heading = document.createElement("p");
    heading.textContent = selectedCalendarDate.toLocaleDateString(
        "en-US",
        { month: "long", day: "numeric", year: "numeric" }
    );

    selectedDateEvents.appendChild(heading);

    if (events.length === 0) {
        const message = document.createElement("p");
        message.textContent = "No events or notices for this date.";
        selectedDateEvents.appendChild(message);
        return;
    }

    events.forEach(notice => {
        selectedDateEvents.appendChild(createNoticeCard(notice));
    });
}

function renderCalendar() {
    calendarDays.innerHTML = "";

    const year = calendarDate.getFullYear();
    const month = calendarDate.getMonth();

    calendarMonth.textContent = calendarDate.toLocaleDateString(
        "en-US",
        { month: "long", year: "numeric" }
    );

    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    for (let i = 0; i < firstDay; i++) {
        const blank = document.createElement("div");
        blank.className = "calendar-day empty-day";
        calendarDays.appendChild(blank);
    }

    for (let day = 1; day <= daysInMonth; day++) {
        const date = new Date(year, month, day);
        const cell = document.createElement("button");

        cell.type = "button";
        cell.className = "calendar-day";
        cell.textContent = day;

        if (sameDay(date, new Date())) {
            cell.classList.add("today");
        }

        if (sameDay(date, selectedCalendarDate)) {
            cell.classList.add("selected-day");
        }

        const hasEvent = notices.some(notice => {
            const noticeDate = parseNoticeDate(notice.date);
            return noticeDate && sameDay(noticeDate, date);
        });

        if (hasEvent) {
            cell.classList.add("has-event");
            cell.title = "Has a school notice or event";
        }

        cell.addEventListener("click", function() {
            selectedCalendarDate = date;
            renderCalendar();
            displaySelectedDateEvents();
        });

        calendarDays.appendChild(cell);
    }

    displaySelectedDateEvents();
}

document.getElementById("prevMonth").addEventListener("click", function() {
    calendarDate.setMonth(calendarDate.getMonth() - 1);
    renderCalendar();
});

document.getElementById("nextMonth").addEventListener("click", function() {
    calendarDate.setMonth(calendarDate.getMonth() + 1);
    renderCalendar();
});

renderCalendar();

// DARK MODE

const campusDarkModeBtn = document.getElementById("campusDarkModeBtn");

function updateCampusTheme() {
    const enabled = localStorage.getItem("lnhs-dark-mode") === "enabled";

    document.body.classList.toggle("dark-mode", enabled);

    campusDarkModeBtn.textContent = enabled
        ? "☀️ Light Mode"
        : "🌙 Dark Mode";
}

updateCampusTheme();

campusDarkModeBtn.addEventListener("click", function() {
    const enabled = !document.body.classList.contains("dark-mode");

    document.body.classList.toggle("dark-mode", enabled);

    localStorage.setItem(
        "lnhs-dark-mode",
        enabled ? "enabled" : "disabled"
    );

    updateCampusTheme();
});

// LOGOUT

function logout() {
    if (confirm("Are you sure you want to log out?")) {
        localStorage.removeItem("lnhs-logged-in");
        localStorage.removeItem("lnhs-current-user");
        window.location.replace("./splash.html");
    }
}

document.getElementById("dropdownLogoutBtn").addEventListener("click", logout);

// ORIGINAL LOGOUT BUTTON SUPPORT
const oldLogoutButton = document.getElementById("logoutBtn");

if (oldLogoutButton) {
    oldLogoutButton.addEventListener("click", logout);
}

// CONSOLE PRACTICE

const welcomeMessage = () => {
    console.log("Welcome to LNHS Campus Notices Board!");
};

welcomeMessage();

const noticeTitles = notices.map(notice => notice.title);
console.log("Notice Titles:", noticeTitles);

const activities = notices.filter(notice =>
    getCategory(notice) === "activities"
);

console.log("School Activities:", activities);

const total = notices.reduce(count => count + 1, 0);
console.log("Total Notices:", total);

if (notices.length > 0) {
    const { title, category } = notices[0];
    console.log("First Notice:", title, category);
}

const copiedNotices = [...notices];
console.log("Copied Notices:", copiedNotices);

console.log("Number of notices:", notices.length);
console.log("Number of activities:", totalActivities);
console.log("Number of reminders:", totalReminders);
