let registerForm = document.querySelector("#register_form");
let firstName = document.querySelector("#first_name");
let lastName = document.querySelector("#last_name");
let email = document.querySelector("#email");
let password = document.querySelector("#password");
let registerMsg = document.querySelector("#register_msg");

registerForm.addEventListener("submit", function (e) {
    e.preventDefault();
    if (
        firstName.value.trim() === "" ||
        lastName.value.trim() === "" ||
        email.value.trim() === "" ||
        password.value.trim() === ""
    ) {
        registerMsg.textContent = "Please fill in all fields.";
        registerMsg.className = "form-msg error";
        return;
    }

    localStorage.setItem("firstName", firstName.value.trim());
    localStorage.setItem("lastName", lastName.value.trim());
    localStorage.setItem("email", email.value.trim().toLowerCase());
    localStorage.setItem("password", password.value);

    registerMsg.textContent = "Account created successfully! Redirecting...";
    registerMsg.className = "form-msg success";

    setTimeout(() => {
        window.location = "login.html";
    }, 900);
});