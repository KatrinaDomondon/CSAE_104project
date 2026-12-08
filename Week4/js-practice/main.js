
// ELEMENTS
const welcomePage = document.getElementById("welcomePage");
const dashboardPage = document.getElementById("dashboardPage");
const authModal = document.getElementById("authModal");
const authForm = document.getElementById("authForm");

const showSignupBtn = document.getElementById("showSignupBtn");
const showLoginBtn = document.getElementById("showLoginBtn");
const continueBtn = document.getElementById("continueBtn");
const closeModalBtn = document.getElementById("closeModalBtn");

const authTitle = document.getElementById("authTitle");
const authDescription = document.getElementById("authDescription");
const authSubmitBtn = document.getElementById("authSubmitBtn");
const authMessage = document.getElementById("authMessage");

const nameGroup = document.getElementById("nameGroup");
const accountName = document.getElementById("accountName");
const accountEmail = document.getElementById("accountEmail");
const accountPassword = document.getElementById("accountPassword");

const switchAuthBtn = document.getElementById("switchAuthBtn");
const switchText = document.getElementById("switchText");

const welcomeMessage = document.getElementById("welcomeMessage");

const darkModeBtn = document.getElementById("darkModeBtn");
const dashboardDarkModeBtn = document.getElementById("dashboardDarkModeBtn");

const logoutBtn = document.getElementById("logoutBtn");
const userGreeting = document.getElementById("userGreeting");

const exploreBtn = document.getElementById("exploreBtn");

let authMode = "signup";

// DEMO NOTICES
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

// SHOW WELCOME PAGE OR DASHBOARD
function showCurrentPage() {
    const user = sessionStorage.getItem("lnhsLoggedInUser");

    if (user) {
        welcomePage.hidden = true;
        dashboardPage.hidden = false;
        userGreeting.textContent = "Welcome, " + user;
        renderNotices(notices);
    } else {
        welcomePage.hidden = false;
        dashboardPage.hidden = true;
    }
}

// OPEN SIGN UP
function openSignup() {
    authMode = "signup";

    authTitle.textContent = "Create an Account";
    authDescription.textContent = "Register to access the school portal.";
    authSubmitBtn.textContent = "Create Account";

    nameGroup.hidden = false;
    accountName.required = true;

    switchText.textContent = "Already have an account?";
    switchAuthBtn.textContent = "Log In";

    authMessage.textContent = "";
    authForm.reset();

    authModal.hidden = false;
}

// OPEN LOGIN
function openLogin() {
    authMode = "login";

    authTitle.textContent = "Welcome Back!";
    authDescription.textContent = "Log in to access Campus Notices.";
    authSubmitBtn.textContent = "Log In";

    nameGroup.hidden = true;
    accountName.required = false;

    switchText.textContent = "Don't have an account?";
    switchAuthBtn.textContent = "Sign Up";

    authMessage.textContent = "";
    authForm.reset();

    authModal.hidden = false;
}

// CLOSE MODAL
function closeModal() {
    authModal.hidden = true;
    authMessage.textContent = "";
    authForm.reset();
}

// BUTTON EVENTS
showSignupBtn.addEventListener("click", openSignup);
showLoginBtn.addEventListener("click", openLogin);
closeModalBtn.addEventListener("click", closeModal);

authModal.addEventListener("click", function(event) {
    if (event.target === authModal) {
        closeModal();
    }
});

// SWITCH BETWEEN SIGN UP AND LOGIN
switchAuthBtn.addEventListener("click", function() {
    if (authMode === "signup") {
        openLogin();
    } else {
        openSignup();
    }
});

// SIGN UP AND LOGIN
authForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const email = accountEmail.value.trim().toLowerCase();
    const password = accountPassword.value;
    const name = accountName.value.trim();

    if (authMode === "signup") {

        if (!name) {
            authMessage.textContent = "Please enter your full name.";
            return;
        }

        if (password.length < 6) {
            authMessage.textContent = "Password must have at least 6 characters.";
            return;
        }

        let accounts = JSON.parse(
            localStorage.getItem("lnhsDemoAccounts") || "[]"
        );

        const existingAccount = accounts.find(
            account => account.email === email
        );

        if (existingAccount) {
            authMessage.textContent = "This email is already registered.";
            return;
        }

        accounts.push({
            name: name,
            email: email,
            password: password
        });

        localStorage.setItem(
            "lnhsDemoAccounts",
            JSON.stringify(accounts)
        );

        sessionStorage.setItem("lnhsLoggedInUser", name);

        closeModal();
        showCurrentPage();

    } else {

        const accounts = JSON.parse(
            localStorage.getItem("lnhsDemoAccounts") || "[]"
        );

        const account = accounts.find(
            item =>
                item.email === email &&
                item.password === password
        );

        if (!account) {
            authMessage.textContent = "Incorrect email or password.";
            return;
        }

        sessionStorage.setItem(
            "lnhsLoggedInUser",
            account.name
        );

        closeModal();
        showCurrentPage();
    }
});

// CONTINUE TO CAMPUS NOTICES
continueBtn.addEventListener("click", function() {

    const user = sessionStorage.getItem("lnhsLoggedInUser");

    if (user) {
        showCurrentPage();
    } else {
        welcomeMessage.textContent =
            "Please Sign Up or Log In before continuing.";
    }
});

// LOGOUT
logoutBtn.addEventListener("click", function() {

    sessionStorage.removeItem("lnhsLoggedInUser");

    showCurrentPage();

    welcomeMessage.textContent = "You have successfully logged out.";
});

// DARK MODE
function toggleDarkMode() {

    document.body.classList.toggle("dark-mode");

    const isDark = document.body.classList.contains("dark-mode");

    localStorage.setItem("lnhsDarkMode", isDark);

    updateDarkModeButtons();
}

// UPDATE DARK MODE BUTTON TEXT
function updateDarkModeButtons() {

    const isDark = document.body.classList.contains("dark-mode");

    const buttonText = isDark
        ? "☀️ Light Mode"
        : "🌙 Dark Mode";

    darkModeBtn.textContent = buttonText;
    dashboardDarkModeBtn.textContent = buttonText;
}

// RESTORE DARK MODE
if (localStorage.getItem("lnhsDarkMode") === "true") {
    document.body.classList.add("dark-mode");
}

updateDarkModeButtons();

darkModeBtn.addEventListener("click", toggleDarkMode);

dashboardDarkModeBtn.addEventListener("click", toggleDarkMode);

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

    const noticeList = document.getElementById("noticeList");

    const totalNotices = document.getElementById("totalNotices");

    noticeList.innerHTML = "";

    totalNotices.textContent = noticeData.length;

    if (noticeData.length === 0) {

        noticeList.innerHTML =
            "<p>No announcements found.</p>";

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
const searchInput = document.getElementById("searchInput");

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

// INITIALIZE WEBSITE
showCurrentPage();
