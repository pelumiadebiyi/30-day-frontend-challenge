// Creating my first array
const hobbies = ["Reading", "Coding", "Teaching", "Music", "Travelling"];

console.log(hobbies);
console.log(hobbies[0]);
console.log(hobbies.length);

// Adding and removing items
hobbies.push("Photography");
console.log(hobbies);

hobbies.pop();
console.log(hobbies);

// Changing an item in an array
hobbies[2] = "Designing"
console.log(hobbies);

// Counting from 1 to 10
console.log("Counting from 1 to 10");

for(let i = 1; i <= 10; i++) {
    console.log(i);
}

// Multiplication table (7 times) Loop
console.log("7 times table");

for (let i = 1; i <= 12; i++) {
    console.log("7 x " + i + " = " + (7 * i));
}

// Looping through hobbies with for...of
console.log("My hobbies");
 for (const hobby of hobbies) {
    console.log(hobby);
 }
 
// The while countdown
console.log("Countdown");

let countdown = 5;

while (countdown > 0) {
    console.log(countdown);
    countdown--;
}

console.log("Go!");

// Adding numbers in an array
console.log("Calculating Total");

const scores = [10, 20, 15, 25];
let total = 0

for (const score of scores) {
    total += score;
}

console.log("Total score:" + total);