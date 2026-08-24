//mylibrary array
const myLibrary = [];

//Book Constructor
function Book(title, author, pages, read){
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
    this.id = crypto.randomUUID();
}

Book.prototype.toggleRead = function() {
    this.read = !this.read;
};

function addBookToLibrary(title, author, pages, read){
    const book = new Book(title, author, pages, read);

    myLibrary.push(book);
}

console.log(myLibrary);

function renderLibrary() {
    const library = document.querySelector("#library");

    library.innerHTML = "";

    myLibrary.forEach(function(book) {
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

        const toggleButton = card.querySelector(".toggle-read");

        toggleButton.addEventListener("click", function() {
            book.toggleRead();

            renderLibrary();
        });

        const removeButton = card.querySelector(".remove-book");

        removeButton.addEventListener("click", function() {
            const index = myLibrary.findIndex(function(item) {
                return item.id === book.id;
            });

            myLibrary.splice(index, 1);

            renderLibrary();
        });

        library.appendChild(card);
    });
}



const newBookButton = document.querySelector("#new-book-btn");
const dialog = document.querySelector("#book-dialog");

newBookButton.addEventListener("click", function() {
    dialog.showModal();
});

const cancelButton = document.querySelector("#cancel-btn");

cancelButton.addEventListener("click", function() {
    dialog.close();
});


const form = document.querySelector("#book-form");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const title = document.querySelector("#title").value;
    const author = document.querySelector("#author").value;
    const pages = document.querySelector("#pages").value;
    const read = document.querySelector("#read").checked;

    addBookToLibrary(title, author, pages, read);

    form.reset();

    dialog.close();

    renderLibrary();
});



addBookToLibrary(
    "Harry Potter",
    "J.K. Rowling",
    300,
    true
);

addBookToLibrary(
    "Clean Code",
    "Robert C. Martin",
    464,
    false
);

addBookToLibrary(
    "The Hobbit",
    "J.R.R. Tolkien",
    310,
    true
);

renderLibrary();