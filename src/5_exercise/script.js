// -----------------------------------------
// Restaurant Menu Exercise
// -----------------------------------------

// Initial data: Array of arrays
const menuItemsAsArrays = [
  ["Margherita Pizza", 12.99, "vegetarian"],
  ["Spaghetti Carbonara", 15.5, "meat"],
  ["Mushroom Risotto", 13.0, "vegetarian"],
  ["Grilled Salmon", 22.5, "fish"],
  ["Tiramisu", 7.5, "dessert"],
];

console.log("--- Initial Data (Array of Arrays) ---");
console.log(menuItemsAsArrays);

// Transform array of arrays into array of objects
const menuItemsAsObjects = menuItemsAsArrays.map((item) => {
  return {
    name: item[0],
    price: item[1],
    type: item[2],
    // Add a method to each object
    describe() {
      return `I am a dish of type: ${this.type}`;
    },
  };
});

console.log("\n--- Transformed Data (Array of Objects with Methods) ---");
console.log(menuItemsAsObjects);

console.log("\n--- Calling the Method on Each Dish ---");
menuItemsAsObjects.forEach((dish) => {
  console.log(dish.describe());
});
