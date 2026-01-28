//*Q1Create a variable username that may be empty. Use the OR operator to display "Guest" when username has no value

let username = "";

let displayName = username || "Guest";

console.log(displayName);


/* Q2. Nullish Coalescing
Create a variable age with a value of 0. Use the nullish coalescing operator to assign a default age of 18 only if age is null or undefined*/
// let age = 0;

// let displayAge = age ?? 18;  // ?? this checks if the value is null or undefined only. If it is null or undefined it uses the default value
// console.log(displayAge)

/* Q3 AND (&&) Operator 
Create a variable isLoggedIn. Use the AND operator to print "Welcome back" only when the user is logged in*/
let isLoggedIn = true
isLoggedIn && console.log("Welcome back"); // Here the AND operator will run the second part only if the first part is true

/*Q4 Tenary Operator
Create a variable score. Use the ternary operator to decide whether thge student Passes or Fails(pass mark is 50)*/
// let score = 65;  
let score = 40;
let result = score >= 50 ? "Pass" : "Fail";
console.log(result);

/*Q5 NOT (!) Operator
Create a variable hasPassword. Use the NOT operator to check if the user does not have a password. */
let hasPassword = false;

if(!hasPassword) {
    console.log("User does not have a password")
} // !hasPassword becomes true if the user does not have a password

/*Q6 Double NOT (!!) 
Create a variable email. Use double NOT to convert the value into a boolean and display the results*/

let email = "eunice@gmail.com";
let hasEmail = !!email; // This sign ask JavaScript if there is something or value inside or it is empty
console.log(hasEmail)

/*Q7 Plus (+) Operator
Create a variable price as a string (example "150"). Convert it to a number using the plus operator and add 50*/
let price = "150";

let total = +price + 50;
console.log(total);

/*Q8 Equality Operators
Create two variables: one number, one string with the same value . Compare them using ==  === */
let num = 200;  // number
let str = "200"  // string
console.log(num == str); // this is a loose equality that checks if the values are the same after converting types//

console.log(num === str);// this checks if both value AND type are the same. 


/*Q9 Type of Operator
Create variables of different data types: number, string, boolean, undefined. Use typeof to display their types.*/

let age = 35;
console.log(typeof age);

let name = "Miss Florence";
console.log(typeof name);

let isStudent = true; 
console.log(typeof isStudent);

let doctors;
console.log(typeof doctors);

/*Q10 Create a variable token. Use an operator to print "Access Granted" only if the token exists.*/
let token  = "qwe456";

token && console.log("Access Granted"); // if this is true then print Access granted

/*Bonus Question*
Check if a variable balance is greater than 0. If true, print "You can withdraw"*/
let balance = 30;

balance > 0 && console.log("You can withdraw");
