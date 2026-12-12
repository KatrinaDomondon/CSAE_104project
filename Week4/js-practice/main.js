
import { notices } from "./notices.js";

console.log("MAIN JS IS RUNNING!");
console.log("Notices loaded:", notices);

// LOADING AND AUTHENTICATION

const portalGate = document.getElementById("portalGate");
const loadingScreen = document.getElementById("loadingScreen");
const authScreen = document.getElementById("authScreen");
const campusDashboard = document.getElementById("campusDashboard");

const signupForm = document.getElementById("signupForm");
const loginForm = document.getElementById("loginForm");

const showLoginBtn = document.getElementById("showLogin");
const showSignupBtn = document.getElementById("showSignup");

const authMessage = document.getElementById("authMessage");

function showLoginScreen() {
    authScreen.hidden = false;
    signupForm.hidden = true;
    loginForm.hidden = false;
    authMessage.textContent = "";
}

function showSignupScreen() {
    authScreen.hidden = false;
    signupForm.hidden = false;
    loginForm.hidden = true;
    authMessage.textContent = "";
}

function enterDashboard() {
    portalGate.hidden = true;
    campusDashboard.hidden = false;

    showSection("overview");
    updateCampusTheme();
}

// SHOW LOADING SCREEN FIRST

campusDashboard.hidden = true;
portalGate.hidden = false;
loadingScreen.hidden = false;
authScreen.hidden = true;

setTimeout(function() {
    loadingScreen.hidden = true;
    showLoginScreen();
}, 1800);

// SWITCH BETWEEN LOGIN AND SIGN UP

showLoginBtn.addEventListener("click", showLoginScreen);
showSignupBtn.addEventListener("click", showSignupScreen);

// SHOW OR HIDE PASSWORD

document.querySelectorAll(".toggle-password").forEach(button => {
    button.addEventListener("click", function() {
        const input = document.getElementById(this.dataset.target);

        if (input.type === "password") {
            input.type = "text";
            this.textContent = "🙈";
            this.setAttribute("aria-label", "Hide password");
        } else {
            input.type = "password";
            this.textContent = "👁";
            this.setAttribute("aria-label", "Show password");
        }
    });
});

// SIGN UP

signupForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("signupName").value.trim();
    const email = document.getElementById("signupEmail").value.trim().toLowerCase();
    const password = document.getElementById("signupPassword").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    if (password.length < 6) {
        authMessage.textContent =
            "Password must have at least 6 characters.";
        return;
    }

    if (password !== confirmPassword) {
        authMessage.textContent = "Passwords do not match.";
        return;
    }

    let users = [];

    try {
        users = JSON.parse(localStorage.getItem("lnhs-users") || "[]");

        if (!Array.isArray(users)) {
            users = [];
        }
    } catch (error) {
        users = [];
    }

    const existingUser = users.find(user => user.email === email);

    if (existingUser) {
        authMessage.textContent =
            "This email is already registered. Please log in.";
        return;
    }

    users.push({
        name: name,
        email: email,
        password: password
    });

    localStorage.setItem("lnhs-users", JSON.stringify(users));

    signupForm.reset();

    showLoginScreen();

    authMessage.textContent =
        "Account created successfully! Please log in.";
});

// LOG IN

loginForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const email = document.getElementById("loginEmail").value.trim().toLowerCase();
    const password = document.getElementById("loginPassword").value;

    let users = [];

    try {
        users = JSON.parse(localStorage.getItem("lnhs-users") || "[]");

        if (!Array.isArray(users)) {
            users = [];
        }
    } catch (error) {
        users = [];
    }

    const matchedUser = users.find(user =>
        user.email === email && user.password === password
    );

    if (!matchedUser) {
        authMessage.textContent =
            "Incorrect email or password. Please try again.";
        return;
    }

    localStorage.setItem("lnhs-authenticated", "true");
    localStorage.setItem("lnhs-current-user", matchedUser.name);

    loginForm.reset();

    enterDashboard();
});

// DASHBOARD NAVIGATION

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
}

menuLinks.forEach(link => {
    link.addEventListener("click", function(event) {
        event.preventDefault();
        showSection(this.dataset.view);
    });
});

// CREATE NOTICE CARD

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

// DISPLAY NOTICES

function displayNotices(items) {
    const noticeList = document.getElementById("noticeList");

    if (!noticeList) return;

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

    if (!activityList) return;

    activityList.innerHTML = "";

    const activities = notices.filter(notice =>
        notice.category.trim().toLowerCase() === "activities"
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

    if (!reminderList) return;

    reminderList.innerHTML = "";

    const reminders = notices.filter(notice =>
        notice.category.trim().toLowerCase() === "reminders"
    );

    if (reminders.length === 0) {
        reminderList.textContent = "No reminders available.";
        return;
    }

    reminders.forEach(reminder => {
        reminderList.appendChild(createNoticeCard(reminder));
    });
}

// LOAD NOTICE CONTENT

displayNotices(notices);
displayActivities();
displayReminders();

// DASHBOARD TOTALS

const totalNotices = notices.length;

const totalActivities = notices.filter(notice =>
    notice.category.trim().toLowerCase() === "activities"
).length;

const totalReminders = notices.filter(notice =>
    notice.category.trim().toLowerCase() === "reminders"
).length;

const noticeCount = document.getElementById("totalNotices");
const activityCount = document.getElementById("totalActivities");
const reminderCount = document.getElementById("totalReminders");

if (noticeCount) {
    noticeCount.textContent = totalNotices;
}

if (activityCount) {
    activityCount.textContent = totalActivities;
}

if (reminderCount) {
    reminderCount.textContent = totalReminders;
}

console.log("Total Notices:", totalNotices);
console.log("Total Activities:", totalActivities);
console.log("Total Reminders:", totalReminders);

// SEARCH NOTICES

const searchInput = document.getElementById("searchInput");

if (searchInput) {
    searchInput.addEventListener("input", function() {
        const searchText = this.value.toLowerCase();

        const filteredNotices = notices.filter(notice =>
            notice.title.toLowerCase().includes(searchText) ||
            notice.category.toLowerCase().includes(searchText) ||
            notice.description.toLowerCase().includes(searchText)
        );

        displayNotices(filteredNotices);
    });
}

// EXPLORE NOTICES BUTTON

const exploreBtn = document.getElementById("exploreBtn");

if (exploreBtn) {
    exploreBtn.addEventListener("click", function() {
        showSection("notices");
    });
}

// DARK MODE

const campusDarkModeBtn = document.getElementById("campusDarkModeBtn");

function updateCampusTheme() {
    const savedMode = localStorage.getItem("lnhs-dark-mode");

    document.body.classList.toggle(
        "dark-mode",
        savedMode === "enabled"
    );

    if (campusDarkModeBtn) {
        campusDarkModeBtn.textContent =
            savedMode === "enabled" ? "☀️ Light Mode" : "🌙 Dark Mode";
    }
}

updateCampusTheme();

if (campusDarkModeBtn) {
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
}

// LOGOUT

const logoutBtn = document.getElementById("logoutBtn");

if (logoutBtn) {
    logoutBtn.addEventListener("click", function() {
        const confirmLogout = confirm("Are you sure you want to log out?");

        if (confirmLogout) {
            localStorage.removeItem("lnhs-authenticated");
            localStorage.removeItem("lnhs-current-user");

            campusDashboard.hidden = true;
            portalGate.hidden = false;

            loadingScreen.hidden = false;
            authScreen.hidden = true;

            loginForm.reset();

            setTimeout(function() {
                loadingScreen.hidden = true;
                showLoginScreen();
            }, 1800);
        }
    });
}

// ORIGINAL CONSOLE PRACTICE

const welcomeMessage = () => {
    console.log("Welcome to LNHS Campus Notices Board!");
};

welcomeMessage();

const noticeTitles = notices.map(notice => notice.title);
console.log("Notice Titles:", noticeTitles);

const activities = notices.filter(notice =>
    notice.category.trim().toLowerCase() === "activities"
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
