// ==========================================
// BOOK CLASS
// ==========================================

class Book {
    constructor(title, author, pages, read) {
        this.title = title;
        this.author = author;
        this.pages = pages;
        this.read = read;
        this.id = crypto.randomUUID();
    }

    toggleRead() {
        this.read = !this.read;
    }
}


// ==========================================
// LIBRARY CLASS
// ==========================================

class Library {
    constructor() {
        this.books = [];
    }

    addBook(title, author, pages, read) {
        const book = new Book(title, author, pages, read);

        this.books.push(book);
    }

    removeBook(id) {
        this.books = this.books.filter(function(book) {
            return book.id !== id;
        });
    }

    getBooks() {
        return this.books;
    }
}


// ==========================================
// LIBRARY INSTANCE
// ==========================================

const library = new Library();


// ==========================================
// RENDER LIBRARY
// ==========================================

function renderLibrary() {
    const libraryContainer = document.querySelector("#library");

    libraryContainer.innerHTML = "";

    library.getBooks().forEach(function(book) {

        const card = document.createElement("div");

        card.classList.add("book-card");

        card.dataset.id = book.id;

        card.innerHTML = `
            <h2>${book.title}</h2>
            <p>Author : ${book.author}</p>
            <p>Pages : ${book.pages}</p>
            <p>Read : ${book.read ? "Yes" : "No"}</p>

            <button class="toggle-read">Toggle Read</button>
            <button class="remove-book">Remove</button>
        `;


        // Toggle Read

        const toggleButton = card.querySelector(".toggle-read");

        toggleButton.addEventListener("click", function() {

            book.toggleRead();

            renderLibrary();
        });


        // Remove Book

        const removeButton = card.querySelector(".remove-book");

        removeButton.addEventListener("click", function() {

            library.removeBook(book.id);

            renderLibrary();
        });


        libraryContainer.appendChild(card);
    });
}


// ==========================================
// DIALOG
// ==========================================

const newBookButton = document.querySelector("#new-book-btn");

const dialog = document.querySelector("#book-dialog");

newBookButton.addEventListener("click", function() {
    dialog.showModal();
});


const cancelButton = document.querySelector("#cancel-btn");

cancelButton.addEventListener("click", function() {
    dialog.close();
});


// ==========================================
// FORM
// ==========================================

const form = document.querySelector("#book-form");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const title = document.querySelector("#title").value;

    const author = document.querySelector("#author").value;

    const pages = document.querySelector("#pages").value;

    const read = document.querySelector("#read").checked;


    library.addBook(
        title,
        author,
        pages,
        read
    );


    form.reset();

    dialog.close();

    renderLibrary();
});


// ==========================================
// INITIAL BOOKS
// ==========================================

library.addBook(
    "Harry Potter",
    "J.K. Rowling",
    300,
    true
);

library.addBook(
    "Clean Code",
    "Robert C. Martin",
    464,
    false
);

library.addBook(
    "The Hobbit",
    "J.R.R. Tolkien",
    310,
    true
);


// ==========================================
// INITIAL RENDER
// ==========================================

renderLibrary();