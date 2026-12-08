
const loginForm = document.getElementById("loginForm");
const loginMessage = document.getElementById("loginMessage");

loginForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const email = document.getElementById("loginEmail").value.trim().toLowerCase();
    const password = document.getElementById("loginPassword").value;

    const users = JSON.parse(localStorage.getItem("lnhs-users") || "[]");

    const matchedUser = users.find(user =>
        user.email === email && user.password === password
    );

    if (!matchedUser) {
        loginMessage.textContent = "Incorrect email or password. Please try again.";
        return;
    }

    localStorage.setItem("lnhs-logged-in", "enabled");
    localStorage.setItem("lnhs-current-user", matchedUser.name);

    loginMessage.textContent = "Login successful! Redirecting...";

    window.location.href = "./index.html";
});
