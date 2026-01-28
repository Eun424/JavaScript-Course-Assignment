/*What is data type in JavaScript
//Data type defines the kind of value a variable can hold and how that value behaves in the program. */

/*List six(6) primitive data types in JavaScript
 Number
 BigInt
 String
 Boolean
 Null
 undefined
 */

 /*What is the difference between null and undefined
 Null is an assigned value that represents an intentional absence of value, while undefined means a variable has been declared but has not yet been assigned any value. */


 /*What does the typeof operator do?
 The typeof operator returns the data type of a JavaScript variable.*/


/*What is a symbol in JavaScript
It is used to represents a unique and immutable identifier*/


//PART B//
/*Write the data type of each value
"JavaScript" - String
100 - Number
false - Boolean
undefined - Undefined
null - Object
{name: "Ama" age:20} - object
[1,2,3]  - Array
10n - BigInt
Symbol("id") - Symbol*/

//PART C//
/*Declare variables with different data types
Comparing data types*/
let x = 5;
let y = "5";

console.log(x, typeof x);
console.log(y, typeof y);
 //x and y are not the same number and string//

 //Type conversion//
 //let value = "30"//
 //Converting value to a number//
let value = "30"
let result = Number(value)
console.log(result);
console.log(typeof result);

//Symbol//
let id1 = Symbol("id");
let id2 = Symbol("id");

console.log(id1 === id2)

//There id1 and id2 are not equal//
//This is because each symbol is unique//


//PART D//
/* True or false
JavaScript is a strongly typed language - false

typeof null returns "object"  - True

Arrays are objects in JavaScript  - True

Two Symbols with the same description are equal - False

BigInt is used for very large numbers - True*/


//PART E//
let name = "Edward";
let age = 25;
let id = Symbol("userID");
console.log(`My name is ${name}, I am ${age} years old, and my id is unique.`)