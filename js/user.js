let userInfo = document.querySelector("#user_info");
let userD = document.querySelector("#user");
let links = document.querySelector("#links");
let logoutBtn = document.querySelector("#logout");

let loggedInUser = localStorage.getItem("loggedInUser");

if (loggedInUser) {
    if (links) links.style.display = "none";
    if (userInfo) userInfo.style.display = "flex";
    if (userD) userD.textContent = "Hello, " + loggedInUser;
}

if (logoutBtn) {
    logoutBtn.addEventListener("click", function (e) {
        e.preventDefault();
        localStorage.removeItem("loggedInUser");
        window.location = "login.html";
    });
}