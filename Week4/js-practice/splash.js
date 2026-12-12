
const darkModeBtn = document.getElementById("darkModeBtn");

const loadingSection = document.getElementById("loadingSection");
const splashButtons = document.getElementById("splashButtons");

// DARK MODE

function applyDarkMode() {
    const savedMode = localStorage.getItem("lnhs-dark-mode");

    document.body.classList.toggle(
        "dark-mode",
        savedMode === "enabled"
    );

    darkModeBtn.textContent =
        savedMode === "enabled"
            ? "☀️ Light Mode"
            : "🌙 Dark Mode";
}

applyDarkMode();

darkModeBtn.addEventListener("click", function() {

    const enabled = !document.body.classList.contains("dark-mode");

    localStorage.setItem(
        "lnhs-dark-mode",
        enabled ? "enabled" : "disabled"
    );

    applyDarkMode();

});

// LOADING SCREEN

window.addEventListener("load", function() {

    setTimeout(function() {

        loadingSection.hidden = true;
        splashButtons.hidden = false;

    }, 2000);

});
/* APPLY SAVED DARK MODE */

function applySavedTheme() {
    const isDark = localStorage.getItem("lnhs-dark-mode") === "enabled";
    document.body.classList.toggle("dark-mode", isDark);
}

applySavedTheme();
