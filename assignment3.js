/*Question 
Creating variable to store my name ,  age and whether i am a student or not*/
let name = "Eunice";
console.log(name);

let age = 25;
console.log(age);

let isStudent = true;
console.log(isStudent);

/*Question 2
Creating an array containingf three different colors*/
let colors = ["Orange","Green","Yellow"]
console.log(colors);

//Print the first Color//
console.log(colors[0]);

//Print the second color//
console.log(colors[1]);

/*Question 3
Array length*/
//How many animals are in the array//
let animals = ["cat", "ox", "camel", "dog"];
console.log(animals.length); // 

//Print the last animal in the array//
let index = animals.length- 1;
console.log(index);

/*Question 4
Changing array values*/
let cities = ["Accra", "Kumasi", "Takoradi"]
//Change the third city//
cities[2] = "Ho"
console.log(cities);

/*Question 5
Adding Items to an array*/
//Adding one or more fruit to the array//
let fruits = ["Apple", "Mango"]
fruits.push("Pineapple", "Banana");
console.log(fruits)

/*Question 6
Array containing mixed data*/
let mixedData = [34, "Good" ,false]
console.log(mixedData)


/*Question 7 
Understanding array index*/
let numbers = [1,3,5,7];
console.log(numbers[0]);
console.log(numbers[2]);


//Why arrays start counting from index 0 instead of 1//
//This is because computers start counting memory positions from zero//