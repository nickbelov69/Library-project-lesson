const library = []


function Book (title, author, pages, read) {
    if (!new.target) {
        throw Error("You must use the 'new' operator to call the constructor");
    }
    this.title = title,
    this.author = author,
    this.pages = pages,
    this.read = read,
    this.id = crypto.randomUUID()
}

Book.prototype.toggleRead = function () {
    this.read = !this.read
}

function addBookToLibrary (title, author, pages, read) {
    const anotherBook = new Book(title, author, pages, read)
    library.push(anotherBook)
}

const libraryElement = document.querySelector("#library");
// const bookElement = document.createElement("div")

addBookToLibrary("Book", "Author", 123)
addBookToLibrary("Book", "Author", 123)
addBookToLibrary("Book", "Author", 123)
// bookElement.textContent = library[0].title

// libraryElement.append(bookElement);

function displayLibrary () {
    libraryElement.innerHTML = ""

    library.forEach(book => {

        const bookCard = document.createElement("div");
        bookCard.classList.add("book-card");
        bookCard.dataset.id = book.id

        const title = document.createElement("h2");
        title.textContent = book.title;

        const author = document.createElement("h2");
        author.textContent = `Author: ${book.author}`;

        const pages = document.createElement("p")
        pages.textContent = `${book.pages} pages`;

        const readStatus =  document.createElement("p");
        readStatus.textContent = book.read ? "Already read" : "Not read";

        const removeButton = document.createElement("button");
        removeButton.textContent = "Remove book";
        removeButton.addEventListener("click", (event) => {
          const index = library.findIndex(book => book.id === bookCard.dataset.id);
            library.splice(index, 1);
            displayLibrary()

        })

        const toggleReadButton = document.createElement("button");
        toggleReadButton.textContent = "I've read it";
        toggleReadButton.addEventListener("click", (event) => {
            const index = library.findIndex(book => book.id === bookCard.dataset.id);
            library[index].toggleRead()
            displayLibrary()
        })

        bookCard.append(title, author, pages, readStatus, removeButton,  toggleReadButton);
        libraryElement.appendChild(bookCard);
    })
}



displayLibrary()

