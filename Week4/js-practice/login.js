
const loginForm = document.getElementById("loginForm");
const message = document.getElementById("message");

loginForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    const savedEmail = localStorage.getItem("studentEmail");

    if (email === "" || password === "") {
        message.textContent = "Please enter your email and password.";
        return;
    }

    if (email === savedEmail && password.length >= 8) {
        sessionStorage.setItem("loggedIn", "true");

        message.textContent = "Login successful!";

        alert("Welcome to LNHS Campus Notices Board!");

        window.location.href = "index.html";
    } else {
        message.textContent = "Invalid email or password.";
    }
});
