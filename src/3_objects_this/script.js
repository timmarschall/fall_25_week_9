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
};

// Function that works with the object
function getBookDetails(b) {
  return `
    Title: ${b.title}<br>
    Author: ${b["author"]}<br>
    Year: ${b.year}<br>
    Genres: ${b.genres.join(", ")}
  `;
}

addToOutput("Original Book Details", getBookDetails(book));

// Accessing properties
addToOutput(
  "Accessing Properties",
  `Dot notation: ${book.title}<br>Bracket notation: ${book["author"]}`
);

// Deleting a property
delete book.year;
addToOutput(
  "Book after deleting 'year' property",
  `<pre>${JSON.stringify(book, null, 2)}</pre>`
);
