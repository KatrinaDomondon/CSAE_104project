
const darkModeBtn = document.getElementById("darkModeBtn");

const loadingSection = document.getElementById("loadingSection");
const splashButtons = document.getElementById("splashButtons");

// ORIGINAL DARK MODE

function applyDarkMode() {
    const savedMode = localStorage.getItem("lnhs-dark-mode");

    document.body.classList.toggle("dark-mode", savedMode === "enabled");

    darkModeBtn.textContent =
        savedMode === "enabled" ? "☀️ Light Mode" : "🌙 Dark Mode";
}

applyDarkMode();

darkModeBtn.addEventListener("click", function() {

    const enabled = !document.body.classList.contains("dark-mode");

    document.body.classList.toggle("dark-mode", enabled);

    localStorage.setItem(
        "lnhs-dark-mode",
        enabled ? "enabled" : "disabled"
    );

    darkModeBtn.textContent =
        enabled ? "☀️ Light Mode" : "🌙 Dark Mode";

});

// LOADING BEFORE SIGN UP AND LOG IN

window.addEventListener("load", function() {

    setTimeout(function() {

        loadingSection.hidden = true;
        splashButtons.hidden = false;

    }, 2000);

});
