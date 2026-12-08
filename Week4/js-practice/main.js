
const menuLinks = document.querySelectorAll(".menu-link");
const sections = document.querySelectorAll("[data-section]");
const campusDarkModeBtn = document.getElementById("campusDarkModeBtn");
const logoutBtn = document.getElementById("logoutBtn");
const exploreBtn = document.getElementById("exploreBtn");
const searchInput = document.getElementById("searchInput");
const noticeList = document.getElementById("noticeList");
const totalNotices = document.getElementById("totalNotices");

const notices = [
    {
        title: "School Enrollment",
        description: "Students are reminded to complete their enrollment requirements."
    },
    {
        title: "Campus Clean-Up Drive",
        description: "Let us maintain a clean and safe school environment."
    },
    {
        title: "School Activities",
        description: "Students are encouraged to participate in school activities."
    }
];

function showSection(sectionName) {
    sections.forEach(function(section) {
        section.hidden = section.dataset.section !== sectionName;
    });

    menuLinks.forEach(function(link) {
        link.classList.toggle(
            "active",
            link.dataset.view === sectionName
        );
    });
}

menuLinks.forEach(function(link) {
    link.addEventListener("click", function(event) {
        event.preventDefault();
        showSection(link.dataset.view);
    });
});

function displayNotices(searchText = "") {
    noticeList.innerHTML = "";

    const filteredNotices = notices.filter(function(notice) {
        return (
            notice.title.toLowerCase().includes(searchText.toLowerCase()) ||
            notice.description.toLowerCase().includes(searchText.toLowerCase())
        );
    });

    if (filteredNotices.length === 0) {
        noticeList.textContent = "No announcements found.";
        return;
    }

    filteredNotices.forEach(function(notice) {
        const card = document.createElement("div");
        card.className = "notice-card";

        const title = document.createElement("h3");
        title.textContent = notice.title;

        const description = document.createElement("p");
        description.textContent = notice.description;

        card.appendChild(title);
        card.appendChild(description);

        noticeList.appendChild(card);
    });
}

displayNotices();

totalNotices.textContent = notices.length;

if (searchInput) {
    searchInput.addEventListener("input", function() {
        displayNotices(searchInput.value);
    });
}

if (exploreBtn) {
    exploreBtn.addEventListener("click", function() {
        showSection("notices");
    });
}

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

logoutBtn.addEventListener("click", function() {
    window.location.href = "./splash.html";
});
