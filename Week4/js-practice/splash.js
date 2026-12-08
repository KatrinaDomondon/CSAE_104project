
const loadingText = document.getElementById("loadingText");
const continueBtn = document.getElementById("continueBtn");

loadingText.textContent = "Your school portal is ready!";

continueBtn.hidden = false;

continueBtn.addEventListener("click", () => {
    window.location.href = "index.html";
});
