    const myLibrary = [];


    // Constructor for book objects
    function Book(title, pages, author, bool) {
        this.title = title;
        this.pages = pages;
        this.author = author;
        this.read = bool;
        this.id = crypto.randomUUID()

    }
    // Toggle read status, on any book object
    Book.prototype.toggleRead = function () {
        return this.read = !this.read
    }
    // Add new book to array of objects
    function addBookToLibrary(title, pages, author, bool, arr) {
        // take params, create a book then store it in the array
        const createBook = new Book(title, pages, author, bool)
        return arr.push(createBook)
    }

    // Display on screen
    const cardContainer = document.querySelector(".card-container")

    function display(arr) {


        cardContainer.replaceChildren()


        for (let i = 0; i < arr.length; i++) {



            const displayDiv = document.createElement("div")
            const bookTitle = document.createElement("p")
            const bookPages = document.createElement("p")
            const bookAuthor = document.createElement("p")
            const bookRead = document.createElement("p")
            const bookRemove = document.createElement("button")
            const toggleStatus = document.createElement("button")

            bookTitle.textContent = arr[i].title
            bookPages.textContent = arr[i].pages
            bookAuthor.textContent = arr[i].author
            arr[i].read ? bookRead.textContent = "Read" : bookRead.textContent = "Not read";
            bookRemove.textContent = "Remove Entry"
            bookRemove.classList.add("delete")
            bookRemove.dataset.indexNumber = arr[i].id
            toggleStatus.textContent = "Change reading status"




            displayDiv.append(bookTitle, bookPages, bookAuthor, bookRead, bookRemove, toggleStatus)
            displayDiv.classList.add("card")


            toggleStatus.addEventListener("click", () => {
                arr[i].toggleRead()
                display(myLibrary)
            })


            bookRemove.addEventListener("click", () => {
                const deletion = (element => { return element.id === bookRemove.dataset.indexNumber })
                const storeIndex = myLibrary.findIndex(deletion)
                myLibrary.splice(storeIndex, 1)

                display(myLibrary)
            })

            cardContainer.appendChild(displayDiv)


        }


    }



    const form = document.querySelector("form")
    const dialog = document.querySelector("dialog")

    form.addEventListener("submit", (e) => {
        e.preventDefault();



        const title = document.getElementById("title")
        const pages = document.getElementById("pages")
        const author = document.getElementById("author")
        const status = document.querySelector("input:checked[name='status']")
        if (status.value == "true") {
            const storeValue = true
            addBookToLibrary(title.value, pages.value, author.value, storeValue, myLibrary)
        } else {
            const storeValue = false
            addBookToLibrary(title.value, pages.value, author.value, storeValue, myLibrary)
        }

        

        display(myLibrary)
        form.reset()
        dialog.close()

    })



