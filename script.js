const library = []

const bookColors = [
    "#8B4513",
    "#6B4E71",
    "#2F5D62",
    "#8B3A3A",
    "#556B2F",
    "#4A5568"
]

const dialog = document.getElementById("add-book-dialog")
const addBookButton = document.getElementById("add-book")
const cancelDialog = document.getElementById("cancel")
const form = document.getElementById("add-form")
const readStatus = document.getElementById("readStatus")
const libraryElement = document.querySelector("#library")


addBookButton.addEventListener("click", () => {
    dialog.showModal()
})

cancelDialog.addEventListener("click", () => {
    dialog.close()
})


form.addEventListener("submit", (event) => {
    event.preventDefault()

    const formData = new FormData(form)

    const title = formData.get("title")
    const author = formData.get("author")
    const pages = Number(formData.get("pages"))
    const read = readStatus.checked

    addBookToLibrary(title, author, pages, read)

    displayLibrary()

    form.reset()
    dialog.close()
})


function Book(title, author, pages, read) {
    if (!new.target) {
        throw Error("You must use the 'new' operator to call the constructor")
    }

    this.title = title
    this.author = author
    this.pages = pages
    this.read = read
    this.id = crypto.randomUUID()
    this.color = bookColors[Math.floor(Math.random() * bookColors.length)]
}

Book.prototype.toggleRead = function () {
    this.read = !this.read
}


function addBookToLibrary(title, author, pages, read) {
    const anotherBook = new Book(title, author, pages, read)
    library.push(anotherBook)
}



addBookToLibrary("The Hobbit", "J.R.R. Tolkien", 310, true)
addBookToLibrary("1984", "George Orwell", 328, false)
addBookToLibrary("Dune", "Frank Herbert", 412, true)
addBookToLibrary("Harry Potter", "J.K. Rowling", 309, false)
addBookToLibrary("The Witcher", "Andrzej Sapkowski", 320, true)


function displayLibrary() {
    libraryElement.innerHTML = ""

    let shelfRow

    library.forEach((book, index) => {


        if (index % 4 === 0) {
            shelfRow = document.createElement("div")
            shelfRow.classList.add("shelf-row")

            libraryElement.appendChild(shelfRow)
        }

        const bookCard = document.createElement("div")
        bookCard.classList.add("book-card")

        bookCard.dataset.id = book.id

        bookCard.style.backgroundColor = book.color
        bookCard.style.setProperty("--book-color", book.color);


        const title = document.createElement("h2")
        title.classList.add("book-title")
        title.textContent = book.title


        const author = document.createElement("h2")
        author.classList.add("book-author")
        author.textContent = `Author: ${book.author}`


        const pages = document.createElement("p")
        pages.classList.add("book-pages")
        pages.textContent = `${book.pages} pages`


        const readStatus = document.createElement("p")
        readStatus.classList.add("book-status")
        readStatus.textContent = book.read
            ? "Already read"
            : "Not read"


        const removeButton = document.createElement("button")
        removeButton.classList.add("book-button", "remove-button")
        removeButton.textContent = "Remove book"

        removeButton.addEventListener("click", () => {

            const index = library.findIndex(
                book => book.id === bookCard.dataset.id
            )

            library.splice(index, 1)

            displayLibrary()
        })


        const toggleReadButton = document.createElement("button")
        toggleReadButton.classList.add("book-button", "read-button")
        toggleReadButton.textContent = book.read
            ? "Mark as unread"
            : "I've read it"

        toggleReadButton.addEventListener("click", () => {

            const index = library.findIndex(
                book => book.id === bookCard.dataset.id
            )

            library[index].toggleRead()

            displayLibrary()
        })


        bookCard.append(
            title,
            author,
            pages,
            readStatus,
            removeButton,
            toggleReadButton
        )

        shelfRow.appendChild(bookCard)
    })
}


displayLibrary()