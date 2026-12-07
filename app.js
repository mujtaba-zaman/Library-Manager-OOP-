class Book {
  constructor(title, author) {
    this.title = title;
    this.author = author;
    this.isBorrowed = false;
  }

  borrow() {
    if (this.isBorrowed) {
      return `${this.title} is already borrowed.`;
    }

    this.isBorrowed = true;
    return `You borrowed ${this.title}.`;
  }

  returnToLibrary() {
    if (!this.isBorrowed) {
      return `${this.title} was not borrowed.`;
    }

    this.isBorrowed = false;
    return `You returned ${this.title}.`;
  }

  getStatus() {
    return this.isBorrowed ? "Borrowed" : "Available";
  }
}

class Library {
  constructor(name) {
    this.name = name;
    this.books = [];
  }

  addBook(book) {
    this.books.push(book);
  }

  listBooks() {
    if (this.books.length === 0) {
      console.log("The library has no books yet.");
      return;
    }

    for (const book of this.books) {
      console.log(`- ${book.title} by ${book.author} (${book.getStatus()})`);
    }
  }

  findBook(title) {
    return this.books.find(
      (book) => book.title.toLowerCase() === title.trim().toLowerCase(),
    );
  }
}

const library = new Library("Campus Library");
library.addBook(new Book("The Hobbit", "J. R. R. Tolkien"));
library.addBook(new Book("Atomic Habits", "James Clear"));
library.addBook(new Book("The Alchemist", "Paulo Coelho"));

console.log(`${library.name} — books:`);
library.listBooks();

const bookToBorrow = library.findBook("The Hobbit");
if (bookToBorrow) {
  console.log(`\n${bookToBorrow.borrow()}`);
  console.log(bookToBorrow.borrow());
  console.log(bookToBorrow.returnToLibrary());
}

console.log("\nUpdated books:");
library.listBooks();
