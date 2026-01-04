const API_URL = "http://localhost:3000/books";

// Load books when page opens
window.onload = fetchBooks;

function fetchBooks() {
    fetch(API_URL)
        .then(res => res.json())
        .then(data => {
            const list = document.getElementById("bookList");
            list.innerHTML = "";
            data.forEach(book => {
                const li = document.createElement("li");
                li.innerText = `${book.title} - ${book.author}`;
                list.appendChild(li);
            });
        });
}

function addBook() {
    const title = document.getElementById("title").value;
    const author = document.getElementById("author").value;

    fetch(API_URL + "/add", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, author })
    })
    .then(() => {
        fetchBooks();
        document.getElementById("title").value = "";
        document.getElementById("author").value = "";
    });
}