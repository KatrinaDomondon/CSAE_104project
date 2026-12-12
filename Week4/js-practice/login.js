/* APPLY SAVED DARK MODE */

function applySavedTheme() {
    const isDark = localStorage.getItem("lnhs-dark-mode") === "enabled";

    document.body.classList.toggle("dark-mode", isDark);
}

applySavedTheme();
const loginForm = document.getElementById("loginForm");
const loginMessage = document.getElementById("loginMessage");

// LOGIN FUNCTION

loginForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const email = document.getElementById("loginEmail").value
        .trim()
        .toLowerCase();

    const password = document.getElementById("loginPassword").value;

    let users = [];

    try {
        users = JSON.parse(localStorage.getItem("lnhs-users") || "[]");

        if (!Array.isArray(users)) {
            users = [];
        }
    } catch {
        users = [];
    }

    const matchedUser = users.find(user =>
        String(user.email || "").trim().toLowerCase() === email &&
        user.password === password
    );

    if (!matchedUser) {
        loginMessage.textContent =
            "Incorrect email or password. Please try again.";
        return;
    }

    // SAVE LOGIN STATUS

    localStorage.setItem("lnhs-logged-in", "enabled");

    // SAVE CURRENT STUDENT INFORMATION

    localStorage.setItem(
        "lnhs-current-user",
        JSON.stringify({
            name: matchedUser.name || matchedUser.fullName || "",
            email: matchedUser.email || email
        })
    );

    loginMessage.textContent =
        "Login successful! Redirecting...";

    // OPEN DASHBOARD

    window.location.replace("./index.html");
});

// SHOW / HIDE PASSWORD

function togglePassword(inputId, button) {
    const passwordInput = document.getElementById(inputId);

    if (!passwordInput) return;

    if (passwordInput.type === "password") {
        passwordInput.type = "text";
        button.textContent = "🙈";
        button.setAttribute("aria-label", "Hide password");
    } else {
        passwordInput.type = "password";
        button.textContent = "👁️";
        button.setAttribute("aria-label", "Show password");
    }
}
/* APPLY SAVED DARK MODE */

function applySavedTheme() {
    const isDark = localStorage.getItem("lnhs-dark-mode") === "enabled";

    document.body.classList.toggle("dark-mode", isDark);
}

applySavedTheme();
