
const loginForm = document.getElementById("loginForm");
const signupForm = document.getElementById("signupForm");
const authMessage = document.getElementById("authMessage");

const showSignupBtn = document.getElementById("showSignup");
const showLoginBtn = document.getElementById("showLogin");

// SWITCH FORMS

showSignupBtn.addEventListener("click", function() {
    loginForm.hidden = true;
    signupForm.hidden = false;
    authMessage.textContent = "";
});

showLoginBtn.addEventListener("click", function() {
    signupForm.hidden = true;
    loginForm.hidden = false;
    authMessage.textContent = "";
});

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

    let users = JSON.parse(localStorage.getItem("lnhs-users") || "[]");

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
