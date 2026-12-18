// Ожидание полной загрузки страницы
document.addEventListener("DOMContentLoaded", function () {
    
    // Поиск формы и блока для вывода результата
    const form = document.getElementById("regForm");
    const result = document.getElementById("result");
    
    // Обработка отправки формы
    form.addEventListener("submit", function (event) {
        // Отмена стандартной отправки и перезагрузки страницы
        event.preventDefault();
        
        // Если проверка пройдена, то данные будут показаны
        if (validateForm()) {
            showResult();
        }
    });

    // Проверка заполнения формы (true, если ошибок нет)
    function validateForm() {
        // флаг "форма заполнена верно"
        let valid = true;
        
        // Проверка имени
        const name = document.getElementById("name");
        const nameError = document.getElementById("nameError");
        nameError.textContent = "";
        name.classList.remove("is-invalid");
        if (name.value.trim() === "") {
            nameError.textContent = "Введите имя";
            name.classList.add("is-invalid");
            valid = false;
        }

        // Проверка электронной почты
        const email = document.getElementById("email");
        const emailError = document.getElementById("emailError");
        emailError.textContent = "";
        email.classList.remove("is-invalid");
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (email.value.trim() === "") {
            emailError.textContent = "Введите электронную почту";
            email.classList.add("is-invalid");
            valid = false;
        }
        else if (!emailPattern.test(email.value.trim())) {
            emailError.textContent = "Некорректный адрес почты";
            email.classList.add("is-invalid");
            valid = false;
        }

        // Проверка пароля
        const password = document.getElementById("password");
        const passwordError = document.getElementById("passwordError");
        passwordError.textContent = "";
        password.classList.remove("is-invalid");
        if (password.value.length < 8) {
            passwordError.textContent = "Пароль должен содержать не менее 8 символов";
            password.classList.add("is-invalid");
            valid = false;
        }

        // Проверка интересов
        const interests = document.querySelectorAll(".interest:checked"); // Только отмеченные
        const interestError = document.getElementById("interestError");
        interestError.textContent = "";
        if (interests.length === 0) {
            interestError.textContent = "Выберите хотя бы один интерес";
            valid = false;
        }

        return valid;
    }

    // Вывод введенных данных на страницу
    function showResult() {
        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value;
        
        // Сборка отмеченных интересов в массив, затем в строку через запятую
        const interests = Array.from(document.querySelectorAll(".interest:checked")).map(function (checkbox) {
            return checkbox.value;
        }).join(", ");

        // Пароль выводится звездочками
        const stars = "*".repeat(password.length);

        // Формирование результата
        result.innerHTML =
            "<h5>Введенные данные:</h5>" +
            "<p><strong>Имя:</strong> " + name + "</p>" +
            "<p><strong>Почта:</strong> " + email + "</p>" +
            "<p><strong>Пароль:</strong> " + stars + "</p>" +
            "<p><strong>Интересы:</strong> " + interests + "</p>";

        result.style.display = "block"; // Показать блок
    }
});