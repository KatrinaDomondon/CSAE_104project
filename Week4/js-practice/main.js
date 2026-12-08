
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

function displayNotices(items) {
    const noticeList = document.getElementById("noticeList");

    noticeList.innerHTML = "";

    if (items.length === 0) {
        noticeList.textContent = "No notices found.";
        return;
    }

    items.forEach(notice => {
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
        noticeList.appendChild(card);
    });
}

displayNotices(notices);

document.getElementById("totalNotices").textContent = notices.length;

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

const welcomeMessage = () => {
    console.log("Welcome to LNHS Campus Notices Board!");
};

welcomeMessage();

const noticeTitles = notices.map(notice => notice.title);
console.log("Notice Titles:", noticeTitles);

const activities = notices.filter(notice => notice.category === "Activities");
console.log("School Activities:", activities);

const total = notices.reduce((count, notice) => count + 1, 0);
console.log("Total Notices:", total);

if (notices.length > 0) {
    const { title, category } = notices[0];
    console.log("First Notice:", title, category);
}

const copiedNotices = [...notices];
console.log("Copied Notices:", copiedNotices);

document.getElementById("logoutBtn").addEventListener("click", function() {
    sessionStorage.clear();
    alert("You have logged out.");
    window.location.href = "login.html";
});

const campusDarkModeBtn = document.getElementById("campusDarkModeBtn");

function updateCampusTheme() {
    const savedMode = localStorage.getItem("lnhs-dark-mode");

    if (savedMode === "enabled") {
        document.body.classList.add("dark-mode");
        campusDarkModeBtn.textContent = "☀️ Light Mode";
    } else {
        document.body.classList.remove("dark-mode");
        campusDarkModeBtn.textContent = "🌙 Dark Mode";
    }
}

updateCampusTheme();

campusDarkModeBtn.addEventListener("click", function() {
    const darkModeEnabled = document.body.classList.toggle("dark-mode");

    if (darkModeEnabled) {
        localStorage.setItem("lnhs-dark-mode", "enabled");
        campusDarkModeBtn.textContent = "☀️ Light Mode";
    } else {
        localStorage.setItem("lnhs-dark-mode", "disabled");
        campusDarkModeBtn.textContent = "🌙 Dark Mode";
    }
});
    
