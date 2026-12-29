// Function 1: Greeting (Adding parameters and variables)
function greet(name = "Friend") {
    console.log ("Hello, " + name + "!");
}

// Calling the function (Adding arguements) 
greet("Pelumi");
greet();

// Functions with multiple parameters and return

// Function 2: Addition 
function add(a,b) {
    return a + b;
}

const result = add(500, 300);
console.log("Addition result:", result);

// Calculating Discount
function calculateDiscount(price,percent) {
    return price - (price * percent / 100);
}

const discountedPrice = calculateDiscount(5000, 10);

console.log("Discounted price:", discountedPrice);

// Checking Age
function isAdult(age) {
    return age >= 18;
}

const age = 16;

if (isAdult(age)) {
    console.log("You are an adult.");
} else {
    console.log("You are not an adult.");
}
console.log(isAdult(25));
console.log(isAdult(15));

// Arrow Functions
const addNumbers = (a, b) => a + b;

console.log(addNumbers(20, 30));

