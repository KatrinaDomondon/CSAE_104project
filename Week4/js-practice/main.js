
// ELEMENTS

const welcomePage = document.getElementById("welcomePage");
const dashboardPage = document.getElementById("dashboardPage");

const continueBtn = document.getElementById("continueBtn");
const welcomeMessage = document.getElementById("welcomeMessage");
const loadingSpinner = document.getElementById("loadingSpinner");

const darkModeBtn = document.getElementById("darkModeBtn");
const dashboardDarkModeBtn = document.getElementById("dashboardDarkModeBtn");

const logoutBtn = document.getElementById("logoutBtn");
const userGreeting = document.getElementById("userGreeting");

const exploreBtn = document.getElementById("exploreBtn");

const searchInput = document.getElementById("searchInput");
const noticeList = document.getElementById("noticeList");
const totalNotices = document.getElementById("totalNotices");

// SAMPLE SCHOOL NOTICES

const notices = [
    {
        title: "📢 School Enrollment",
        description: "Students are reminded to complete their enrollment requirements.",
        date: "School Announcement"
    },
    {
        title: "📚 Important Academic Updates",
        description: "Please check your academic activities and requirements regularly.",
        date: "Academic Reminder"
    },
    {
        title: "🧹 Campus Clean-Up Drive",
        description: "Let us maintain a clean and safe school environment.",
        date: "School Activity"
    }
];

// INITIALIZE WEBSITE

welcomePage.hidden = false;
dashboardPage.hidden = true;

// LOADING ANIMATION

loadingSpinner.style.display = "block";

// CONTINUE TO CAMPUS NOTICES

continueBtn.addEventListener("click", function() {

    if (continueBtn.disabled) {
        return;
    }

    continueBtn.disabled = true;

    continueBtn.textContent = "Loading...";

    welcomeMessage.textContent =
        "Please wait, opening your school portal...";

    loadingSpinner.style.display = "block";

    setTimeout(function() {

        welcomePage.hidden = true;

        dashboardPage.hidden = false;

        userGreeting.textContent = "Welcome to LNHS!";

        continueBtn.disabled = false;

        continueBtn.textContent = "Continue to Campus Notices";

        welcomeMessage.textContent = "Your school portal is ready!";

        showSection("overview");

        renderNotices(notices);

    }, 1800);

});

// DARK MODE

function toggleDarkMode() {

    document.body.classList.toggle("dark-mode");

    const isDark =
        document.body.classList.contains("dark-mode");

    localStorage.setItem("lnhsDarkMode", isDark);

    updateDarkModeButtons();

}

// UPDATE DARK MODE BUTTONS

function updateDarkModeButtons() {

    const isDark =
        document.body.classList.contains("dark-mode");

    const buttonText = isDark
        ? "☀️ Light Mode"
        : "🌙 Dark Mode";

    darkModeBtn.textContent = buttonText;

    dashboardDarkModeBtn.textContent = buttonText;

}

// RESTORE SAVED THEME

if (localStorage.getItem("lnhsDarkMode") === "true") {

    document.body.classList.add("dark-mode");

}

updateDarkModeButtons();

// DARK MODE BUTTON EVENTS

darkModeBtn.addEventListener("click", toggleDarkMode);

dashboardDarkModeBtn.addEventListener("click", toggleDarkMode);

// LOGOUT

logoutBtn.addEventListener("click", function() {

    dashboardPage.hidden = true;

    welcomePage.hidden = false;

    welcomeMessage.textContent =
        "Your school portal is ready!";

    continueBtn.disabled = false;

    continueBtn.textContent =
        "Continue to Campus Notices";

    loadingSpinner.style.display = "block";

});

// DASHBOARD NAVIGATION

const menuLinks = document.querySelectorAll(".menu-link");

const sections = document.querySelectorAll("[data-section]");

function showSection(sectionName) {

    sections.forEach(section => {

        section.hidden =
            section.dataset.section !== sectionName;

    });

    menuLinks.forEach(link => {

        link.classList.toggle(
            "active",
            link.dataset.view === sectionName
        );

    });

}

// MENU CLICK EVENTS

menuLinks.forEach(link => {

    link.addEventListener("click", function(event) {

        event.preventDefault();

        const sectionName = this.dataset.view;

        showSection(sectionName);

    });

});

// EXPLORE NOTICES BUTTON

exploreBtn.addEventListener("click", function() {

    showSection("notices");

});

// DISPLAY NOTICES

function renderNotices(noticeData) {

    noticeList.innerHTML = "";

    totalNotices.textContent = notices.length;

    if (noticeData.length === 0) {

        const emptyMessage = document.createElement("p");

        emptyMessage.textContent =
            "No announcements found.";

        noticeList.appendChild(emptyMessage);

        return;

    }

    noticeData.forEach(notice => {

        const card = document.createElement("div");

        card.className = "notice-card";

        const title = document.createElement("h3");

        title.textContent = notice.title;

        const description = document.createElement("p");

        description.textContent = notice.description;

        const date = document.createElement("small");

        date.textContent = notice.date;

        card.appendChild(title);

        card.appendChild(description);

        card.appendChild(date);

        noticeList.appendChild(card);

    });

}

// SEARCH NOTICES

searchInput.addEventListener("input", function() {

    const searchValue = this.value.toLowerCase();

    const filteredNotices = notices.filter(notice => {

        return (

            notice.title.toLowerCase().includes(searchValue) ||

            notice.description.toLowerCase().includes(searchValue) ||

            notice.date.toLowerCase().includes(searchValue)

        );

    });

    renderNotices(filteredNotices);

});
