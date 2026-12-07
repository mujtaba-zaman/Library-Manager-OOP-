# OOP Library Manager

A small browser app for managing a book collection. Add books, search by title or author, filter by availability, and borrow or return each book. It starts with 18 sample books; changes are saved in the browser on the current device.

## Run

Open `index.html` in a browser, or open this folder in VS Code and launch it with the Live Server extension. No install or server is required.

## OOP concepts

- **Classes and objects:** `Book` represents a book; `Library` manages the collection.
- **Encapsulation:** `Book` keeps borrowing status in a private `#borrowed` field.
- **Methods:** `borrow`, `returnToLibrary`, `addBook`, and `findBook` update and access book data.
- **Validation:** a book cannot be borrowed twice or returned when it is already available.
