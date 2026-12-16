

// chapters17-20
// ARRAYS AND LOOP 

//   Q1  
// let multiarray  = [ ] ;

//   Q2
// let matrix = [
//     [0,1,2,3]
//     [1,0,1,2]
//     [2,1,0,1]

// ];

    // Q3

// for (let i = 1 ; i <= 10; i++) {
//     document.write(i + "<br>")
// }

// Q4
// let tableNumber = Number(prompt("Enter a number to show its multiplication table"));
// let tableLength = Number(prompt("Enter length multiplication table"));

// document.write("Multiplication table of " + tableNumber + "<br>");
// document.write("Length " + tableLength + "<br><br>");

// for (let i = 1; i <= tableLength; i++) {
//   document.write(tableNumber + " x " + i + " = " + (tableNumber * i) + "<br>");
// }

// Q5
// var fruits = ["apple", "banana", "mango", "orange", "strawberry"];

// for (var i = 0; i < fruits.length; i++) {
//     document.write(fruits[i] + "<br>");
// }

// document.write("<br>");

// for (var i = 0; i < fruits.length; i++) {
//     document.write("Element at index " + i + " is " + fruits[i] + "<br>");
// }


// // Q6
// // a. Counting
// document.write("<h3>Counting:</h3>");
// for (var i = 1; i <= 15; i++) {
//     document.write(i + ", ");
// }

// // b. Reverse counting
// document.write("<h3>Reverse counting:</h3>");
// for (var i = 10; i >= 1; i--) {
//     document.write(i + ", ");
// }

// // c. Even
// document.write("<h3>Even:</h3>");
// for (var i = 0; i <= 20; i += 2) {
//     document.write(i + ", ");
// }

// // d. Odd
// document.write("<h3>Odd:</h3>");
// for (var i = 1; i <= 19; i += 2) {
//     document.write(i + ", ");
// }

// // e. Series
// document.write("<h3>Series:</h3>");
// for (var i = 2; i <= 20; i += 2) {
//     document.write(i + "k, ");
// }


// // Q7
// var A = ["cake", "apple pie", "cookie", "chips", "patties"];
// var userInput = prompt("Welcome to ABC Bakery. What do you want to order sir/ma'am?").toLowerCase();
// var found = false;

// for (var i = 0; i < A.length; i++) {
//     if (A[i] === userInput) {
//         document.write(userInput + " is <b>available</b> at index " + i + " in our bakery");
//         found = true;
//         break;
//     }
// }

// if (found === false) {
//     document.write("We are sorry. " + userInput + " is <b>not available</b> in our bakery");
// }


// Q8
var numbers = [24, 53, 78, 91, 12];
var largest = numbers[0];

for (var i = 1; i < numbers.length; i++) {
    if (numbers[i] > largest) {
        largest = numbers[i];
    }
}

document.write("Array items: " + numbers + "<br>");
document.write("The largest number is " + largest);


// // Q9
// var numbers2 = [24, 53, 78, 91, 12];
// var smallest = numbers2[0];

// for (var i = 1; i < numbers2.length; i++) {
//     if (numbers2[i] < smallest) {
//         smallest = numbers2[i];
//     }
// }

// document.write("Array items: " + numbers2 + "<br>");
// document.write("The smallest number is " + smallest);


// // Q10
// for (var i = 5; i <= 100; i += 5) {
//     document.write(i + ", ");
// }