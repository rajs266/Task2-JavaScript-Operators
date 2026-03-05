// SECTION 1- Basic Arithmetic

console.log(25 + 4);
console.log(25 - 4);
console.log(25 * 4);
console.log(25 / 4);

console.log(100 % 30);

console.log(7 ** 2);

console.log(2 ** 5);

let a1 = 50;
console.log(a1 / 5);

console.log(45 % 6);

console.log(0.5 * 8);

console.log(75 - 200);

console.log(10 + 20 + 30);

console.log(9 % 2);


// SECTION 2- Increment / Decrement

let b1 = 5;
console.log(b1++);
// output: 5

console.log(b1);
// output: 6

let b2 = 5;
console.log(++b2);
// output: 6

console.log(b2);
// output: 6

let b3 = 10;
let c3 = b3++;
console.log(b3, c3);
// output: 11 10

let b4 = 10;
let c4 = ++b4;
console.log(b4, c4);
// output: 11 11

let b5 = 1;
let c5 = b5++ + b5++;
console.log(b5, c5);
// output: 3 3

let b6 = 1;
let c6 = ++b6 + ++b6;
console.log(b6, c6);
// output: 3 5

let b7 = 3;
b7 = b7++;
console.log(b7);
// output: 3

let b8 = 3;
b8 = ++b8;
console.log(b8);
// output: 4

let x1 = 5;
let y1 = --x1;
console.log(x1, y1);
// output: 4 4

let x2 = 5;
let y2 = x2--;
console.log(x2, y2);
// output: 4 5

let b9 = 2;
let c9 = b9++ + ++b9 + b9++;
console.log(b9, c9);
// output: 5 10

let b10 = 4;
let c10 = --b10 + b10-- + -b10;
console.log(b10, c10);
// output: 2 4

let b11 = 1;
let c11 = ++b11 + b11++ + ++b11;
console.log(b11, c11);
// output: 4 8

let b12 = 5;
let c12 = b12++ + b12++ + b12++ + b12++;
console.log(b12, c12);
// output: 9 26

let b13 = 10;
b13 += b13++;
console.log(b13);
// output: 20


// SECTION 3 - Assignment Operators

let n1 = 10;
n1 += 5;
console.log(n1);
// output: 15

let n2 = 20;
n2 -= 8;
console.log(n2);
// output: 12

let n3 = 7;
n3 *= 3;
console.log(n3);
// output: 21

let n4 = 40;
n4 /= 5;
console.log(n4);
// output: 8

let n5 = 25;
n5 %= 4;
console.log(n5);
// output: 1

let n6 = 5;
n6 += 3;
n6 *= 2;
console.log(n6);
// output: 16

let n7 = 10;
n7 -= 2;
n7 /= 4;
console.log(n7);
// output: 2

let n8 = 8;
n8 %= 3;
console.log(n8);
// output: 2

let n9 = 6;
n9 += n9;
console.log(n9);
// output: 12

let n10 = 2;
n10 *= n10 += 3;
console.log(n10);
// output: 10



// SECTION 4 - Comparison

console.log(5 == "5");
// output: true

console.log(5 === "5");
// output: false

console.log(0 == false);
// output: true

console.log(0 === false);
// output: false

console.log(null == undefined);
// output: true

console.log(null === undefined);
// output: false

console.log("10" > 5);
// output: true

console.log("2" > "10");
// output: true

console.log(true == 1);
// output: true

console.log(true === 1);
// output: false


// SECTION 5 - Logical Operators

console.log(true && false);

console.log(true || false);

console.log(false || false);

console.log(!true);

console.log(!(5 > 2));

console.log(5 > 3 && 10 > 5);

console.log(5 > 3 && 10 < 5);

console.log(5 < 3 || 10 < 5);

console.log(5 < 3 || 10 > 5);

console.log((5 > 2 && 3 > 1) || (10 < 2));


// SECTION 6 - Ternary

let age = 20;
console.log(age >= 18 ? "Adult" : "Minor");

let marks = 45;
console.log(marks >= 50 ? "Pass" : "Fail");

let checkNum = 7;
console.log(checkNum % 2 == 0 ? "Even" : "Odd");

let gradeMark = 85;
console.log(gradeMark > 90 ? "A" : gradeMark > 70 ? "B" : "C");

let posNum = -5;
console.log(posNum > 0 ? "Positive" : "Negative");


// SECTION 7 - String & Concatenation

console.log("Hello" + "World");

let firstName = "Raj";
let lastName = "kumar";
console.log(firstName+ "" +lastName);

console.log(`Full name: ${firstName}${lastName}`);

console.log("10" + 5);

console.log(5 + "10");


// SECTION 8 - Implicit Type Conversion

console.log("5" + 2);

console.log("5" - 2);

console.log("5" * 2);

console.log(true + 1);

console.log(false + "1");


// SECTION 9 - Explicit Conversion

console.log(Number("123"));

console.log(Number("abc"));

console.log(Number(true));

console.log(Boolean(""));

console.log(Boolean("hello"));




// Rapid Fire Round


// 1. Difference between == and ===

// ==  -> checks value only
// it didn't check datatype

// === -> checks value and datatype
// value and datatype both are same



// 2. Difference between a++ and ++a

// a++ -> post increment
// first use value, then increase

// ++a -> pre increment
// first increase value, then use



// 3. Falsy values in JavaScript

// false
// 0
// ""
// null
// undefined
// NaN



// 4. Why "5" - 2 works but "5" + 2 different

// "5" - 2 -> JavaScript converts "5" to number
// so result is 3

// "5" + 2 -> + operator joins string
// so result is "52"



// 5. Why null == undefined is true

// == is loose comparison
// JavaScript treats null and undefined as empty values
// so result is true