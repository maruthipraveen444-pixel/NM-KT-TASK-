const fs = require("fs");

const filePath = "libraryData.json";

// Read Data
function readData() {
  const data = fs.readFileSync(filePath);
  return JSON.parse(data);
}

// Write Data
function writeData(data) {
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
}

// CREATE - Add Book
function addBook(title, author, isbn, category, available) {
  const books = readData();
  books.push({ title, author, isbn, category, available });
  writeData(books);
  console.log("\nBook added successfully.");
}

// READ - View All Books
function viewBooks() {
  const books = readData();
  console.log("\n--- All Book Records ---");
  books.forEach((b, i) => {
    console.log(
      `${i + 1}. ${b.title} | ${b.author} | ${b.isbn} | ${b.category} | ${
        b.available ? "Available" : "Not Available"
      }`
    );
  });
}

// UPDATE - Update Book Availability
function updateBookAvailability(title, isAvailable) {
  const books = readData();
  const book = books.find(b => b.title === title);
  if (book) {
    book.available = isAvailable;
    writeData(books);
    console.log("\nBook record updated.");
  } else {
    console.log("\nBook not found.");
  }
}

// DELETE - Delete Book
function deleteBook(title) {
  let books = readData();
  const initialLength = books.length;
  books = books.filter(b => b.title !== title);
  writeData(books);

  if (books.length < initialLength) {
    console.log("\nBook record deleted.");
  } else {
    console.log("\nBook not found.");
  }
}

// SEARCH - Search Book by Title
function searchBook(title) {
  const books = readData();
  const book = books.find(b => b.title === title);
  if (book) {
    console.log("\nBook found:");
    console.log(
      `${book.title} | ${book.author} | ${book.isbn} | ${book.category} | ${
        book.available ? "Available" : "Not Available"
      }`
    );
  } else {
    console.log("\nBook not found.");
  }
}

// Program Execution
console.log("\nLIBRARY MANAGEMENT SYSTEM\n");

viewBooks();
addBook("Network Security Essentials", "William Stallings", "9780133370430", "Security", true);
updateBookAvailability("Network Security Essentials", false);
searchBook("Network Security Essentials");
deleteBook("Network Security Essentials");

viewBooks();

console.log("\nProgram completed.\n");
