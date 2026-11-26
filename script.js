
console.log("Привет, VANROM!");

// Карточки услуг — показываем сразу
let cards = document.querySelectorAll(".service-card");

function showCards() {
    cards.forEach(function (card) {
        let cardTop = card.getBoundingClientRect().top;

        if (cardTop < window.innerHeight - 80) {
            card.classList.add("show");
        }
    });
}

window.addEventListener("scroll", showCards);
showCards();


// Выбор услуги из карточки
let serviceSelect = document.querySelector("#service");

if (serviceSelect) {
    let params = new URLSearchParams(window.location.search);
    let selectedService = params.get("service");

    if (selectedService) {
        serviceSelect.value = selectedService;
    }
}


// Форма записи
let form = document.querySelector(".contact-form");
let formMessage = document.querySelector("#form-message");

if (form) {
    form.addEventListener("submit", function (event) {
        event.preventDefault();

        let nameInput = document.querySelector("#name");
        let phoneInput = document.querySelector("#phone");

        let phone = phoneInput.value.replace(/\D/g, "");

        nameInput.classList.remove("error");
        phoneInput.classList.remove("error");

        if (nameInput.value.trim() === "") {
            formMessage.textContent = "Введите имя";
            formMessage.style.color = "#ff6600";
            nameInput.classList.add("error");
            return;
        }

        if (phone.length !== 11 || !phone.startsWith("7")) {
            formMessage.textContent = "Введите корректный номер телефона";
            formMessage.style.color = "#ff6600";
            phoneInput.classList.add("error");
            return;
        }

        if (serviceSelect && serviceSelect.value === "") {
            formMessage.textContent = "Выберите услугу";
            formMessage.style.color = "#ff6600";
            serviceSelect.classList.add("error");
            return;
        }

        formMessage.textContent = "Спасибо! Скоро мы с вами свяжемся.";
        formMessage.style.color = "#4caf50";

        nameInput.value = "";
        phoneInput.value = "";
        serviceSelect.value = "";
    });
}

// Кастомный курсор
let customCursor = document.querySelector(".custom-cursor");

if (customCursor) {
    document.addEventListener("mousemove", function (event) {
        customCursor.style.left = event.clientX + "px";
        customCursor.style.top = event.clientY + "px";
    });
}


