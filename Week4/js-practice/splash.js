
const darkModeBtn = document.getElementById("darkModeBtn");

function updateSplashTheme() {
    const savedMode = localStorage.getItem("lnhs-dark-mode");

    if (savedMode === "enabled") {
        document.body.classList.add("dark-mode");
        darkModeBtn.textContent = "☀️ Light Mode";
    } else {
        document.body.classList.remove("dark-mode");
        darkModeBtn.textContent = "🌙 Dark Mode";
    }
}

updateSplashTheme();

darkModeBtn.addEventListener("click", function() {
    const darkModeEnabled = document.body.classList.toggle("dark-mode");

    if (darkModeEnabled) {
        localStorage.setItem("lnhs-dark-mode", "enabled");
        darkModeBtn.textContent = "☀️ Light Mode";
    } else {
        localStorage.setItem("lnhs-dark-mode", "disabled");
        darkModeBtn.textContent = "🌙 Dark Mode";
    }
});
