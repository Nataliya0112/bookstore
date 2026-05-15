const filterForm = document.getElementById("filterForm");
const booksBlock = document.getElementById("products");
const statusText = document.getElementById("status");

function makeUrl() {
  const subject = document.getElementById("subject").value;
  const limit = document.getElementById("limit").value;
  const sort = document.getElementById("sort").value;

  return "https://openlibrary.org/search.json?subject=" + subject + "&limit=" + limit + "&sort=" + sort + "&fields=title,author_name,first_publish_year,cover_i";
}

function showBooks(books) {
  const view = document.getElementById("view").value;

  booksBlock.innerHTML = "";
  booksBlock.className = "products " + view + "-view";

  if (books.length === 0) {
    statusText.textContent = "За вибраними параметрами нічого не знайдено.";
    return;
  }

  statusText.textContent = "";

  books.forEach(function(book) {
    const card = document.createElement("article");
    const cover = document.createElement("div");
    const info = document.createElement("div");
    const title = document.createElement("h3");
    const author = document.createElement("p");
    const details = document.createElement("p");

    card.className = "product-card";
    cover.className = "book-cover";
    info.className = "product-info";
    author.className = "category";
    details.className = "price";

    if (book.cover_i) {
      const image = document.createElement("img");
      image.src = "https://covers.openlibrary.org/b/id/" + book.cover_i + "-M.jpg";
      image.alt = "Обкладинка книги " + book.title;
      cover.append(image);
    } else {
      cover.textContent = "Немає обкладинки";
    }

    title.textContent = book.title;
    author.textContent = "Автор: " + (book.author_name ? book.author_name.join(", ") : "невідомий");
    details.textContent = "Рік першої публікації: " + (book.first_publish_year || "невідомо");

    info.append(title, author, details);
    card.append(cover, info);
    booksBlock.append(card);
  });
}

function loadBooks() {
  statusText.textContent = "Завантаження даних...";
  booksBlock.innerHTML = "";

  fetch(makeUrl())
    .then(function(response) {
      if (!response.ok) {
        throw new Error("Помилка відповіді сервера");
      }

      return response.json();
    })
    .then(function(data) {
      showBooks(data.docs);
    })
    .catch(function() {
      statusText.textContent = "Не вдалося завантажити дані. Спробуйте пізніше.";
    });
}

filterForm.addEventListener("change", loadBooks);

loadBooks();
