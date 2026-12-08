
const darkModeBtn = document.getElementById("darkModeBtn");

function applyDarkMode() {
    const savedMode = localStorage.getItem("lnhs-dark-mode");

    if (savedMode === "enabled") {
        document.body.classList.add("dark-mode");
        darkModeBtn.textContent = "☀️ Light Mode";
    } else {
        document.body.classList.remove("dark-mode");
        darkModeBtn.textContent = "🌙 Dark Mode";
    }
}

applyDarkMode();

darkModeBtn.addEventListener("click", function () {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        localStorage.setItem("lnhs-dark-mode", "enabled");
        darkModeBtn.textContent = "☀️ Light Mode";
    } else {
        localStorage.setItem("lnhs-dark-mode", "disabled");
        darkModeBtn.textContent = "🌙 Dark Mode";
    }
});

const signupBtn = document.querySelector(".signup-btn");
const loginBtn = document.querySelector(".login-btn");
const continueBtn = document.querySelector(".continue-btn");

signupBtn.addEventListener("click", function () {
    window.location.href = "./register.html";
});

loginBtn.addEventListener("click", function () {
    window.location.href = "./login.html";
});

continueBtn.addEventListener("click", function () {
    window.location.href = "./index.html";
});
