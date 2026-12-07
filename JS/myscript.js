/*
//OPERATORS
let a = 10 , b=3;
//Logical: && (and), || (or), ! (not)
console.log("a > 5 && b > 5 : " + (a > 5 && b > 5)) // false
console.log("a > 5 || b > 5 : " + (a > 5 || b > 5)) // false

console.log("!(a > 5)       : " + !(a > 5)) // Reverse the result

//if (a > b) {
//    alert(a+ " is greater than " +b)}

//switch
switch(new Date().getDate()) {
    case 1:
        day = "Monday";
        break;
    case 2:
        day = "Tuesday";
        break;
    case 3:
        day = "Wednesday";
        break;
    case 4:
        day = "Thursday";
        break;
    case 5:
        day = "Friday";
        break;
    case 6:
        day = "Saturday";
        break;
    case 7:
        day = "Sunday";
        break;
}
console.log(day)

// Variable & DATA TYPES
const academy = "Faith Info Tech Academy";
console.log(academy)
let age = 20;
let iSTrainee = true;
let City;
let phone = null;
// Array
const subjects = ["Maths","Science","English"]
console.log(subjects)

// Object
const person = {name:"Anu", age:20};
console.log(person)

age = 21;
//academy = "Tech Academy";
console.log(age)

// Arithmetic: + - *  % (remainder) ** (power)
// Task print all mathematic operations
console.log(a+b)
console.log(a-b)
console.log(a*b)
console.log(a/b)

// Comparison operator > < ===, ==
console.log("a > b  :" + (a != b)); // ! = Not Equal
console.log("a === 10: " + (a === 10))
console.log("5" === '5' + ('5' ==="5"))

// function
function add(a,b){
    return a + b;
};
console.log(add(5,5));

myItems = ['Milk','Bread','Butter']
myItems.forEach(element => {
    //alert(element)
});
*/

// Class and Objects
// Constructor, this

class Person{
    // Constructor
    constructor(name,age) {
        this.name = name,
        this.age = age
    }
    // Methods
    greet(){
        return "Hello!" + " "+ this.name;
    }
}

// Create an Object -- instance
new Person("Tom",25); //anonymous object

const firstEmployee = new Person("Sanjay",36);
console.log(firstEmployee.greet())
