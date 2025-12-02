/*
Day Two Exercise
Programmer: IDORU George
Date: 2nd December, 2025
 */


// Exer 1: Concatenating strings using the + operator

// Defining variables with dealer information
const dealerName = "Karibu Groceries";
const location = "Arua City";
const product = "Rice";

// Concatenating using + operator
const message = "Dealer: " + dealerName + " | Location: " + location + " | Product: " + product;

// Printing the message to the console
console.log(message);

// Exer 2: Use template literals 

// Defining variables with dealer infor
const dealerName2 = "Karibu Groceries";
const location2 = "Arua City";
const product2 = "Rice";

// Using template literals
const message2 = `Dealer: ${dealerName2} | Location: ${location2} | Product: ${product2}`;

// Print the message to the console
console.log(message2);

// Exer 3: Check variable types and convert between types

// Defining a string with number inside
const numberString = "123";

// Using typeof method to find variable type
console.log(typeof numberString); 

// Converting it to a number using Number() method
const convertedNumber = Number(numberString);
console.log(convertedNumber); 
console.log(typeof convertedNumber); 

// Converting number back to string using String()
const backToString = String(convertedNumber);
console.log(backToString); 
console.log(typeof backToString); 

// Boolean conversion
console.log(Boolean("hello")); 
console.log(Boolean(""));     

// Exer 4: Practice common string methods

// Assigning a messy string to messyString variable
let messyString = "   hello world   ";

// trim() to remove leading and trailing empty space
let trimmed = messyString.trim();
console.log(trimmed); 

// toUpperCase() converts all letters to uppercase
let upper = trimmed.toUpperCase();
console.log(upper); 

// toLowerCase() converts all letters to lowercase
let lower = trimmed.toLowerCase();
console.log(lower); 

// split() breaks a string into an array based on a separator
let words = trimmed.split(" ");
console.log(words); 

// includes() checks if a string contains another string
console.log(trimmed.includes("world")); 
// replace() replaces part of a string with something else
let replaced = trimmed.replace("world", "JavaScript");
console.log(replaced); 
