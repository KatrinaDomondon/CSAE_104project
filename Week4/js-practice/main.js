
import { notices } from "./notices.js";

// Arrow function
const showWelcome = () => {
    console.log("Welcome to LNHS Campus Notices Board!");
};

showWelcome();

// Display all notices
function displayNotices(items) {
    const noticeList = document.getElementById("noticeList");

    noticeList.innerHTML = "";

    if (items.length === 0) {
        noticeList.innerHTML = "<p>No notices found.</p>";
        return;
    }

    items.forEach(notice => {
        const card = document.createElement("div");

        card.className = "notice-card";

        card.innerHTML = `
            <h3>${notice.title}</h3>
            <p><strong>Category:</strong> ${notice.category}</p>
            <p><strong>Date:</strong> ${notice.date}</p>
            <p>${notice.description}</p>
        `;

        noticeList.appendChild(card);
    });
}

// Show notices when page loads
displayNotices(notices);

// Search notices
const searchInput = document.getElementById("searchInput");

searchInput.addEventListener("input", () => {
    const searchText = searchInput.value.toLowerCase();

    const filteredNotices = notices.filter(notice =>
        notice.title.toLowerCase().includes(searchText) ||
        notice.category.toLowerCase().includes(searchText)
    );

    displayNotices(filteredNotices);
});

// Map example
const noticeTitles = notices.map(notice => notice.title);
console.log("Notice Titles:", noticeTitles);

// Filter example
const activities = notices.filter(notice =>
    notice.category === "Activities"
);
console.log("Activities:", activities);

// Reduce example
const totalNotices = notices.reduce(
    (total, notice) => total + 1, 0
);
console.log("Total Notices:", totalNotices);

// Destructuring example
const { title, category } = notices[0];
console.log("First Notice:", title, category);

// Spread example
const copiedNotices = [...notices];
console.log("Copied Notices:", copiedNotices);

// Logout button
const logoutBtn = document.getElementById("logoutBtn");

logoutBtn.addEventListener("click", () => {
    sessionStorage.clear();
    alert("You have logged out.");
});
