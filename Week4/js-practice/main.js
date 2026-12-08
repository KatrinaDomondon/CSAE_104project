const campusDarkModeBtn = document.getElementById("campusDarkModeBtn");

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

campusDarkModeBtn.addEventListener("click", function () {
    const darkModeEnabled = document.body.classList.toggle("dark-mode");

    if (darkModeEnabled) {
        localStorage.setItem("lnhs-dark-mode", "enabled");
        campusDarkModeBtn.textContent = "☀️ Light Mode";
    } else {
        localStorage.setItem("lnhs-dark-mode", "disabled");
        campusDarkModeBtn.textContent = "🌙 Dark Mode";
    }
});
