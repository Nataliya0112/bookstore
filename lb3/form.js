const bookForm = document.getElementById("bookForm");
const pageTitleSection = document.getElementById("pageTitleSection");
const formSection = document.getElementById("formSection");
const resultCard = document.getElementById("resultCard");
const resultData = document.getElementById("resultData");
const genreSelect = document.getElementById("genre");
const genreImage = document.getElementById("genreImage");
const genreTitle = document.getElementById("genreTitle");
const genreDescription = document.getElementById("genreDescription");
const submitButton = bookForm.querySelector("button[type=\"submit\"]");

const API_URL = "https://6a0233880d92f63dd2536a3a.mockapi.io/users";

const genreRecommendations = {
  classic: {  
    title: "Класика: 1984",
    description: "Для поціновувачів глибоких сюжетів радимо роман Джорджа Орвелла про свободу, правду й контроль.",
    image: "../images/book2.jpg",
  },
  fantasy: {
    title: "Фентезі: Дюна",
    description: "Масштабна історія Френка Герберта підійде тим, хто любить складні світи та пригоди.",
    image: "../images/book4.jpg",
  },
  detective: {
    title: "Детектив: Код да Вінчі",
    description: "Динамічний трилер Дена Брауна для читачів, яким подобаються загадки й швидкий темп.",
    image: "../images/book6.jpg",
  },
  science: {
    title: "Науково-популярна: Сапієнс",
    description: "Книга Юваля Ноя Харарі допоможе подивитися на історію людства ширше й цікавіше.",
    image: "../images/book5.jpg",
  },
};

function setError(fieldName, message) {
  const errorElement = document.getElementById(`${fieldName}Error`);
  const field = document.querySelector(`[name="${fieldName}"]`);
  const fieldContainer = field.closest(".form-field") || field.closest(".choice-group");

  errorElement.textContent = message;
  fieldContainer.classList.toggle("field-invalid", message !== "");
}

function clearErrors() {
  ["customerName", "city", "genre", "format"].forEach((fieldName) => {
    setError(fieldName, "");
  });
}

function validateForm(formData) {
  let isValid = true;
  const customerName = formData.get("customerName").trim();
  const city = formData.get("city").trim();
  const genre = formData.get("genre");
  const format = formData.get("format");
  const lettersOnlyPattern = /^[A-Za-zА-Яа-яІіЇїЄєҐґ'\-\s]+$/;

  clearErrors();

  if (customerName === "") {
    setError("customerName", "Введіть ім'я та прізвище.");
    isValid = false;
  } else if (!lettersOnlyPattern.test(customerName)) {
    setError("customerName", "Ім'я має містити лише літери.");
    isValid = false;
  }

  if (city === "") {
    setError("city", "Введіть назву міста.");
    isValid = false;
  } else if (!lettersOnlyPattern.test(city)) {
    setError("city", "Назва міста має містити лише літери.");
    isValid = false;
  }

  if (genre === "") {
    setError("genre", "Оберіть улюблений жанр.");
    isValid = false;
  }

  if (format === null) {
    setError("format", "Оберіть один формат книги.");
    isValid = false;
  }

  return isValid;
}

function validateField(fieldName) {
  const formData = new FormData(bookForm);
  const lettersOnlyPattern = /^[A-Za-zА-Яа-яІіЇїЄєҐґ'\-\s]+$/;

  if (fieldName === "customerName") {
    const customerName = formData.get("customerName").trim();
    if (customerName === "") {
      setError("customerName", "Введіть ім'я та прізвище.");
      return;
    }
    setError("customerName", lettersOnlyPattern.test(customerName) ? "" : "Ім'я має містити лише літери.");
    return;
  }

  if (fieldName === "city") {
    const city = formData.get("city").trim();
    if (city === "") {
      setError("city", "Введіть назву міста.");
      return;
    }
    setError("city", lettersOnlyPattern.test(city) ? "" : "Назва міста має містити лише літери.");
    return;
  }

  if (fieldName === "genre") {
    const genre = formData.get("genre");
    setError("genre", genre === "" ? "Оберіть улюблений жанр." : "");
    return;
  }

  if (fieldName === "format") {
    const format = formData.get("format");
    setError("format", format === null ? "Оберіть один формат книги." : "");
  }
}

function updateRecommendation() {
  const selectedGenre = genreSelect.value;
  const recommendation = genreRecommendations[selectedGenre];

  if (!recommendation) {
    genreImage.src = "../images/banner.jpg";
    genreTitle.textContent = "Оберіть жанр";
    genreDescription.textContent = "Після вибору жанру тут з'явиться рекомендована книжка з каталогу BookStore.";
    return;
  }

  genreImage.src = recommendation.image;
  genreTitle.textContent = recommendation.title;
  genreDescription.textContent = recommendation.description;
}

function setSubmitState(isSubmitting) {
  submitButton.disabled = isSubmitting;
  submitButton.textContent = isSubmitting ? "Надсилаємо..." : "Надіслати заявку";
}

function formDataToJson(formData) {
  return {
    customerName: formData.get("customerName").trim(),
    city: formData.get("city").trim(),
    genre: formData.get("genre"),
    format: formData.get("format"),
    extras: formData.getAll("extras"),
    createdAt: new Date().toISOString(),
  };
}

function renderResult(title, payload, isError = false) {
  const titleMarkup = `<p class="${isError ? "error-text" : "success-text"}">${title}</p>`;

  if (!payload) {
    resultData.innerHTML = titleMarkup;
    return;
  }

  const extras = payload.extras && payload.extras.length ? payload.extras.join(", ") : "Без додаткових опцій";

  resultData.innerHTML = `${titleMarkup}
    <dl>
      <dt>Ім'я та прізвище</dt>
      <dd>${payload.customerName}</dd>
      <dt>Місто</dt>
      <dd>${payload.city}</dd>
      <dt>Жанр</dt>
      <dd>${payload.genre}</dd>
      <dt>Формат</dt>
      <dd>${payload.format}</dd>
      <dt>Додаткові опції</dt>
      <dd>${extras}</dd>
    </dl>`;
}

function scrollToResult() {
  resultCard.scrollIntoView({ behavior: "smooth", block: "start" });
}

bookForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(bookForm);

  if (!validateForm(formData)) {
    return;
  }

  const payload = formDataToJson(formData);
  setSubmitState(true);

  fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  })
    .then((response) => {
      if (!response.ok) {
        throw new Error("Помилка сервера. Спробуйте ще раз пізніше.");
      }
      return response.json();
    })
    .then((data) => {
      renderResult("Заявку успішно надіслано!", data || payload, false);
      bookForm.reset();
      clearErrors();
      updateRecommendation();
      pageTitleSection.hidden = true;
      pageTitleSection.style.display = "none";
      formSection.hidden = true;
      formSection.style.display = "none";
      resultCard.hidden = false;
      scrollToResult();
    })
    .catch((error) => {
      renderResult(error.message || "Сталася помилка під час відправки.", null, true);
      resultCard.hidden = false;
      scrollToResult();
    })
    .finally(() => {
      setSubmitState(false);
    });
});

genreSelect.addEventListener("change", updateRecommendation);

bookForm.addEventListener("input", (event) => {
  const field = event.target;
  if (field && field.name) {
    validateField(field.name);
  }
});

bookForm.addEventListener("change", (event) => {
  const field = event.target;
  if (field && field.name) {
    validateField(field.name);
  }
});

updateRecommendation();
