const output = document.getElementById("output");

function addToOutput(title, content) {
  output.innerHTML += `
    <section>
      <h2>${title}</h2>
      <p>${content}</p>
    </section>
  `;
}

// Example: Creating an object and using it with a function
const book = {
  title: "The Pragmatic Programmer",
  author: "Andrew Hunt & David Thomas",
  year: 1999,
  genres: ["Programming", "Software Engineering"],
  // Method using regular function
  printSummary: function () {
    return `(method) Title: ${this.title}, Author: ${this.author}`;
  },
  // Method using arrow function
  printSummaryArrow: () => {
    // 'this' here does NOT refer to the book object
    // It refers to the enclosing scope (likely window or undefined in strict mode)
    // For demonstration, we'll try to access this.title
    return `(arrow) Title: ${this.title}, Author: ${this.author}`;
  },
};

addToOutput("Book Object", `<pre>${JSON.stringify(book, null, 2)}</pre>`);
// Demonstrate method vs arrow function 'this' binding
addToOutput("Regular function method", book.printSummary());
addToOutput("Arrow function method", book.printSummaryArrow());
