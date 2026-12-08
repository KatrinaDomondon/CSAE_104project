
const darkModeBtn = document.getElementById("darkModeBtn");

if (localStorage.getItem("lnhs-dark-mode") === "enabled") {
    document.body.classList.add("dark-mode");
    darkModeBtn.textContent = "☀️ Light Mode";
}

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
