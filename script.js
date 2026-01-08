const mathPI = Math.PI;

// Получаем элементы DOM
const calculateBtn = document.getElementById('calculateBtn');
const output = document.getElementById('output');
const popupOverlay = document.getElementById('popupOverlay');
const userInput = document.getElementById('userInput');
const cancelBtn = document.getElementById('cancelBtn');
const submitBtn = document.getElementById('submitBtn');

// Функция открытия попапа
function openPopup() {
    popupOverlay.style.display = 'flex';
    userInput.focus();
}

// Функция закрытия попапа
function closePopup() {
    popupOverlay.style.display = 'none';
    userInput.value = '';
}

// Обработчик клика по кнопке "Начать расчёт"
calculateBtn.addEventListener('click', openPopup);

// Обработчик клика по кнопке "Отмена"
cancelBtn.addEventListener('click', closePopup);

// Обработчик нажатия Enter в поле ввода
userInput.addEventListener('keydown', function(e) {
    if (e.key === 'Enter') {
        submitCalculation();
    }
});

// Основная функция расчёта
function submitCalculation() {
    const inputValue = userInput.value.trim();

    // Проверяем на пустоту
    if (inputValue === '') {
        showError('Поле не может быть пустым. Введите число.');
        userInput.focus();
        return;
    }

    // Преобразуем в число и проверяем валидность
    const number = parseFloat(inputValue);
    if (isNaN(number)) {
        showError('Ошибка: введено не число. Пожалуйста, введите корректное числовое значение.');
        userInput.focus();
        return;
    }

    // Выполняем расчёт
    const result = mathPI * number;

    // Закрываем попап
    closePopup();

    // Формируем и выводим результат
    showResult({
        pi: mathPI.toFixed(10),
        input: number,
        result: result.toFixed(10)
    });
}

// Обработчик клика по кнопке "Рассчитать"
submitBtn.addEventListener('click', submitCalculation);

// Функция для отображения ошибки (в основном контейнере)
function showError(message) {
    output.innerHTML = `
        <div class="result__error">
            <p>${message}</p>
        </div>
    `;
}

// Функция для отображения результата
function showResult({ pi, input, result }) {
    output.innerHTML = `
        <div class="result__success">
            <p><strong>Число π:</strong> ${pi}</p>
            <p><strong>Ваше число:</strong> ${input}</p>
            <p>
                <strong>Результат (π × ${input}):</strong>
                <span class="result__value">${result}</span>
            </p>
        </div>
    `;
}

// Закрытие попапа при клике на оверлей (за пределами попапа)
popupOverlay.addEventListener('click', function(e) {
    if (e.target === popupOverlay) {
        closePopup();
    }
});

// Закрытие попапа по клавише Esc
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closePopup();
    }
});
