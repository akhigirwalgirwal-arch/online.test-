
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


    /*
       Demo Username:
       Ajay

       Demo Password:
       12345
    */

    if (
        username === "Ajay" &&
        password === "12345"
    ) {

        message.style.color = "green";

        message.innerHTML =
            "✅ Login Successful!";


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

        message.innerHTML =
            "❌ Username या Password गलत है!";

    }

});



/* =========================
   PAYMENT BUTTON
========================= */

function paymentMessage() {

    alert(
        "💳 Payment Section Ready!\n\n" +
        "यह Demo Payment Button है."
    );

}



/* =========================
   FORM SUBMIT
========================= */

document
.getElementById("documentForm")
.addEventListener("submit", function(event) {

    event.preventDefault();


    alert(
        "✅ Form Successfully Submitted!\n\n" +
        "अब Banking Exam Test शुरू होगा."
    );


    document
    .getElementById("formPage")
    .classList.remove("active");


    document
    .getElementById("testPage")
    .classList.add("active");


    window.scrollTo(0, 0);

});



/* =========================
   BANKING TEST
========================= */

document
.getElementById("quizForm")
.addEventListener("submit", function(event) {

    event.preventDefault();


    let score = 0;

    let totalQuestions = 30;


    for (
        let i = 1;
        i <= totalQuestions;
        i++
    ) {


        let answer =
            document.querySelector(
                'input[name="q' + i + '"]:checked'
            );


        if (
            answer &&
            answer.value === "correct"
        ) {

            score++;

        }

    }


    let percentage =
        (score / totalQuestions) * 100;


    document
    .getElementById("result")
    .innerHTML =

        "🎉 Test Complete!<br><br>" +

        "Your Score: " +
        score +
        " / " +
        totalQuestions +

        "<br><br>" +

        "Percentage: " +
        percentage +
        "%" +
        "<br><br>" +
        (percentage >= 50 ? "✅ Pass" : "❌ Fail");


});



/* =========================
   LOGOUT
========================= */

function logout() {

    document
    .getElementById("formPage")
    .classList.remove("active");


    document
    .getElementById("testPage")
    .classList.remove("active");


    document
    .getElementById("loginPage")
    .classList.add("active");


    document
    .getElementById("loginForm")
    .reset();


    document
    .getElementById("loginMessage")
    .innerHTML = "";

}


/* =========================
   LIGHT / DARK MODE
========================= */

let modeBtn = document.querySelector("#mode");
let body = document.querySelector("body");

let currMode = "light";

body.classList.add("light");

modeBtn.addEventListener("click", () => {

    if (currMode === "light") {

        currMode = "dark";

        body.classList.add("dark");
        body.classList.remove("light");

        modeBtn.innerHTML = "☀️ Light Mode";

    } else {

        currMode = "light";

        body.classList.add("light");
        body.classList.remove("dark");

        modeBtn.innerHTML = "🌙 Dark Mode";
    }

    console.log(currMode);
});
