/* LOGIN */
const loginForm = document.getElementById("loginForm");
if (loginForm) {
    loginForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const username = document.getElementById("loginUsername").value;
        const password = document.getElementById("loginPassword").value;

        const user = JSON.parse(localStorage.getItem(username));

        if (!user) {
            alert("User not found!");
            return;
        }

        if (user.password !== password) {
            alert("Wrong password!");
            return;
        }

        alert("Login successful!");
        console.log("Logged in:", username);
    });
}

/* REGISTER */
const registerForm = document.getElementById("registerForm");
if (registerForm) {
    registerForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const username = document.getElementById("regUsername").value;
        const email = document.getElementById("regEmail").value;
        const password = document.getElementById("regPassword").value;
        const confirm = document.getElementById("regConfirm").value;

        if (password !== confirm) {
            alert("Passwords do not match!");
            return;
        }

        localStorage.setItem(username, JSON.stringify({
            email: email,
            password: password
        }));

        alert("Registration successful!");
        window.location.href = "login.html";
    });
}

console.log("Auth pages loaded");
