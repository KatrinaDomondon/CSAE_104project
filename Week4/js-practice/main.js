
import { notices } from "./notices.js";

const menuLinks = document.querySelectorAll(".menu-link");
const sections = document.querySelectorAll("[data-section]");

function showSection(viewName) {
    sections.forEach(section => {
        section.hidden = section.dataset.section !== viewName;
    });

    menuLinks.forEach(link => {
        link.classList.toggle("active", link.dataset.view === viewName);
    });
}

menuLinks.forEach(link => {
    link.addEventListener("click", function(event) {
        event.preventDefault();
        showSection(this.dataset.view);
    });
});

showSection("overview");

function createNoticeCard(notice) {
    const card = document.createElement("div");
    card.className = "notice-card";

    const title = document.createElement("h3");
    title.textContent = notice.title;

    const category = document.createElement("p");
    category.textContent = "Category: " + notice.category;

    const date = document.createElement("p");
    date.textContent = "Date: " + notice.date;

    const description = document.createElement("p");
    description.textContent = notice.description;

    card.append(title, category, date, description);

    return card;
}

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

function displayActivities() {
    const activityList = document.getElementById("activityList");

    activityList.innerHTML = "";

    const activities = notices.filter(notice =>
        notice.category === "Activities"
    );

    if (activities.length === 0) {
        activityList.textContent = "No activities available.";
        return;
    }

    activities.forEach(activity => {
        activityList.appendChild(createNoticeCard(activity));
    });
}

function displayReminders() {
    const reminderList = document.getElementById("reminderList");

    reminderList.innerHTML = "";

    const reminders = notices.filter(notice =>
        notice.category === "Reminders"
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

const totalNotices = notices.length;

const totalActivities = notices.filter(notice =>
    notice.category === "Activities"
).length;

const totalReminders = notices.filter(notice =>
    notice.category === "Reminders"
).length;

document.getElementById("totalNotices").textContent = totalNotices;
document.getElementById("totalActivities").textContent = totalActivities;
document.getElementById("totalReminders").textContent = totalReminders;

const searchInput = document.getElementById("searchInput");

searchInput.addEventListener("input", function() {
    const searchText = this.value.toLowerCase();

    const filteredNotices = notices.filter(notice =>
        notice.title.toLowerCase().includes(searchText) ||
        notice.category.toLowerCase().includes(searchText) ||
        notice.description.toLowerCase().includes(searchText)
    );

    displayNotices(filteredNotices);
});

document.getElementById("exploreBtn").addEventListener("click", function() {
    showSection("notices");
});

const campusDarkModeBtn = document.getElementById("campusDarkModeBtn");

function updateCampusTheme() {
    const savedMode = localStorage.getItem("lnhs-dark-mode");

    document.body.classList.toggle("dark-mode", savedMode === "enabled");

    campusDarkModeBtn.textContent =
        savedMode === "enabled" ? "☀️ Light Mode" : "🌙 Dark Mode";
}

updateCampusTheme();

campusDarkModeBtn.addEventListener("click", function() {
    const enabled = !document.body.classList.contains("dark-mode");

    document.body.classList.toggle("dark-mode", enabled);

    localStorage.setItem(
        "lnhs-dark-mode",
        enabled ? "enabled" : "disabled"
    );

    campusDarkModeBtn.textContent =
        enabled ? "☀️ Light Mode" : "🌙 Dark Mode";
});

document.getElementById("logoutBtn").addEventListener("click", function() {
    const confirmLogout = confirm("Are you sure you want to log out?");

    if (confirmLogout) {
        localStorage.removeItem("lnhs-logged-in");
        localStorage.removeItem("lnhs-current-user");
        sessionStorage.clear();

        window.location.href = "./splash.html";
    }
});

const welcomeMessage = () => {
    console.log("Welcome to LNHS Campus Notices Board!");
};

welcomeMessage();

const noticeTitles = notices.map(notice => notice.title);
console.log("Notice Titles:", noticeTitles);

const activities = notices.filter(notice =>
    notice.category === "Activities"
);
console.log("School Activities:", activities);

const total = notices.reduce((count, notice) => count + 1, 0);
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
console.log("All notices:", notices);
    
