const output = document.getElementById("output");

function addToOutput(title, content) {
  output.innerHTML += `
    <section>
      <h2>${title}</h2>
      <p>${content}</p>
    </section>
  `;
}

// Creating an array
// You can create an array using square brackets []
const fruits = ["apple", "banana", "cherry"];
addToOutput("Original Array", fruits.join(", "));

// Accessing an array value
// Use the index (starts from 0) to access a value
addToOutput("Accessing an array value (fruits[0])", fruits[0]);

// Using map
// map creates a new array by applying a function to each element
const upperFruits = fruits.map(function (fruit) {
  return fruit.toUpperCase();
});
addToOutput("map() to uppercase", upperFruits.join(", "));

// Using filter
// filter creates a new array with elements that pass a test
const longFruits = fruits.filter(function (fruit) {
  return fruit.length > 5;
});
addToOutput("filter() for fruits with length > 5", longFruits.join(", "));

// Using reduce
// reduce combines all elements into a single value
const combined = fruits.reduce(function (acc, fruit) {
  return (acc += fruit);
}, "");
addToOutput("reduce() to combine fruits", combined);

// Using join
// join creates a string from all array elements, separated by what you specify
const fruitString = fruits.join(", ");
addToOutput("join() with ', '", fruitString);

// Looping using for loop
// Classic for loop with index
let forLoopOutput = "";
for (let i = 0; i < fruits.length; i++) {
  forLoopOutput += fruits[i] + " ";
}
addToOutput("For loop", forLoopOutput.trim());

// Looping using for-of loop
// for-of is simpler for going through all values
let forOfLoopOutput = "";
for (const fruit of fruits) {
  forOfLoopOutput += fruit + " ";
}
addToOutput("For-of loop", forOfLoopOutput.trim());
