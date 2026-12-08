
import { notices } from "./notices.js";

// SELECT PAGE ELEMENTS
const menuLinks = document.querySelectorAll(".menu-link");
const sections = document.querySelectorAll("[data-section]");

// SHOW ONLY THE SELECTED SECTION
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

// MENU CLICK EVENTS
menuLinks.forEach(link => {

    link.addEventListener("click", function(event) {

        event.preventDefault();

        const selectedView = this.dataset.view;

        showSection(selectedView);

    });

});

// SHOW OVERVIEW BY DEFAULT
showSection("overview");

// DISPLAY NOTICES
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

// DISPLAY ALL NOTICES
displayNotices(notices);

// TOTAL NOTICE COUNT
document.getElementById("totalNotices").textContent = notices.length;

// SEARCH NOTICES
const searchInput = document.getElementById("searchInput");

searchInput.addEventListener("input", function() {

    const searchText = this.value.toLowerCase();

    const filteredNotices = notices.filter(notice => {

        return (
            notice.title.toLowerCase().includes(searchText) ||
            notice.category.toLowerCase().includes(searchText) ||
            notice.description.toLowerCase().includes(searchText)
        );

    });

    displayNotices(filteredNotices);

});

// EXPLORE NOTICES BUTTON
document.getElementById("exploreBtn").addEventListener("click", function() {

    showSection("notices");

});

// ARROW FUNCTION
const welcomeMessage = () => {
    console.log("Welcome to LNHS Campus Notices Board!");
};

welcomeMessage();

// MAP EXAMPLE
const noticeTitles = notices.map(notice => notice.title);

console.log("Notice Titles:", noticeTitles);

// FILTER EXAMPLE
const activities = notices.filter(
    notice => notice.category === "Activities"
);

console.log("School Activities:", activities);

// REDUCE EXAMPLE
const total = notices.reduce(
    (count, notice) => count + 1,
    0
);

console.log("Total Notices:", total);

// DESTRUCTURING EXAMPLE
const { title, category } = notices[0];

console.log("First Notice:", title, category);

// SPREAD EXAMPLE
const copiedNotices = [...notices];

console.log("Copied Notices:", copiedNotices);

// LOGOUT BUTTON
document.getElementById("logoutBtn").addEventListener("click", function() {

    sessionStorage.clear();

    alert("You have logged out.");

    window.location.href = "login.html";

});
                  
