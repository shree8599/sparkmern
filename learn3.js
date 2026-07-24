// arrays
let fruits = ["apple", "banana", "orange"];
document.write(fruits[0]); // Output: apple
document.write("<br>");
document.write(fruits[1]); // Output: banana
document.write("<br>");
document.write(fruits[2]); // Output: orange
document.write("<br>");
document.write(fruits.length); // Output: 3

document.write("<br>");
document.write(fruits.toString()); // Output: apple,banana,orange

let numbers = [1, 2, 3, 4, 5];// using for loop to iterate through the array
document.write("<br>");
for (let i = 0; i < numbers.length; i++) {
    document.write(numbers[i] + " "); // Output: 1 2 3 4 5
}


// array methods


// push() method adds an element to the end of the array
fruits.push("grape");
document.write("<br>");
document.write(fruits); // Output: apple,banana,orange,grape
// pop() method removes the last element from the array
fruits.pop();
document.write("<br>");
document.write(fruits); // Output: apple,banana,orange
// shift() method removes the first element from the array
fruits.shift();
document.write("<br>");
document.write(fruits); // Output: banana,orange
// unshift() method adds an element to the beginning of the array
fruits.unshift("mango");
document.write("<br>");
document.write(fruits); // Output: mango,banana,orange

// splice() method adds/removes elements from the array
fruits.splice(1, 1, "kiwi");
document.write("<br>");
document.write(fruits); // Output: mango,kiwi,orange

// slice() method returns a new array with selected elements
let newFruits = fruits.slice(1, 3);
document.write("<br>");
document.write(newFruits); // Output: kiwi,orange

// forEach() method executes a provided function once for each array element
document.write("<br>");
fruits.forEach(function (item, index) {
    document.write(index + ": " + item + "<br>"); // Output: 0: mango, 1: kiwi, 2: orange
});

// map() method creates a new array with the results of calling a provided function on every element in the calling array
let upperFruits = fruits.map(function (item) {
    return item.toUpperCase();
});
document.write("<br>");
document.write(upperFruits); // Output: MANGO,KIWI,ORANGE

// filter() method creates a new array with all elements that pass the test implemented by the provided function
let filteredFruits = fruits.filter(function (item) {
    return item.length > 4;
});     
document.write("<br>");
document.write(filteredFruits); // Output: mango,orange 



// reduce() method executes a reducer function on each element of the array, resulting in a single output value
let totalLength = fruits.reduce(function (accumulator, item) {
    return accumulator + item.length;
}, 0);
document.write("<br>");
document.write(totalLength); // Output: 15 (length of mango + kiwi + orange)

// find() method returns the value of the first element in the array that satisfies the provided testing function
let foundFruit = fruits.find(function (item) {
    return item.startsWith("k");
});
document.write("<br>");
document.write(foundFruit); // Output: kiwi

// findIndex() method returns the index of the first element in the array that satisfies the provided testing function
let foundIndex = fruits.findIndex(function (item) {
    return item.startsWith("k");
}); 
document.write("<br>");
document.write(foundIndex); // Output: 1 (index of kiwi)

//isArray() method checks if the given value is an array
let isArray = Array.isArray(fruits);
document.write("<br>");
document.write(isArray); // Output: true    

//instanceof operator checks if the given value is an instance of the Array class
let isInstanceOfArray = fruits instanceof Array;
document.write("<br>");
document.write(isInstanceOfArray); // Output: true

// sort() method sorts the elements of the array in place and returns the sorted array
fruits.sort();
document.write("<br>");
document.write(fruits); // Output: kiwi,mango,orange

// reverse() method reverses the order of the elements in the array
fruits.reverse();
document.write("<br>");
document.write(fruits); // Output: orange,mango,kiwi

// concat() method merges two or more arrays and returns a new array
let moreFruits = ["pear", "peach"];
let allFruits = fruits.concat(moreFruits);
document.write("<br>");
document.write(allFruits); // Output: orange,mango,kiwi,pear,peach

// join() method joins all elements of the array into a string
let fruitString = fruits.join(" - ");
document.write("<br>");
document.write(fruitString); // Output: orange - mango - kiwi

// indexOf() method returns the first index at which a given element can be found in the array, or -1 if it is not present
let index = fruits.indexOf("mango");
document.write("<br>");
document.write(index); // Output: 1

// lastIndexOf() method returns the last index at which a given element can be found in the array, or -1 if it is not present
let lastIndex = fruits.lastIndexOf("kiwi");
document.write("<br>");
document.write(lastIndex); // Output: 2



