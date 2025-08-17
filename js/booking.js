document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("bookingForm");
  const nameInput = document.getElementById("name");
  const phoneInput = document.getElementById("phone");
  const emailInput = document.getElementById("email");
  const nameError = document.getElementById("nameError");
  const phoneError = document.getElementById("phoneError");
  const emailError = document.getElementById("emailError");
  const successModal = document.getElementById("successModal");
  const modalCloseBtn = document.getElementById("modalCloseBtn");

  // Инициализация маски для телефона (белорусский формат)
  Inputmask({
    mask: "+375 (99) 999-99-99",
    placeholder: "_",
    showMaskOnHover: false,
    showMaskOnFocus: true,
    clearIncomplete: true,
    definitions: {
      9: {
        validator: "[0-9]",
        cardinality: 1,
      },
    },
  }).mask(phoneInput);

  // Инициализация календаря
  flatpickr("#date", {
    dateFormat: "d.m.Y",
    minDate: "today",
    locale: "ru",
    disable: [
      function (date) {
        // Отключаем выходные
        return date.getDay() === 0 || date.getDay() === 6;
      },
    ],
  });

  // Инициализация выбора времени
  flatpickr("#time", {
    enableTime: true,
    noCalendar: true,
    dateFormat: "H:i",
    time_24hr: true,
    minuteIncrement: 30,
    minTime: "10:00",
    maxTime: "18:00",
  });

  // Валидация имени
  nameInput.addEventListener("input", function () {
    const nameRegex = /^[a-zA-Zа-яА-ЯёЁ\s]{3,20}$/;
    if (!nameRegex.test(nameInput.value)) {
      nameInput.classList.add("invalid");
      nameError.style.display = "block";
    } else {
      nameInput.classList.remove("invalid");
      nameError.style.display = "none";
    }
  });

  // Валидация телефона
  phoneInput.addEventListener("input", function () {
    const phoneRegex = /^\+375\s\(\d{2}\)\s\d{3}-\d{2}-\d{2}$/;
    if (!phoneRegex.test(phoneInput.value)) {
      phoneInput.classList.add("invalid");
      phoneError.style.display = "block";
    } else {
      phoneInput.classList.remove("invalid");
      phoneError.style.display = "none";
    }
  });

  // Валидация email
  emailInput.addEventListener("input", function () {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailInput.value)) {
      emailInput.classList.add("invalid");
      emailError.style.display = "block";
    } else {
      emailInput.classList.remove("invalid");
      emailError.style.display = "none";
    }
  });

  // Отправка формы
  form.addEventListener("submit", function (e) {
    e.preventDefault();

    // Проверка всех обязательных полей
    let isValid = true;

    if (
      nameInput.value.trim() === "" ||
      nameInput.classList.contains("invalid")
    ) {
      nameInput.classList.add("invalid");
      nameError.style.display = "block";
      isValid = false;
    }

    if (
      !phoneInput.inputmask.isComplete() ||
      phoneInput.classList.contains("invalid")
    ) {
      phoneInput.classList.add("invalid");
      phoneError.style.display = "block";
      isValid = false;
    }

    if (
      emailInput.value.trim() === "" ||
      emailInput.classList.contains("invalid")
    ) {
      emailInput.classList.add("invalid");
      emailError.style.display = "block";
      isValid = false;
    }

    if (isValid) {
      // Здесь можно добавить AJAX-запрос для отправки данных
      console.log("Форма отправлена:", {
        name: nameInput.value,
        phone: phoneInput.value,
        email: emailInput.value,
        date: document.getElementById("date").value,
        time: document.getElementById("time").value,
        message: document.getElementById("message").value,
      });

      // Показываем модальное окно
      successModal.style.display = "flex";
      document.body.style.overflow = "hidden";

      // Очищаем форму
      form.reset();
    }
  });

  // Закрытие модального окна
  modalCloseBtn.addEventListener("click", function () {
    successModal.style.display = "none";
    document.body.style.overflow = "";
  });

  // Закрытие модального окна при клике вне его
  successModal.addEventListener("click", function (e) {
    if (e.target === successModal) {
      successModal.style.display = "none";
      document.body.style.overflow = "";
    }
  });

  // Закрытие модального окна по ESC
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && successModal.style.display === "flex") {
      successModal.style.display = "none";
      document.body.style.overflow = "";
    }
  });
});
