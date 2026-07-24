// js math object
let x = Math.PI;
document.write(x);// returns 3.141592653589793

x = Math.round(4.7);
document.write("<br>" + x);// returns 5

x = Math.random();
document.write("<br>" + x);// returns a random number between 0 and 1

x = Math.floor(4.7);
document.write("<br>" + x);// returns 4 ..after decimal doesnt count

x = Math.ceil(4.7);
document.write("<br>" + x);// returns 5 ..bcoz it returns the next number.
x=Math.ceil(-4.7);
document.write("<br>" + x); // returns -4 bvoz its the highest next  number 

x = Math.sqrt(64);
document.write("<br>" + x);// returns 8

x=Math.pow(8,2);
document.write("<br>" + x);// returns 64

x = Math.abs(-4.7);
document.write("<br>" + x);// returns 4.7

x = Math.min(0, 150, 30, 20, -8, -200);
document.write("<br>" + x);// returns -200

x = Math.max(0, 150, 30, 20, -8, -200);
document.write("<br>" + x);// returns 150

// some values of math (e,ln2,ln10,log2e,log10e)
let a = Math.E;
document.write("<br>"+ a);// returns 2.718281828459045

a=Math.LN2;
document.write("<br>"+ a);

a=Math.LN10;
document.write("<br>"+ a);

a=Math.log2;
document.write("<br>"+ a);

a=Math.log10;
document.write("<br>"+ a);

a=Math.LOG10E;
document.write("<br>"+ a);

a=Math.LOG2E;
document.write("<br>"+ a);


document.write("Number.MAX_VALUE: " + Number.MAX_VALUE + "<br>");
document.write("Number.MIN_VALUE: " + Number.MIN_VALUE + "<br>");
document.write("Number.POSITIVE_INFINITY: " + Number.POSITIVE_INFINITY + "<br>");
document.write("Number.NEGATIVE_INFINITY: " + Number.NEGATIVE_INFINITY + "<br>");
document.write("Number.NaN: " + Number.NaN + "<br>");


console.log(isFinite(100));       // true
console.log(isFinite(Infinity));  // false
console.log(isFinite("abc"));     // false


console.log(Number.isInteger(10));    // true
console.log(Number.isInteger(10.5));  // false

console.log(parseFloat("3.14"));     // 3.14
console.log(parseFloat("10px"));     // 10


console.log(parseInt("42"));         // 42
console.log(parseInt("42.99"));      // 42
console.log(parseInt("abc"));        // NaN

let num = 123456;
console.log(num.toExponential());     // "1.23456e+5"


let price = 9.876;
console.log(price.toFixed(2));        // "9.88"

let value = 123.456;
console.log(value.toPrecision(4));    // "123.5"

let n = 100;
console.log(n.toString());   // 100
