//Question No :1
var a = 10;

console.log("Result:");
console.log("The value of a is: " + a);

console.log("-----------------------------");

console.log("The value of ++a is: " + (++a));
console.log("Now the value of a is: " + a);

console.log();

console.log("The value of a++ is: " + (a++));
console.log("Now the value of a is: " + a);

console.log();

console.log("The value of --a is: " + (--a));
console.log("Now the value of a is: " + a);

console.log();

console.log("The value of a-- is: " + (a--));
console.log("Now the value of a is: " + a);
// Question No : 2
var a = 2, b = 1;

var result = --a - --b + ++b + b--;

console.log("a = " + a);
console.log("b = " + b);
console.log("result = " + result);

//Question No: 3
let username = prompt("Enter your name")
alert("hello " +username + "! Welcome")

//Question No :5


let num = prompt("Enter a number for multiplication table:", 5);

// If user enters nothing, use default value = 5
if (num === null || num.trim() === "" || isNaN(num)) {
    num = 5;
} else {
    num = Number(num);
}

document.write("<h2>Table of " + num + "</h2>");

for (let i = 1; i <= 10; i++) {
    document.write(num + " x " + i + " = " + (num * i) + "<br>");
}

//Question no : 6
// Taking 3 subject names from user
let sub1 = prompt("Enter first subject name:");
let sub2 = prompt("Enter second subject name:");
let sub3 = prompt("Enter third subject name:");

// Total marks for each subject
let totalMarksEach = 100;

// Taking obtained marks
let obt1 = Number(prompt("Enter obtained marks for " + sub1 + ":"));
let obt2 = Number(prompt("Enter obtained marks for " + sub2 + ":"));
let obt3 = Number(prompt("Enter obtained marks for " + sub3 + ":"));

// Calculating totals
let totalMarks = totalMarksEach * 3;
let obtainedTotal = obt1 + obt2 + obt3;
let percentage = (obtainedTotal / totalMarks) * 100;

// Displaying result in a table
document.write("<table border='1' cellpadding='8'>");
document.write("<tr><th>Subject</th><th>Total Marks</th><th>Obtained Marks</th><th>Percentage</th></tr>");

document.write("<tr><td>" + sub1 + "</td><td>100</td><td>" + obt1 + "</td><td>" + (obt1 + "%") + "</td></tr>");
document.write("<tr><td>" + sub2 + "</td><td>100</td><td>" + obt2 + "</td><td>" + (obt2 + "%") + "</td></tr>");
document.write("<tr><td>" + sub3 + "</td><td>100</td><td>" + obt3 + "</td><td>" + (obt3 + "%") + "</td></tr>");

document.write("<tr><th>Total</th><th>300</th><th>" + obtainedTotal + "</th><th>" + percentage.toFixed(2) + "%</th></tr>");
document.write("</table>");

//chapter 9-12
//Question No :1
let city = prompt("enter your city name");
if (city.to === "Karachi") {
    alert("Welcome to city of lights");    
}    
else {
    alert("Welcome");
}
// Question No : 2
var gender = prompt("Enter your gender (male/female):");

if (gender.toLowerCase() === "male") {
    alert("Good morning sir");
} 
else if (gender.toLowerCase() === "female") {
    alert("Good morning ma'am");
} 
else {
    alert("Invalid gender");
}
// Question no : 3
var color = prompt("Enter traffic signal color (red/yellow/green):");

color = color.toLowerCase();  // Taake RED, red, Red sab same ho jayen

if (color === "red") {
    alert("Must stop");
}
else if (color === "yellow") {
    alert("Ready to move");
}
else if (color === "green") {
    alert("Move now");
}
else {
    alert("Invalid color");
}
// Question no : 4
var fuel = prompt("Enter remaining fuel in car (in litres):");

// String ko number mein convert karna
fuel = parseFloat(fuel);

if (fuel < 0.25) {
    alert("Please refill the fuel in your car");
} else {
    alert("Fuel is enough");
}
// Question No : 5 
var number = +prompt("Enter a number:");

if (num % 3 === 0) {
    alert("The number is divisible by 3");
} else {
    alert("The number is NOT divisible by 3");
}
//Question No : 6
var number = +prompt("Enter a number:");

if (num % 2 === 0) {
    alert("The number is even");
} else {
    alert("The number is odd") 
}


