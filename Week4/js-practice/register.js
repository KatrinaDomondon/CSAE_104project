/* APPLY SAVED DARK MODE */

function applySavedTheme() {
    const isDark = localStorage.getItem("lnhs-dark-mode") === "enabled";

    document.body.classList.toggle("dark-mode", isDark);
}

applySavedTheme();
const registerForm = document.getElementById("registerForm");
const registerMessage = document.getElementById("registerMessage");

registerForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("registerName").value.trim();
    const email = document.getElementById("registerEmail").value.trim().toLowerCase();
    const password = document.getElementById("registerPassword").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    if (password !== confirmPassword) {
        registerMessage.textContent = "Passwords do not match.";
        return;
    }

    const users = JSON.parse(localStorage.getItem("lnhs-users") || "[]");

    const existingUser = users.find(user => user.email === email);

    if (existingUser) {
        registerMessage.textContent = "This email is already registered.";
        return;
    }

    users.push({
        name: name,
        email: email,
        password: password
    });

    localStorage.setItem("lnhs-users", JSON.stringify(users));

    registerMessage.textContent = "Account created successfully! Redirecting to login...";

    registerForm.reset();

    setTimeout(function() {
        window.location.href = "./login.html";
    }, 1200);
});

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
