// =========================================
// JSON & localStorage Demo for Beginners
// =========================================
//
// This file demonstrates these important concepts:
//
// 1. OBJECTS vs JSON
//    - Objects: Living data in JavaScript with properties and methods
//    - JSON: Plain text format that LOOKS like objects but has no functions
//
// 2. SERIALIZATION (Object → JSON text)
//    - JSON.stringify(object) converts object to text
//    - Functions/methods are removed during this process!
//    - The text can be stored or sent over internet
//
// 3. DESERIALIZATION (JSON text → Object)
//    - JSON.parse(text) converts JSON text back to object
//    - But functions are lost forever!
//
// 4. localStorage
//    - Browser storage that persists even after closing browser
//    - Can ONLY store text (strings), not objects directly
//    - We store objects by converting them to JSON text first
//
// -----------------------------------------
// JSON Serialization / Deserialization
// -----------------------------------------
// JSON (JavaScript Object Notation) is a text format used to exchange data.
// It looks similar to JavaScript objects but it's just plain text.
//
// Key differences:
// - Objects are living data in memory that can have functions
// - JSON is just text that represents data (no functions allowed)
//
// We convert objects to JSON text with JSON.stringify()
// We convert JSON text back to objects with JSON.parse()

// This is a regular JavaScript object with properties and a method (function)
const personWithFunction = {
  name: "Alice",
  age: 30,
  skills: ["JS", "HTML", "CSS"],
  // This is a method - a function inside an object
  greet() {
    return `Hi, I'm ${this.name}`;
  },
};

// Convert the object to JSON text
// Note: Functions/methods will be completely removed from the JSON!
const defaultJSON = JSON.stringify(personWithFunction, null, 2);
console.log("Default JSON (function omitted):\n", defaultJSON);

// -----------------------------------------
// localStorage Demo
// -----------------------------------------
// localStorage is like a permanent storage box in your browser
// It can only store text (strings), not objects directly
// So we need to convert our objects to JSON text first!
//
// The process:
// 1. Object → JSON text (stringify) → localStorage
// 2. localStorage → JSON text → Object (parse)

// This key is like a label on our storage box
const STORAGE_KEY = "demoPerson";

// Helper function: Convert object to JSON and save it
function saveToLocalStorage(key, obj) {
  const json = JSON.stringify(obj); // Turn object into JSON text
  localStorage.setItem(key, json); // Save the text to localStorage
}

// Helper function: Safely convert JSON text back to object
// We use try/catch because JSON.parse() crashes if the text is invalid
function safeParse(jsonString) {
  try {
    return JSON.parse(jsonString); // Try to convert JSON text to object
  } catch (err) {
    console.warn("Invalid JSON in storage:", err);
    return null; // Return null if it failed
  }
}

// Helper function: Get data from localStorage and convert back to object
function loadFromLocalStorage(key) {
  const raw = localStorage.getItem(key); // Get the JSON text
  if (!raw) return null; // Nothing stored? Return null
  return safeParse(raw); // Convert JSON text back to object
}

// -----------------------------------------
// Get HTML Elements
// -----------------------------------------
// We need to connect our JavaScript to the HTML elements on the page
// document.getElementById() finds an element by its id attribute

// Input fields where user types data
const nameInput = document.getElementById("nameInput");
const ageInput = document.getElementById("ageInput");
const skillsInput = document.getElementById("skillsInput");

// Buttons that user can click
const saveBtn = document.getElementById("saveBtn");
const loadBtn = document.getElementById("loadBtn");
const clearBtn = document.getElementById("clearBtn");

// Areas where we display results
const jsonOutput = document.getElementById("jsonOutput");
const objectOutput = document.getElementById("objectOutput");

// -----------------------------------------
// Event Handlers (What happens when user clicks buttons)
// -----------------------------------------

// What happens when user clicks "Save to localStorage" button
saveBtn?.addEventListener("click", () => {
  // Get values from input fields
  // .trim() removes extra spaces, || provides default values if empty
  const name = nameInput.value.trim() || "Alice";
  const age = Number(ageInput.value) || 30; // Convert text to number

  // Split skills by commas and remove extra spaces
  const skills = skillsInput.value.trim()
    ? skillsInput.value.split(/\s*,\s*/) // Split by comma, ignore spaces
    : ["JS", "HTML"]; // Default skills if nothing entered

  // Create a JavaScript object with all the data
  const person = {
    name, // same as name: name
    age, // same as age: age
    skills, // same as skills: skills
    updatedAt: new Date().toISOString(), // Add timestamp
  };

  // Convert object to JSON text (pretty formatted with 2 spaces)
  const json = JSON.stringify(person, null, 2);

  // Save the JSON text to localStorage
  localStorage.setItem(STORAGE_KEY, json);

  // Show the JSON text on the page
  jsonOutput.textContent = json;
  objectOutput.textContent = "(saved; click Load to parse back)";
});

// What happens when user clicks "Load from localStorage" button
loadBtn?.addEventListener("click", () => {
  // Try to get the JSON text from localStorage
  const raw = localStorage.getItem(STORAGE_KEY);

  // Check if we found anything
  if (!raw) {
    jsonOutput.textContent = "(no data in storage)";
    objectOutput.textContent = "(no data in storage)";
    return; // Stop here if nothing was saved
  }

  // Show the raw JSON text we found
  jsonOutput.textContent = raw;

  // Try to convert the JSON text back into a JavaScript object
  const obj = safeParse(raw);

  // Check if the conversion worked
  if (!obj) {
    objectOutput.textContent = "Invalid JSON stored.";
    return; // Stop here if JSON was corrupted
  }

  // Show the object (formatted nicely)
  objectOutput.textContent = JSON.stringify(obj, null, 2);
});

// What happens when user clicks "Clear stored data" button
clearBtn?.addEventListener("click", () => {
  // Remove the data from localStorage completely
  localStorage.removeItem(STORAGE_KEY);

  // Update the display to show it's gone
  jsonOutput.textContent = "(storage cleared)";
  objectOutput.textContent = "(storage cleared)";
});

// -----------------------------------------
// Auto-load when page starts
// -----------------------------------------
// When the page finishes loading, check if we have saved data
// and automatically fill in the form and display areas
window.addEventListener("DOMContentLoaded", () => {
  const existing = loadFromLocalStorage(STORAGE_KEY);

  // If we found saved data, display it and fill the form
  if (existing) {
    jsonOutput.textContent = JSON.stringify(existing, null, 2);

    const obj = existing; // We already parsed it in loadFromLocalStorage

    if (obj) {
      objectOutput.textContent = JSON.stringify(obj, null, 2);

      // Pre-fill the form inputs with saved data
      nameInput.value = obj.name || "";
      ageInput.value = obj.age != null ? obj.age : "";

      // Convert skills array back to comma-separated text
      skillsInput.value = Array.isArray(obj.skills)
        ? obj.skills.join(", ")
        : "";
    }
  }
});
