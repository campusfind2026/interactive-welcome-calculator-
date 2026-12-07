// GET HTML ELEMENTS
const userName = document.getElementById("userName");
const dob = document.getElementById("dob");
const startBtn = document.getElementById("startBtn");

const welcomeSection = document.getElementById("welcome-section");
const countdownSection = document.getElementById("countdown-section");
const dashboardSection = document.getElementById("dashboard-section");
const calculatorSection = document.getElementById("calculator-section");

const countdown = document.getElementById("countdown");
const welcomeMessage = document.getElementById("welcomeMessage");
const errorMessage = document.getElementById("errorMessage");

const calculatorBtn = document.getElementById("calculatorBtn");
const backBtn = document.getElementById("backBtn");


// SET MAXIMUM DATE OF BIRTH
dob.max = new Date().toISOString().split("T")[0];


// WELCOME AND COUNTDOWN
startBtn.addEventListener("click", function () {

    const name = userName.value.trim();
    const birthDate = new Date(dob.value + "T00:00:00");

    if (name === "" || dob.value === "") {
        errorMessage.textContent = "Please enter your name and date of birth!";
        return;
    }

    if (isNaN(birthDate.getTime()) || birthDate > new Date()) {
        errorMessage.textContent = "Please enter a valid date of birth!";
        return;
    }

    const today = new Date();

    let age = today.getFullYear() - birthDate.getFullYear();

    const birthdayThisYear = new Date(
        today.getFullYear(),
        birthDate.getMonth(),
        birthDate.getDate()
    );

    if (today < birthdayThisYear) {
        age--;
    }

    if (age < 0) {
        errorMessage.textContent = "Please enter a valid date of birth!";
        return;
    }

    errorMessage.textContent = "";

    welcomeSection.classList.add("hidden");
    countdownSection.classList.remove("hidden");

    let number = 3;

    countdown.textContent = number;

    const timer = setInterval(function () {

        number--;

        if (number > 0) {
            countdown.textContent = number;
        } else {
            clearInterval(timer);

            countdown.textContent = "Welcome!";

            setTimeout(function () {

                countdownSection.classList.add("hidden");
                dashboardSection.classList.remove("hidden");

                welcomeMessage.textContent = "Hello, " + name + "!";

                startAgeCounter(birthDate);

            }, 800);
        }

    }, 1000);

});


// LIVE AGE COUNTER
let ageInterval;

function startAgeCounter(birthDate) {

    clearInterval(ageInterval);

    function updateAge() {

        const now = new Date();

        let years = now.getFullYear() - birthDate.getFullYear();

        const birthday = new Date(
            now.getFullYear(),
            birthDate.getMonth(),
            birthDate.getDate()
        );

        if (now < birthday) {
            years--;
        }

        const lastBirthday = new Date(
            birthDate.getFullYear() + years,
            birthDate.getMonth(),
            birthDate.getDate()
        );

        const totalSeconds = Math.floor(
            (now - lastBirthday) / 1000
        );

        const days = Math.floor(totalSeconds / 86400);
        const hours = Math.floor((totalSeconds % 86400) / 3600);
        const minutes = Math.floor((totalSeconds % 3600) / 60);
        const seconds = totalSeconds % 60;

        document.getElementById("years").textContent = years;
        document.getElementById("days").textContent = days;
        document.getElementById("hours").textContent = hours;
        document.getElementById("minutes").textContent = minutes;
        document.getElementById("seconds").textContent = seconds;

    }

    updateAge();

    ageInterval = setInterval(updateAge, 1000);
}


// OPEN CALCULATOR
calculatorBtn.addEventListener("click", function () {

    dashboardSection.classList.add("hidden");
    calculatorSection.classList.remove("hidden");

});


// BACK TO DASHBOARD
backBtn.addEventListener("click", function () {

    calculatorSection.classList.add("hidden");
    dashboardSection.classList.remove("hidden");

});


// CALCULATOR OPERATIONS
const operationButtons = document.querySelectorAll(
    "[data-operation]"
);

operationButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const num1 = Number(
            document.getElementById("num1").value
        );

        const num2 = Number(
            document.getElementById("num2").value
        );

        const result = document.getElementById("result");

        const firstInput = document.getElementById("num1").value;
        const secondInput = document.getElementById("num2").value;

        if (firstInput.trim() === "" || secondInput.trim() === "") {
            result.textContent = "Please enter both numbers!";
            return;
        }

        const operation = button.dataset.operation;

        let answer;

        if (operation === "add") {
            answer = num1 + num2;
        }

        else if (operation === "subtract") {
            answer = num1 - num2;
        }

        else if (operation === "multiply") {
            answer = num1 * num2;
        }

        else if (operation === "divide") {

            if (num2 === 0) {
                result.textContent = "Cannot divide by zero!";
                return;
            }

            answer = num1 / num2;
        }

        result.textContent = "Result: " + answer;

    });

});