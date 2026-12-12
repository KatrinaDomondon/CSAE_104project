
const loadingSection = document.getElementById("loadingSection");
const splashButtons = document.getElementById("splashButtons");

const loginForm = document.getElementById("loginForm");
const signupForm = document.getElementById("signupForm");
const authMessage = document.getElementById("authMessage");

// SHOW LOADING FIRST

window.addEventListener("load", function() {
    loadingSection.hidden = false;
    splashButtons.hidden = true;
    loginForm.hidden = true;
    signupForm.hidden = true;

    setTimeout(function() {
        loadingSection.hidden = true;
        splashButtons.hidden = false;
    }, 2000);
});

// SHOW LOGIN

document.getElementById("openLogin").addEventListener("click", function() {
    splashButtons.hidden = true;
    loginForm.hidden = false;
    signupForm.hidden = true;
    authMessage.textContent = "";
});

// SHOW SIGN UP

document.getElementById("openSignup").addEventListener("click", function() {
    splashButtons.hidden = true;
    signupForm.hidden = false;
    loginForm.hidden = true;
    authMessage.textContent = "";
});

// SWITCH BETWEEN FORMS

document.getElementById("showSignup").addEventListener("click", function() {
    loginForm.hidden = true;
    signupForm.hidden = false;
    authMessage.textContent = "";
});

document.getElementById("showLogin").addEventListener("click", function() {
    signupForm.hidden = true;
    loginForm.hidden = false;
    authMessage.textContent = "";
});

// BACK TO OPTIONS

function backToOptions() {
    loginForm.hidden = true;
    signupForm.hidden = true;
    splashButtons.hidden = false;
    authMessage.textContent = "";
}

document.getElementById("backToOptions").addEventListener("click", backToOptions);
document.getElementById("backToOptions2").addEventListener("click", backToOptions);

// SHOW OR HIDE PASSWORD

document.querySelectorAll(".toggle-password").forEach(button => {
    button.addEventListener("click", function() {
        const input = document.getElementById(this.dataset.target);

        if (input.type === "password") {
            input.type = "text";
            this.textContent = "🙈";
        } else {
            input.type = "password";
            this.textContent = "👁";
        }
    });
});

// SIGN UP

signupForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("signupName").value.trim();
    const email = document.getElementById("signupEmail").value.trim().toLowerCase();
    const password = document.getElementById("signupPassword").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    if (password.length < 6) {
        authMessage.textContent = "Password must have at least 6 characters.";
        return;
    }

    if (password !== confirmPassword) {
        authMessage.textContent = "Passwords do not match.";
        return;
    }

    const users = JSON.parse(localStorage.getItem("lnhs-users") || "[]");

    const existingUser = users.find(user => user.email === email);

    if (existingUser) {
        authMessage.textContent = "This email is already registered.";
        return;
    }

    users.push({
        name: name,
        email: email,
        password: password
    });

    localStorage.setItem("lnhs-users", JSON.stringify(users));

    signupForm.reset();
    signupForm.hidden = true;
    loginForm.hidden = false;

    document.getElementById("loginEmail").value = email;

    authMessage.textContent = "Account created successfully! Please log in.";
});

// LOG IN

loginForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const email = document.getElementById("loginEmail").value.trim().toLowerCase();
    const password = document.getElementById("loginPassword").value;

    const users = JSON.parse(localStorage.getItem("lnhs-users") || "[]");

    const matchedUser = users.find(user =>
        user.email === email && user.password === password
    );

    if (!matchedUser) {
        authMessage.textContent = "Incorrect email or password. Please try again.";
        return;
    }

    localStorage.setItem("lnhs-authenticated", "true");
    localStorage.setItem("lnhs-current-user", matchedUser.name);

    window.location.href = "./index.html";
});
        
