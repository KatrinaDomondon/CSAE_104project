
const loginForm = document.getElementById("loginForm");
const loginMessage = document.getElementById("loginMessage");

// LOGIN FUNCTION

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
        loginMessage.textContent =
            "Incorrect email or password. Please try again.";
        return;
    }

    // SAVE LOGIN STATUS

    localStorage.setItem("lnhs-logged-in", "enabled");

    // SAVE THE STUDENT'S NAME AND EMAIL
    // Do not include the password.

    localStorage.setItem(
        "lnhs-current-user",
        JSON.stringify({
            name: matchedUser.name,
            email: matchedUser.email
        })
    );

    loginMessage.textContent =
        "Login successful! Redirecting...";

    // GO DIRECTLY TO DASHBOARD

    window.location.replace("./index.html");
});

// SHOW / HIDE PASSWORD

function togglePassword(inputId, button) {
    const passwordInput = document.getElementById(inputId);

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
