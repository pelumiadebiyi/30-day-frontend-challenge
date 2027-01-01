// Selecting HTML elements to control
const heading = document.querySelector("#school-heading");
const message = document.querySelector("#welcome message");
const list = document.querySelector("#announcement-list");
const image = document.querySelector("#school-image");

// Changing the individual heading
heading.textContent = "Hello from JavaScript!";
heading.style.color = "teal";

// Adding CSS from a class
heading.classList.add("highlight");
heading.classList.remove("highlight");

// Changing an attribute
image.setAttribute("alt", "Our school logo");

// Creating the announcement
const item1 = document.createElement("li");
item1.textContent = "School resumes on Monday.";
list.append(item1);

const item2 = document.createElement("li");
item2.textContent = "Parents' Open Day is coming soon";
list.append(item2);

const item3 = document.createElement("li");
item3.textContent = "Registeration is open for new students.";
list.append(item3);

// Mood changer
heading.textContent = "Enjoy a peaceful day at DSS!";

document.body.classList.remove("happy-mood");
document.body.classList.add("calm-mood");