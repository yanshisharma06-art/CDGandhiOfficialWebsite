function showMessage() {
    alert("Welcome! Thanks for visiting our school website.");
}
function showSchoolInfo() {
    alert("Our school provides quality education!");
}
let subjects = ["Maths", "Science", "Computer", "English"];

console.log(subjects);
console.log(subjects[0]);
console.log(subjects[1]);
console.log(subjects[2]);
console.log(subjects[3]);
let days = [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday"
];

for (let i = 0; i < days.length; i++) {
    console.log(days[i]);
}
let school = {
    name: "SMT. C. D. Gandhi English School",
    location: "Gujarat",
    workingDays: 6,
    language: "English"
};

console.log(school.name);
console.log(school.location);
console.log(school.workingDays);
console.log(school.language);
let age = 15;

console.log(age > 10);
console.log(age < 10);
console.log(age == 15);
console.log(age != 15);
console.log(age >= 15);
let student = prompt("What is your name?");

if (student) {
    alert("Welcome to our school, " + student + "!");
}
let randomNumber = Math.floor(Math.random() * 10) + 1;

console.log("Your random number is: " + randomNumber);
function schoolQuiz() {
    let answer = prompt("Which language are we learning for web development?");

    if (answer.toLowerCase() === "javascript") {
        alert("Correct! Well done!");
    } else {
        alert("Try again! The answer is JavaScript.");
    }
}
function threeQuestionQuiz() {
    let score = 0;

    let answer1 = prompt("1. Which language is used for web development?");

    if (answer1 && answer1.toLowerCase() === "javascript") {
        score++;
    }

    let answer2 = prompt("2. What does HTML stand for?");

    if (answer2 && answer2.toLowerCase() === "hypertext markup language") {
        score++;
    }

    let answer3 = prompt("3. Which language is used to style a webpage?");

    if (answer3 && answer3.toLowerCase() === "css") {
        score++;
    }

    alert("Your score is: " + score + " out of 3");
}
function studentGreeting() {
    let name = prompt("Enter your name:");

    if (name) {
        alert("Hello " + name + "! Welcome to our school website.");
    }
}
function schoolAnnouncement() {
    alert("Welcome! Keep learning, keep growing, and do your best every day!");
}
function showTime() {
    let now = new Date();
    let time = now.toLocaleTimeString();

    console.log("Current time: " + time);
}
function showTime() {
    let clock = document.getElementById("schoolClock");
    let date = document.getElementById("schoolDate");

    let now = new Date();

    if (clock) {
        clock.textContent = now.toLocaleTimeString();
    }

    if (date) {
        date.textContent = now.toLocaleDateString();
    }
}

showTime();
setInterval(showTime, 1000);
let messages = [
    "Welcome to our school!",
    "Learning is the key to success!",
    "Keep learning and keep growing!",
    "Have a wonderful day!"
];

let messageIndex = 0;

function changeWelcomeMessage() {
    let welcome = document.getElementById("welcomeMessage");

    if (welcome) {
        welcome.textContent = messages[messageIndex];

        messageIndex++;

        if (messageIndex >= messages.length) {
            messageIndex = 0;
        }
    }
}

changeWelcomeMessage();
setInterval(changeWelcomeMessage, 3000);
let visitors = 0;

function increaseVisitors() {
    visitors++;

    document.getElementById("visitorCount").textContent = visitors;
}
function resetVisitors() {
    visitors = 0;

    document.getElementById("visitorCount").textContent = visitors;
}
let themeIndex = 0;

function changeTheme() {
    let colors = ["#dbeafe", "#fef3c7", "#dcfce7"];

    document.body.style.backgroundColor = colors[themeIndex];

    themeIndex++;

    if (themeIndex >= colors.length) {
        themeIndex = 0;
    }
}
function toggleDarkMode() {
    document.body.classList.toggle("dark-mode");

    let button = document.getElementById("darkModeButton");

    if (document.body.classList.contains("dark-mode")) {
        button.textContent = "Light Mode";
    } else {
        button.textContent = "Dark Mode";
    }
}
