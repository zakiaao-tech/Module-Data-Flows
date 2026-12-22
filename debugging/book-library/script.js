const myLibrary = [];

function setup() {
  populateStorage();
  render();
}

window.addEventListener("load", setup);

function populateStorage() {
  if (myLibrary.length === 0) {
    const book1 = new Book("Robison Crusoe", "Daniel Defoe", 252, true);
    const book2 = new Book(
      "The Old Man and the Sea",
      "Ernest Hemingway",
      127,
      true
    );
    myLibrary.push(book1);
    myLibrary.push(book2);
  }
}

const titleInput = document.getElementById("title");
const authorInput = document.getElementById("author");
const pagesInput = document.getElementById("pages");
const readCheckbox = document.getElementById("check");

const bookForm = document.getElementById("bookForm");

bookForm.addEventListener("submit", function (event) {
  event.preventDefault();
  addBook();
});

//check the right input from forms and if its ok -> add the new book (object in array)
//via Book function and start render function
function addBook() {
  const bookTitle = titleInput.value.trim();
  const bookAuthor = authorInput.value.trim();
  const bookPages = Number(pagesInput.value);

  if (
    bookTitle === "" ||
    bookAuthor === "" ||
    pagesInput.value === "" ||
    !Number.isInteger(bookPages) ||
    bookPages < 1 ||
    bookPages > 40000
  ) {
    alert("Please enter valid book details");
    return;
  }

  const book = new Book(bookTitle, bookAuthor, bookPages, readCheckbox.checked);

  myLibrary.push(book);
  render();

  bookForm.reset();
}

function Book(title, author, pages, isRead) {
  this.title = title;
  this.author = author;
  this.pages = pages;
  this.isRead = isRead;
}

function render() {
  const tableBody = document.querySelector("#display tbody");
  tableBody.innerHTML = "";

  //insert updated row and cells
  const length = myLibrary.length;

  for (let i = 0; i < length; i++) {
    const row = tableBody.insertRow();
    const titleCell = row.insertCell(0);
    const authorCell = row.insertCell(1);
    const pagesCell = row.insertCell(2);
    const wasReadCell = row.insertCell(3);
    const deleteCell = row.insertCell(4);

    titleCell.textContent = myLibrary[i].title;
    authorCell.textContent = myLibrary[i].author;
    pagesCell.textContent = myLibrary[i].pages;

    //add and wait for action for read/unread button
    const changeButton = document.createElement("button");
    changeButton.className = "btn btn-success";
    wasReadCell.appendChild(changeButton);

    changeButton.textContent = myLibrary[i].isRead ? "Yes" : "No";

    changeButton.addEventListener("click", function () {
      myLibrary[i].isRead = !myLibrary[i].isRead;
      render();
    });

    //add delete button to every row and render again
    const deleteButton = document.createElement("button");
    deleteCell.appendChild(deleteButton);
    deleteButton.className = "btn btn-warning";
    deleteButton.textContent = "Delete";

    deleteButton.addEventListener("click", function () {
      const deletedTitle = myLibrary[i].title;

      myLibrary.splice(i, 1);
      render();

      setTimeout(function () {
        alert(`You've deleted title: ${deletedTitle}`);
      }, 0);
    });
  }
}
