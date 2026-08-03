const bookColors = [
    "#8B4513",
    "#6B4E71",
    "#2F5D62",
    "#8B3A3A",
    "#556B2F",
    "#4A5568"
]

const library = []

const dialog = document.getElementById("add-book-dialog")
const addBookButton = document.getElementById("add-book")
const cancelDialog = document.getElementById("cancel")
const form = document.getElementById("add-form")
const readStatus = document.getElementById("readStatus")
const libraryElement = document.querySelector("#library")
const resetLibraryButton = document.getElementById("reset-library")


// function Book(title, author, pages, read, color) {
//     if (!new.target) {
//         throw Error(
//             "You must use the 'new' operator to call the constructor"
//         )
//     }
//
//     this.title = title
//     this.author = author
//     this.pages = pages
//     this.read = read
//     this.id = crypto.randomUUID()
//     this.color =
//         color ||
//         bookColors[
//             Math.floor(
//                 Math.random() * bookColors.length
//             )
//             ]
// }

class Book {
    constructor (title, author, pages, read, color) {
        this.title = title
        this.author = author
        this.pages = pages
        this.read = read
        this.id = crypto.randomUUID()
        this.color =
            color ||
            bookColors[
                Math.floor(
                    Math.random() * bookColors.length
                )
                ]
    }
    toggleRead () {
        console.log("toggle works", this.title)
        this.read = !this.read
    }
}


// Book.prototype.toggleRead = function () {
//     this.read = !this.read
// }


function saveLibrary() {
    localStorage.setItem(
        "library",
        JSON.stringify(library)
    )
}


function loadLibrary() {

    const savedLibrary =
        JSON.parse(
            localStorage.getItem("library")
        )


    if (savedLibrary) {

        savedLibrary.forEach(book => {

            const restoredBook =
                new Book(
                    book.title,
                    book.author,
                    book.pages,
                    book.read,
                    book.color
                )

            restoredBook.id = book.id

            library.push(
                restoredBook
            )
        })

        return
    }


    addBookToLibrary(
        "The Hobbit",
        "J.R.R. Tolkien",
        310,
        true
    )

    addBookToLibrary(
        "1984",
        "George Orwell",
        328,
        false
    )

    addBookToLibrary(
        "Dune",
        "Frank Herbert",
        412,
        true
    )
}


function addBookToLibrary(
    title,
    author,
    pages,
    read
) {

    const anotherBook =
        new Book(
            title,
            author,
            pages,
            read
        )

    library.push(
        anotherBook
    )

    saveLibrary()
}


addBookButton.addEventListener(
    "click",
    () => {
        dialog.showModal()
    }
)

resetLibraryButton.addEventListener("click",
    () => {
    if (confirm("Are you sure you want to reset the library to the initial state?"))
    localStorage.removeItem("library")
        library.length = 0
        loadLibrary()
        displayLibrary()
    })


cancelDialog.addEventListener(
    "click",
    () => {
        dialog.close()
    }
)


form.addEventListener(
    "submit",
    event => {

        event.preventDefault()

        const formData =
            new FormData(form)

        const title =
            formData.get("title")

        const author =
            formData.get("author")

        const pages =
            Number(
                formData.get("pages")
            )

        const read =
            readStatus.checked


        addBookToLibrary(
            title,
            author,
            pages,
            read
        )


        displayLibrary()

        form.reset()

        dialog.close()
    }
)


function displayLibrary() {

    libraryElement.innerHTML = ""

    let shelfRow


    library.forEach(
        (book, index) => {


            // =================================
            // НОВАЯ ПОЛКА
            // =================================

            if (index % 4 === 0) {

                shelfRow =
                    document.createElement(
                        "div"
                    )

                shelfRow.classList.add(
                    "shelf-row"
                )

                libraryElement.appendChild(
                    shelfRow
                )
            }


            // =================================
            // ОСНОВНОЙ КОНТЕЙНЕР КНИГИ
            // =================================

            const bookCard =
                document.createElement(
                    "div"
                )

            bookCard.classList.add(
                "book-card"
            )

            bookCard.dataset.id =
                book.id

            bookCard.style.setProperty(
                "--book-color",
                book.color
            )


            // =================================
            // КОРЕШОК
            // =================================

            const bookSpine =
                document.createElement(
                    "div"
                )

            bookSpine.classList.add(
                "book-spine"
            )


            // =================================
            // ОБЛОЖКА
            // =================================

            const bookCover =
                document.createElement(
                    "div"
                )

            bookCover.classList.add(
                "book-cover"
            )


            // =================================
            // НАЗВАНИЕ
            // =================================

            const title =
                document.createElement(
                    "h2"
                )

            title.classList.add(
                "book-title"
            )

            title.textContent =
                book.title


            // =================================
            // АВТОР
            // =================================

            const author =
                document.createElement(
                    "h2"
                )

            author.classList.add(
                "book-author"
            )

            author.textContent =
                `Author: ${book.author}`


            // =================================
            // СТРАНИЦЫ
            // =================================

            const pages =
                document.createElement(
                    "p"
                )

            pages.classList.add(
                "book-pages"
            )

            pages.textContent =
                `${book.pages} pages`


            // =================================
            // СТАТУС
            // =================================

            const status =
                document.createElement(
                    "p"
                )

            status.classList.add(
                "book-status"
            )

            status.textContent =
                book.read
                    ? "Already read"
                    : "Not read"


            // =================================
            // КОНТЕЙНЕР КНОПОК
            // =================================

            const bookActions =
                document.createElement(
                    "div"
                )

            bookActions.classList.add(
                "book-actions"
            )


            // =================================
            // REMOVE BUTTON
            // =================================

            const removeButton =
                document.createElement(
                    "button"
                )
            removeButton.type = "button"

            removeButton.classList.add(
                "book-button",
                "remove-button"
            )

            removeButton.textContent =
                "Remove book"


            removeButton.addEventListener(
                "click",
                () => {

                    const index =
                        library.findIndex(
                            book =>
                                book.id ===
                                bookCard.dataset.id
                        )


                    if (index !== -1) {

                        library.splice(
                            index,
                            1
                        )

                        saveLibrary()

                        displayLibrary()
                    }
                }
            )


            // =================================
            // READ BUTTON
            // =================================

            const toggleReadButton =
                document.createElement(
                    "button"
                )
            toggleReadButton.type = "button"

            toggleReadButton.classList.add(
                "book-button",
                "read-button"
            )

            toggleReadButton.textContent =
                book.read
                    ? "Mark as unread"
                    : "I've read it"


            toggleReadButton.addEventListener(
                "click",
                () => {

                    const index =
                        library.findIndex(
                            book =>
                                book.id ===
                                bookCard.dataset.id
                        )


                    if (index !== -1) {

                        library[
                            index
                            ].toggleRead()

                        saveLibrary()

                        displayLibrary()
                    }
                }
            )


            // =================================
            // СОБИРАЕМ КОНТЕНТ ОБЛОЖКИ
            // =================================

            bookCover.append(
                title,
                author,
                pages,
                status
            )


            // =================================
            // СОБИРАЕМ КНОПКИ
            // =================================

            bookActions.append(
                removeButton,
                toggleReadButton
            )


            // =================================
            // СОБИРАЕМ КНИГУ
            // =================================

            bookCover.append(bookActions)

            bookCard.append(
                bookSpine,
                bookCover
            )


            // =================================
            // ДОБАВЛЯЕМ КНИГУ НА ПОЛКУ
            // =================================

            shelfRow.appendChild(
                bookCard
            )
        }
    )
}


loadLibrary()

displayLibrary()