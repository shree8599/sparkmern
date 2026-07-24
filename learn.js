// document.write("Hello, World!");
// document.write("<br>");

// let text = "  hello ";
// document.write(text.length);
// document.write("<br>");
// document.write(text.toUpperCase());
// document.write("<br>");
// document.write(text.toLowerCase());
// document.write("<br>");
// document.write(text.charAt(0));
// document.write("<br>");
// document.write(text.indexOf("e"));
// document.write("<br>");
// document.write(text.replace("h", "H"));
// document.write("<br>");
// document.write(text.split(""));
// document.write("<br>");
// document.write(text.substring(1, 4));
// document.write("<br>");
// document.write(text.trim());
// document.write("<br>");
// document.write(text.trim().length);
// document.write("<br>");
// document.write(text.slice(1, 4));
// document.write("<br>");
// document.write(text.startsWith("h")); // boolean value
// document.write("<br>");
// document.write(text.endsWith("o"));  // boolean value
// document.write("<br>");
// document.write(text.repeat(2));
// document.write("<br>");
// let num = 5;
// document.write(num.toString());
// document.write("<br>");
// let num2 = 3;
// document.write(num2.toString());
// document.write("<br>");
// let num3 = num.toString() + num2.toString();
// document.write(num3);

// // function calling
// document.write("<br>");
// function greet(name) {
//     return "Hello, " + name + "!";
// }

// document.write(greet("Alice"));
// document.write("<br>");

// function add(a, b) {
//     return a + b;
// }
// document.write(add(5, 3));

// document.write("<br>");
// function multiply(a, b) {
//     return a * b;
// }
// document.write(multiply(5, 3));
// document.write("<br>");
// function add(a, b) {
//     return a + b;
// }
// document.write(add(5));// NaN because b is undefined
// document.write("<br>");
// function multiply(a=0, b) {
//     return a * b;
// }
// document.write(multiply(5, 3));// 15
// document.write("<br>");
// document.write(multiply(5));// NaN because b is undefined and a is 5
// document.write("<br>");

// function sum(...numbers) {
//     let total = 0;
//     for (let n of numbers) {
//         total += n;
//     }
//     return total;
// }
// document.write(sum(1, 2, 3, 4, 5));// 15
// document.write("<br>");

// let person={
//     name: "John",
//     age: 30,}
//     function updateAge(newAge) {
//         person.age = newAge;
//     }
//     document.write("Before update: " + person.age);
//     document.write("<br>");
//     updateAge(35);
//     document.write("After update: " + person.age);

//     //anonymous function - arrow function
//     let greet = (name) => {
//         return "Hello, " + name + "!";
//     };
//     document.write("<br>");
//     document.write(greet("Alice"));

//     document.write("<br>");

    // objects 
    const person1 = {
        firstName: "John",
        lastName: "Doe",
    };
 document.write("<br>");
 document.write(person1.firstName + " " + person1.lastName);
 document.write("<br>");

 const person2 = new Object();
 person2.firstName = "Jane";
 person2.lastName = "Smith";
 document.write("<br>");
 document.write(person2.firstName + " " + person2.lastName);
 document.write("<br>");

 delete person1.lastName; // deleting lastName property from person1 object
 document.write("<br>");
 document.write(person1.firstName + " " + person1.lastName); // lastName is deleted

person1.age = 30; // adding new property age to person1 object
person1["city"] = "New York"; // adding new property city to person1 object using bracket notation
document.write("<br>");
document.write(person1.firstName + " " + person1.age + " " + person1.city);
person1.age = 31; // updating age property of person1 object
document.write("<br>");
document.write(person1.firstName + " " + person1.age + " " + person1.city);
 


