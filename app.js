// ASSIGNEMNT 21-25
// Question 01
// var firstname = prompt("Enter your First Name");
// var lastname = prompt("Enter your Second Name");

// var fullname = firstname + " " + lastname;

// alert("Hello, " + fullname + "! Welcome!");

// Question 2
// var mobilemodel = prompt("Enter Your Favourite Mobile Phone Model:");
// var lengthofInput = mobilemodel.length;
// document.writeln("<h2>Your Favourite Mobile model is: " + mobilemodel + "</h2></br>");
// document.writeln("<h3>Length Of input: " + lengthofInput + "</h3>");

// Question 03

// var word = "Pakistani";
// var index = word.indexOf("n");

// document.writeln("<h2>String: " + word + "</h2>");
// document.writeln("<h3>Index of 'n' : " + index + "</h3>")

// Question 04
// var word = "hello world";
// var lastindex = word.lastIndexOf("l");
// document.writeln("<h2>String: "+word+ "</h2>");
// document.writeln("<h3>Last index of 'l' is: "+lastindex+ "</h3");

// Question 05
// var word = "Pakistani";
// var charAtindex = word.charAt(3);
// document.writeln("<h2>String: " + word + "</h2>")
// document.writeln("<h3>Char at index 3: " + charAtindex + "</h3>")


// Question 06
// var firstName = prompt("Enter your first name:");
// var lastName = prompt("Enter your last name:");

// var fullName = firstName.concat(" ", lastName);

// document.write("<h2>Hello, " + fullName + "! Welcome!</h2>");

//QUESTION 07

// var city = "Hyderabad";

// var newCity = city.replace("Hyder", "Islam");

// document.write("<h2>City: " + city + "</h2>");
// document.write("<h3>After replacement: " + newCity + "</h3>");

//QUESTION 08

// var message =
//   "Ali and Sami are best friends. They play cricket and football together.";

// var newMessage = message.replace(/and/g, "&");

// document.write("<h2>Original Message:</h2>" + message + "<br><br>");
// document.write("<h2>After Replacement:</h2>" + newMessage);

//QUESTION 09

// var str = "472";

// var num = Number(str);

// document.write("<h2>Value: " + str + "</h2>");
// document.write("Type: " + typeof str + "<br><br>");

// document.write("<h2>Value: " + num + "</h2>");
// document.write("Type: " + typeof num);

//QUESTION 10

// var userInput = prompt("Enter any text:");

// var upperCaseInput = userInput.toUpperCaseCase();

// document.write("<h2>User Input: " + userInput + "</h2>");
// document.write("<h2>Upper Case: " + upperCaseInput + "</h2>");

//QUESTION 11

// var userInput = prompt("Enter any text:");

// var words = userInput.toLowerCase().split(" ");
// for (var i = 0; i < words.length; i++) {
//   words[i] = words[i].charAt(0).toUpperCase() + words[i].slice(1);
// }
// var titleCaseInput = words.join(" ");

// document.write("<h2>User Input: " + userInput + "</h2>");
// document.write("<h2>Title Case: " + titleCaseInput + "</h2>");

//QUESTION 12

// var num = 35.36;

// var str = num.toString();

// var result = str.replace(".", "");

// document.write("<h2>Number: " + num + "</h2>");
// document.write("<h2>Result: " + result + "</h2>");

//QUESTION 13

// // Take user input
// var username = prompt("Enter your username:");

// // Check for invalid characters using ASCII codes or symbols
// var isValid = true;

// for (var i = 0; i < username.length; i++) {
//   var charCode = username.charCodeAt(i);
//   if (
//     charCode === 33 ||
//     charCode === 44 ||
//     charCode === 46 ||
//     charCode === 64
//   ) {
//     isValid = false;
//     break;
//   }
// }

// // Show result
// if (isValid) {
//   document.write("<h2>Username is valid: " + username + "</h2>");
// } else {
//   alert("Please enter a valid username without special symbols [@ . , !]");
// }

//QUESTION 14

// // Array of items
// var A = ["cake", "apple pie", "cookie", "chips", "patties"];

// // Take user input
// var userInput = prompt("Welcome to ABC Bakery. What do you want to order?");

// // Convert input to lowercase for case-insensitive comparison
// userInput = userInput.toLowerCase();

// // Check if the item exists in the array
// var index = A.indexOf(userInput);

// // Show result
// if (index !== -1) {
//   document.write(
//     "<h2>" +
//       userInput +
//       " is available at index " +
//       index +
//       " in our bakery.</h2>"
//   );
// } else {
//   document.write(
//     "<h2>We are sorry. " + userInput + " is not available in our bakery.</h2>"
//   );
// }

//QUESTION 15

// // Take user input
// var password = prompt("Enter your password:");

// // Condition flags
// var isValid = true;
// var hasLetter = false;
// var hasNumber = false;

// // Condition 1: At least 6 characters long
// if (password.length < 6) {
//   isValid = false;
// }

// // Condition 2: Should not start with a number
// if (!isNaN(password.charAt(0))) {
//   isValid = false;
// }

// // Check each character for letters and numbers
// for (var i = 0; i < password.length; i++) {
//   var charCode = password.charCodeAt(i);

//   // Check if character is a letter (A-Z or a-z)
//   if (
//     (charCode >= 65 && charCode <= 90) ||
//     (charCode >= 97 && charCode <= 122)
//   ) {
//     hasLetter = true;
//   }

//   // Check if character is a digit (0-9)
//   if (charCode >= 48 && charCode <= 57) {
//     hasNumber = true;
//   }
// }

// // Final check: must have both letters and numbers
// if (!(hasLetter && hasNumber)) {
//   isValid = false;
// }

// // Show result
// if (isValid) {
//   document.write("<h2>Password is valid!</h2>");
// } else {
//   alert(
//     "Invalid password! It must:\n- Be at least 6 characters long\n- Not start with a number\n- Contain both letters and numbers."
//   );
// }

//QUESTION 16

// var university = "University of Karachi";

// var arr = university.split("");

// for (var i = 0; i < arr.length; i++) {
//   document.write(arr[i] + "<br>");
// }

//QUESTION 17

// var userInput = prompt("Enter any text:");

// var lastChar = userInput.charAt(userInput.length - 1);

// document.write("<h2>User Input: " + userInput + "</h2>");
// document.write("<h2>Last Character: " + lastChar + "</h2>");

//QUESTION 18

// // Given string
// var text = "The quick brown fox jumps over the lazy dog";

// // Convert to lowercase for case-insensitive matching
// var lowerText = text.toLowerCase();

// // Split into words
// var words = lowerText.split(" ");

// // Counter
// var count = 0;

// // Loop through words and count "the"
// for (var i = 0; i < words.length; i++) {
//   if (words[i] === "the") {
//     count++;
//   }
// }

// // Display the result
// document.write("<h2>Text: " + text + "</h2>");
// document.write(
//   "<h2>There are " + count + " occurrence(s) of the word 'the'.</h2>"
// );





// ASSIGNEMNT 26-30

//QUESTION 01

// var num = prompt("Enter A Positive Integer");

//a. number
// document.write("<h1>" + "Number: " + num + "<br>");

//b. round off value
// document.write("Round Of Value: " + Math.round(num) + "<br>");

//c. floor value
// document.write("Floor Value: " + Math.floor(num) + "<br>");

//d. ceil value
// document.write("Ceil Value: " + Math.ceil(num) + "<br>");

//QUESTION 02

// var num = prompt("Enter A Negative Integer");

//a. number
// document.write("<h1>" + "Number: " + num + "<br>");

//b. round off value
// document.write("Round Of Value: " + Math.round(num) + "<br>");

//c. floor value
// document.write("Floor Value: " + Math.floor(num) + "<br>");

//d. ceil value
// document.write("Ceil Value: " + Math.ceil(num) + "<br>");

//QUESTION 03

// Take input from user
// var number = prompt("Enter a number:");

// Get absolute value
// var absoluteValue = Math.abs(number);

// Display result
// document.write("<h1>" + "Absolute value of " + number + " is " + absoluteValue);

//QUESTION 04

// Generate random number between 1 and 6
// var diceValue = Math.floor(Math.random() * 6) + 1;

// Display result in browser
// document.write("<h1>" + "You rolled a dice and got: " + diceValue);

//QUESTION 05

// var toss = Math.floor(Math.random() * 3);

// var result = ["Heads", "Tails", "None"];

// document.write("<h1>" + result[toss]);

//QUESTION 06

// var num = Math.floor(Math.random() * 100);

// document.write("<h1>" + "Random Number Between 1 And 100 Is: " + num);

//QUESTION 07

// var userInput = prompt(
//   "Enter your weight (e.g., 50, 50kgs, 50.2kgs, 50.2kilograms):"
// );

// let weight = parseFloat(userInput);

// document.write("<h1>" + "Your weight is: " + weight + " kilograms");

//QUESTION 08

// var secretNumber = 10;

// var userInput = +prompt("Enter a number between 1 and 10");

// if (secretNumber === userInput) {
//   document.write("<h1>" + "Congratulations! You Guessed The Secret Number");
// } else {
//   document.write("<h1>" + "Try Again! You Didn't Guessed The Secret Number");
// }









//ASSIGNMENT 31-34

//QUESTION 01

// var time = new Date();

// document.write("<h2>" + time);

//QUESTION 02

// var day = new Date();
// var dayString = day.toString();

// var currentMonth = dayString.slice(4, 7);

// alert("Current Month: " + currentMonth);

//QUESTION 03

// var day = new Date();
// var dayString = day.toString();

// var today = dayString.slice(0, 3);

// alert("Current Day: " + today);

//QUESTION 04

// var today = new Date();
// var dayNumber = today.getDay();

// if (dayNumber === 0 || dayNumber === 6) {
//   alert("It's Fun day");
// } else {
//   alert("It's a working day");
// }

//QUESTION 05

// var today = new Date();
// var dayNumber = today.getDate();

// if (dayNumber === 1 || dayNumber === 15) {
//   alert("First fifteen days of the month");
// } else {
//   alert("Last days of the month");
// }

//QUESTION 06

// var now = new Date();

// // Elapsed milliseconds since Jan 1, 1970
// var msSince1970 = now.getTime();

// // Elapsed minutes since Jan 1, 1970
// var minutesSince1970 = msSince1970 / (1000 * 60);

// // Write to the page
// document.write("Current Date: " + now + "<br>");
// document.write(
//   "Elapsed milliseconds since January 1, 1970: " + msSince1970 + "<br>"
// );
// document.write("Elapsed minutes since January 1, 1970: " + minutesSince1970);

//QUESTION 07

// var now = new Date();

// var time = now.getHours();

// if (time > 1 && time < 12) {
//   alert("It's AM");
// } else {
//   alert("It's PM");
// }

//QUESTION 08

// var laterDate = new Date(2020, 11, 31); // month index 11 = December

// document.write("Later Date: " + laterDate);

//QUESTION 09

// // 1st Ramadan was on June 18, 2015
// var ramadanStart = new Date(2025, 2, 1); // month index 5 = June

// // Current date/time
// var now = new Date();

// // Calculate difference in milliseconds
// var diffMs = now.getTime() - ramadanStart.getTime();

// // Convert to days (1000 ms * 60 sec * 60 min * 24 hr)
// var diffDays = diffMs / (1000 * 60 * 60 * 24);

// alert("Number of days past since 1st Ramadan: " + Math.floor(diffDays));

//QUESTION 10

// var referenceDate = new Date(); // current date/time

// // Beginning of 2025 = 1 January 2025 00:00:00
// var start2025 = new Date(2025, 0, 1); // month index 0 = January

// // Difference in milliseconds
// var diffMs = referenceDate.getTime() - start2025.getTime();

// // Convert milliseconds to seconds
// var diffSeconds = diffMs / 1000;

// // Display in browser
// document.write(
//   "Seconds elapsed between reference date (" +
//     referenceDate +
//     ") and beginning of 2025: " +
//     "<b>" +
//     diffSeconds
// );

//QUESTION 11

// var currentDate = new Date();

// // Extract the current hours
// var hours = currentDate.getHours();

// // Reset the date object one hour ahead
// currentDate.setHours(hours + 1);

// // Display the updated date object in your browser
// document.write("Updated Date and Time: " + currentDate);

//QUESTION 12

// // Create a Date object for the current date and time
// var currentDate = new Date();

// // Reset the date to 100 years back
// currentDate.setFullYear(currentDate.getFullYear() - 100);

// // Show the date in an alert box
// alert("Date 100 years back: " + currentDate);

//QUESTION 13

// // Ask the user about their age
// var age = +prompt("Please enter your age:");

// // Get the current year
// var currentYear = new Date().getFullYear();

// // Calculate birth year
// var birthYear = currentYear - age;

// // Show birth year in the browser
// document.write("Your birth year is: " + birthYear);

//QUESTION 14

// // K-Electric Bill Generator

// // a. Customer Name
// var customerName = prompt("Enter Customer Name:");

// // b. Current Month
// var monthNames = [
//   "January",
//   "February",
//   "March",
//   "April",
//   "May",
//   "June",
//   "July",
//   "August",
//   "September",
//   "October",
//   "November",
//   "December",
// ];
// var currentMonth = monthNames[new Date().getMonth()];

// // c. Number of units
// var units = +prompt("Enter Number of Units:");

// // d. Charges per unit
// var chargesPerUnit = +prompt("Enter Charges per Unit:");

// // e. Net Amount Payable (within Due Date)
// var netAmount = units * chargesPerUnit;

// // f. Late Payment Surcharge
// var latePaymentSurcharge = +prompt("Enter Late Payment Surcharge:");

// // g. Gross Amount Payable (after Due Date)
// var grossAmount = netAmount + latePaymentSurcharge;

// // Display in browser
// document.write("<h1>K-Electric Bill</h1>");
// document.write("Customer Name: <b>" + customerName + "</b><br>");
// document.write("Month: <b>" + currentMonth + "</b><br>");
// document.write("Number of Units: <b>" + units.toFixed(2) + "</b><br>");
// document.write(
//   "Charges per Unit: <b>" + chargesPerUnit.toFixed(2) + "</b><br><br>"
// );

// document.write(
//   "Net Amount Payable (within Due Date): <b>" +
//     netAmount.toFixed(2) +
//     "</b><br>"
// );
// document.write(
//   "Late Payment Surcharge: <b>" + latePaymentSurcharge.toFixed(2) + "</b><br>"
// );
// document.write(
//   "Gross Amount Payable (after Due Date): <b>" +
//     grossAmount.toFixed(2) +
//     "</b><br>"
// );
