
/* =========================
   LOGIN
========================= */

document
.getElementById("loginForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    let username =
        document.getElementById("username").value.trim();

    let password =
        document.getElementById("password").value;

    let message =
        document.getElementById("loginMessage");

    // Multiple Demo Accounts

    if (
        (username === "Ajay Girwal" && password === "12345") ||
        (username === "Deepak" && password === "1234")
    ) {

        message.style.color = "green";
        message.innerHTML = "✅ Login Successful!";

        setTimeout(function() {

            document
            .getElementById("loginPage")
            .classList.remove("active");

            document
            .getElementById("formPage")
            .classList.add("active");

        }, 800);

    } else {

        message.style.color = "red";
        message.innerHTML = "❌ Username या Password गलत है!";

    }

});
