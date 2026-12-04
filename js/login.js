let loginForm = document.querySelector("#login_form");
let emailInput = document.querySelector("#email");
let passwordInput = document.querySelector("#password");
let loginMsg = document.querySelector("#login_msg");

loginForm.addEventListener("submit", function (e) {
    e.preventDefault();
    let storedEmail = localStorage.getItem("email");
    let storedPassword = localStorage.getItem("password");
    let storedFirstName = localStorage.getItem("firstName") || "User";

    if (
        storedEmail &&
        storedEmail === emailInput.value.trim().toLowerCase() &&
        storedPassword === passwordInput.value
    ) {
        localStorage.setItem("loggedInUser", storedFirstName);
        loginMsg.textContent = "Login successful! Redirecting...";
        loginMsg.className = "form-msg success";
        setTimeout(() => {
            window.location = "index.html";
        }, 800);
    } else {
        loginMsg.textContent = "Invalid email or password.";
        loginMsg.className = "form-msg error";
    }
});