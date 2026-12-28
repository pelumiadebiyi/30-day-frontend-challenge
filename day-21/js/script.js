// Voting eligibility checker
const ageInput = prompt("Enter your age");

if (ageInput === null || ageInput.trim() ==="") {
    console.log("Please enter your age.");
} else {
    const age = Number(ageInput);

    if (Number.isNaN(age)) {
        console.log("Please enter a valid number")
    }
else if (age >= 18) {
    console.log("You can vote.");
} else{
    console.log("You are too young to vote")
}
}

// Grade Checker
const score = Number(prompt("Enter your examination score"));

if (score >= 70) {
    console.log("Grade A");
} else if (score >=60) {
    console.log("Grade B");
} else if (score >=50) {
    console.log("Grade C");
} else if (score >=45) {
    console.log("Grade D");
} else {
    console.log("Grade F");
}

// DSS Student Login Checker
const username = prompt("Enter your username");
const password = prompt("Enter your password");

if (username === "student01" && password === "dss2026") {
    console.log("Login Successful!");
} else {
    console.log("Incorrect username or password.");
}

// Weekend checker 
const day = prompt("Enter the day of the week");

if (day === "Saturday" || day === "Sunday") {
    console.log("School is closed!");
} else {
    console.log("School is Open!");
}

// NOT operator
const isSchoolOpen = false;

console.log(!isSchoolOpen);