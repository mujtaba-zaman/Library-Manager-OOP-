const storageKey = "oop-library-manager-books-v1";
const sampleBooks = [
  ["The Hobbit", "J. R. R. Tolkien"], ["Atomic Habits", "James Clear"],
  ["The Alchemist", "Paulo Coelho"], ["Pride and Prejudice", "Jane Austen"],
  ["The Little Prince", "Antoine de Saint-Exupéry"], ["Animal Farm", "George Orwell"],
  ["The Kite Runner", "Khaled Hosseini"], ["The Old Man and the Sea", "Ernest Hemingway"],
  ["Sherlock Holmes", "Arthur Conan Doyle"], ["Little Women", "Louisa May Alcott"],
  ["The Book Thief", "Markus Zusak"], ["A Brief History of Time", "Stephen Hawking"],
  ["The Great Gatsby", "F. Scott Fitzgerald"], ["Matilda", "Roald Dahl"],
  ["The Giver", "Lois Lowry"], ["The Secret Garden", "Frances Hodgson Burnett"],
  ["Around the World in Eighty Days", "Jules Verne"], ["Anne of Green Gables", "L. M. Montgomery"],
];

class Book {
  #borrowed;

  constructor(title, author, borrowed = false, id = `book-${Date.now()}-${Math.random().toString(16).slice(2)}`) {
    this.id = id;
    this.title = title;
    this.author = author;
    this.#borrowed = borrowed;
  }

  get isBorrowed() {
    return this.#borrowed;
  }

  borrow() {
    if (this.#borrowed) return false;
    this.#borrowed = true;
    return true;
  }

  returnToLibrary() {
    if (!this.#borrowed) return false;
    this.#borrowed = false;
    return true;
  }

  toRecord() {
    return { id: this.id, title: this.title, author: this.author, borrowed: this.#borrowed };
  }
}

class Library {
  constructor(books = []) {
    this.books = books;
  }

  addBook(book) {
    this.books.unshift(book);
  }

  findBook(id) {
    return this.books.find((book) => book.id === id);
  }

  getBooks(search = "", filter = "all") {
    const query = search.trim().toLocaleLowerCase();
    return this.books
      .filter((book) => {
        const matchesSearch = `${book.title} ${book.author}`.toLocaleLowerCase().includes(query);
        const matchesFilter = filter === "all" || (filter === "borrowed" ? book.isBorrowed : !book.isBorrowed);
        return matchesSearch && matchesFilter;
      })
      .sort((a, b) => a.title.localeCompare(b.title));
  }

  toRecords() {
    return this.books.map((book) => book.toRecord());
  }
}

function createLibrary() {
  try {
    const saved = localStorage.getItem(storageKey);
    if (saved) {
      return new Library(JSON.parse(saved).map((record) =>
        new Book(record.title, record.author, record.borrowed, record.id),
      ));
    }
  } catch {
    // Use the example collection if saved browser data is unavailable.
  }
  return new Library(sampleBooks.map(([title, author]) => new Book(title, author)));
}

const library = createLibrary();
let activeFilter = "all";

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[character]);
}

function saveLibrary() {
  localStorage.setItem(storageKey, JSON.stringify(library.toRecords()));
}

function render() {
  const search = document.querySelector("#search").value;
  const visibleBooks = library.getBooks(search, activeFilter);
  const allBooks = library.books;
  document.querySelector("#total-count").textContent = allBooks.length;
  document.querySelector("#available-count").textContent = allBooks.filter((book) => !book.isBorrowed).length;
  document.querySelector("#borrowed-count").textContent = allBooks.filter((book) => book.isBorrowed).length;
  document.querySelector("#result-count").textContent = `${visibleBooks.length} ${visibleBooks.length === 1 ? "book" : "books"}`;
  document.querySelector("#empty-state").hidden = visibleBooks.length > 0;
  document.querySelector("#book-list").innerHTML = visibleBooks.map((book) => `
    <article class="book-card">
      <div class="book-cover" aria-hidden="true"><span>BOOK</span><b>${escapeHtml(book.title.slice(0, 1).toUpperCase())}</b></div>
      <div class="book-info"><h3>${escapeHtml(book.title)}</h3><p>${escapeHtml(book.author)}</p><span class="status ${book.isBorrowed ? "borrowed" : "available"}"><i></i>${book.isBorrowed ? "Borrowed" : "Available"}</span></div>
      <button class="book-action ${book.isBorrowed ? "return-action" : "borrow-action"}" type="button" data-book-id="${escapeHtml(book.id)}">${book.isBorrowed ? "Return" : "Borrow"}</button>
    </article>`).join("");
}

document.querySelector("#search").addEventListener("input", render);
document.querySelector("#filter-tabs").addEventListener("click", (event) => {
  const button = event.target.closest("[data-filter]");
  if (!button) return;
  activeFilter = button.dataset.filter;
  document.querySelectorAll("[data-filter]").forEach((tab) => {
    const selected = tab === button;
    tab.classList.toggle("active", selected);
    tab.setAttribute("aria-pressed", String(selected));
  });
  render();
});

document.querySelector("#book-list").addEventListener("click", (event) => {
  const button = event.target.closest("[data-book-id]");
  if (!button) return;
  const book = library.findBook(button.dataset.bookId);
  if (!book) return;
  const changed = book.isBorrowed ? book.returnToLibrary() : book.borrow();
  if (changed) saveLibrary();
  render();
});

document.querySelector("#add-book-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const title = document.querySelector("#title").value.trim();
  const author = document.querySelector("#author").value.trim();
  if (!title || !author) return;
  library.addBook(new Book(title, author));
  saveLibrary();
  event.currentTarget.reset();
  activeFilter = "all";
  document.querySelectorAll("[data-filter]").forEach((tab) => {
    const selected = tab.dataset.filter === "all";
    tab.classList.toggle("active", selected);
    tab.setAttribute("aria-pressed", String(selected));
  });
  document.querySelector("#search").value = "";
  render();
});

render();
