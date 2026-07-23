
// Part 1:

// Q1
let num = Number("123");
console.log(num + 7);

//=================================

// Q2
let value = 0;

if (value) {
    console.log("Valid");
} else {
    console.log("Invalid");
}

//==================================

// Q3
for (let i = 1; i <= 10; i++) {

    if (i % 2 != 0) {
        console.log(i);
    }

}

// ==============================

// Q4
let numbers = [1, 2, 3, 4, 5];

let evenNumbers = numbers.filter(function (num) {
    return num % 2 == 0;
});

console.log(evenNumbers);

// ==============================

// Q5
let arr1 = [1, 2, 3];
let arr2 = [4, 5, 6];

let merged = [...arr1, ...arr2];

console.log(merged);

// ==============================

// Q6
let day = 2;

switch (day) {

    case 1:
        console.log("Sunday");
        break;

    case 2:
        console.log("Monday");
        break;

    case 3:
        console.log("Tuesday");
        break;

    case 4:
        console.log("Wednesday");
        break;

    case 5:
        console.log("Thursday");
        break;

    case 6:
        console.log("Friday");
        break;

    case 7:
        console.log("Saturday");
        break;

    default:
        console.log("Invalid");
}

// ==============================

// Q7
let words = ["a", "ab", "abc"];

let lengths = words.map(function (word) {
    return word.length;
});

console.log(lengths);

// ==============================

// Q8
function checkNumber(num) {

    if (num % 3 == 0 && num % 5 == 0) {
        return "Divisible by both";
    }

    return "Not divisible by both";
}

console.log(checkNumber(15));

// ==============================

// Q9
const square = (num) => {
    return num * num;
};

console.log(square(5));

// ==============================

// Q10
const person = {
    name: "John",
    age: 25
};

function showPerson(person) {

    const { name, age } = person;

    return name + " is " + age + " years old";
}

console.log(showPerson(person));

// ==============================

// Q11
function sum(...numbers) {

    let total = 0;

    for (let i = 0; i < numbers.length; i++) {
        total += numbers[i];
    }

    return total;
}

console.log(sum(1, 2, 3, 4, 5));

// ==============================

// Q12
function getMessage() {

    return new Promise(function (resolve) {

        setTimeout(function () {

            resolve("Success");

        }, 3000);

    });

}

getMessage().then(function (result) {
    console.log(result);
});

// ==============================

// Q13
function largestNumber(arr) {

    let largest = arr[0];

    for (let i = 1; i < arr.length; i++) {

        if (arr[i] > largest) {
            largest = arr[i];
        }

    }

    return largest;
}

console.log(largestNumber([1, 3, 7, 2, 4]));

// ==============================

// Q14
let user = {

    name: "John",
    age: 30

};

console.log(Object.keys(user));

// ==============================

// Q15
function splitWords(text) {

    return text.split(" ");

}

console.log(splitWords("The quick brown fox"));



// Part 2

// Q1:
// forEach works only with arrays and executes a function for each element.
// It cannot use break or continue.
// for...of is a loop that works with arrays, strings, and other iterables.
// It supports break and continue.
// Use forEach for simple array operations.
// Use for...of when you need more control over the loop.


// Q2:
// Hoisting means JavaScript moves declarations to the top before execution.
// Variables declared with var are hoisted and initialized with undefined.
// let and const are also hoisted, but they cannot be used before declaration.
//
// Example:
// console.log(a); // undefined
// var a = 10;
//
// The Temporal Dead Zone (TDZ) is the time before a let or const variable is declared.
// Accessing it before declaration causes a ReferenceError.


// Q3:
// == compares values after type conversion.
// === compares both value and data type.
//
// Example:
// 5 == "5"   // true
// 5 === "5"  // false


// Q4:
// try is used to write code that may throw an error.
// catch is used to handle the error without stopping the program.
// It is important in async operations because API requests or Promises may fail,
// and try-catch helps handle these errors safely.


// Q5:
// Type Conversion is changing a value from one type to another manually.
//
// Example:
// Number("10") // 10
//
// Type Coercion is automatic type conversion done by JavaScript.
//
// Examples:
// "5" + 2 // "52"
// "5" - 2 // 3