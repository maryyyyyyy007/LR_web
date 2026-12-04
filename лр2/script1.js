// ЛР 2. Calculator. JavaScript
// Программирование логики калькулятора: обработчики событий кнопок,
// доступ к HTML-элементам, вычисления.
window.onload = function () {

    // ===== Шаг 1: Инициализация переменных =====
    let a = '';                    // Первое число (строка)
    let b = '';                    // Второе число (строка)
    let expressionResult = '';     // Результат вычисления
    let selectedOperation = null;  // Выбранная операция

    // ===== Шаг 2: Получение доступа к элементам калькулятора =====
    // Экран калькулятора (поле вывода)
    const outputElement = document.getElementById('result');
    // Все кнопки с цифрами и точкой (их id начинается с "btn_digit_")
    const digitButtons = document.querySelectorAll('[id ^= "btn_digit_"]');

    // ===== Вывод всего примера одной строкой =====
    // На экране отображается введённый пример целиком: "12 + 5".
    // После нажатия "=" переменные b и selectedOperation очищаются,
    // поэтому функция выводит только правильный ответ.
    function updateDisplay() {
        let line = a;
        if (selectedOperation) {
            line += ' ' + selectedOperation + ' ' + b;
        }
        outputElement.innerHTML = (line === '') ? '0' : line;
        // подгоняем размер шрифта под длину примера, чтобы он поместился на экране
        if (line.length > 14) outputElement.style.fontSize = '1.1rem';
        else if (line.length > 9) outputElement.style.fontSize = '1.6rem';
        else outputElement.style.fontSize = '2.2rem';
    }

    // Текущее вводимое число: второе - если операция выбрана и b уже начато, иначе первое
    function getCurrentValue() {
        if (selectedOperation && b !== '') return b;
        return a;
    }

    // Записать новое значение в текущее число и вывести пример на экран
    function setCurrentValue(value) {
        if (selectedOperation && b !== '') b = value;
        else a = value;
        updateDisplay();
    }

    // ===== Шаг 3: Обработка нажатия на цифровые кнопки =====
    function onDigitButtonClicked(digit) {
        // Операция не выбрана - вводим первое число
        if (!selectedOperation) {
            // Не пытаемся добавить вторую точку
            if ((digit !== '.') || (digit === '.' && !a.includes(digit))) {
                a += digit;   // цифра дописывается в конец строки
            }
        }
        // Операция выбрана - вводим второе число
        else {
            if ((digit !== '.') || (digit === '.' && !b.includes(digit))) {
                b += digit;
            }
        }
        // выводим весь пример одной строкой, например "12 + 5"
        updateDisplay();
    }

    // ===== Шаг 4: Обработчики событий кнопок =====
    // Цифровые кнопки и точка - по тексту на кнопке
    digitButtons.forEach(button => {
        button.onclick = function () {
            const digitValue = button.innerHTML;
            onDigitButtonClicked(digitValue);
        };
    });

    // Вычисление по выбранной операции (switch)
    function calculate(left, right, operation) {
        switch (operation) {
            case 'x':
                return (+left) * (+right);
            case '+':
                return (+left) + (+right);
            case '-':
                return (+left) - (+right);
            case '/':
                return (+left) / (+right);
            case '^':   // индивидуальная операция - возведение в степень
                return Math.pow(+left, +right);
            default:
                return NaN;
        }
    }

    // Обычные бинарные операции (x, /, ^)
    function selectOperation(operation) {
        if (a === '') return;
        selectedOperation = operation;
        updateDisplay();   // показываем выбранную операцию в примере
    }

    // Накапливаемые сложение/вычитание: перед новым нажатием +/- 
    // выполняем накопленное вычисление (задания 9 и 10)
    function prepareAccumulation(operation) {
        if (a === '') return;
        if (b !== '' && selectedOperation) {
            a = String(calculate(a, b, selectedOperation));
            b = '';
        }
        selectedOperation = operation;
        updateDisplay();   // показываем накопленный результат и операцию
    }

    // Кнопки операций
    document.getElementById('btn_op_mult').onclick = function () {
        selectOperation('x');
    };
    document.getElementById('btn_op_div').onclick = function () {
        selectOperation('/');
    };
    document.getElementById('btn_op_plus').onclick = function () {
        prepareAccumulation('+');
    };
    document.getElementById('btn_op_minus').onclick = function () {
        prepareAccumulation('-');
    };
    // Индивидуальная операция - возведение в степень xʸ (задание 12)
    document.getElementById('btn_op_pow').onclick = function () {
        selectOperation('^');
    };

    // ===== Шаг 5: Кнопка очистки =====
    document.getElementById('btn_op_clear').onclick = function () {
        a = '';
        b = '';
        selectedOperation = null;
        expressionResult = '';
        updateDisplay();   // экран очищается и показывает 0
    };

    // ===== Шаг 6: Кнопка равно =====
    document.getElementById('btn_op_equal').onclick = function () {
        // Проверяем, что есть оба числа и операция
        if (a === '' || b === '' || !selectedOperation) return;

        // Защита от деления на ноль
        if (selectedOperation === '/' && (+b) === 0) {
            outputElement.innerHTML = 'Дел. на 0';
            a = '';
            b = '';
            selectedOperation = null;
            return;
        }

        expressionResult = calculate(a, b, selectedOperation);

        // Сохраняем результат и очищаем второе число с операцией:
        // пример очищается, на экране остаётся только правильный ответ
        a = expressionResult.toString();
        b = '';
        selectedOperation = null;

        // Показываем правильный ответ на экране
        updateDisplay();
    };

    // ===== Задание 1: операция смены знака +/- (умножение на -1) =====
    document.getElementById('btn_op_sign').onclick = function () {
        const current = getCurrentValue();
        if (current === '') return;
        setCurrentValue(String(-(+current)));
    };

    // ===== Задание 2: вычисление процента % (деление на 100) =====
    document.getElementById('btn_op_percent').onclick = function () {
        const current = getCurrentValue();
        if (current === '') return;
        setCurrentValue(String((+current) / 100));
    };

    // ===== Задание 3: стирание последней цифры (backspace, метод slice) =====
    document.getElementById('btn_op_backspace').onclick = function () {
        if (selectedOperation && b !== '') {
            b = b.slice(0, -1);                       // убираем последний символ
        } else if (a !== '') {
            a = a.slice(0, -1);
        }
        updateDisplay();
    };

    // ===== Задание 4: смена цвета фона по кнопке (style.backgroundColor) =====
    const bgPalette = ['#0b0b0b', '#1f1f1f', '#4a0d12', '#0d2b21', '#0d1f45'];
    let bgIndex = 0;
    document.getElementById('btn_theme_bg').onclick = function () {
        bgIndex = (bgIndex + 1) % bgPalette.length;
        document.body.style.background = bgPalette[bgIndex];
    };

    // ===== Задание 5: квадратный корень √ (Math.sqrt) =====
    document.getElementById('btn_op_sqrt').onclick = function () {
        const current = getCurrentValue();
        if (current === '') return;
        const result = Math.sqrt(+current);
        if (isNaN(result)) {              // корень из отрицательного числа
            outputElement.innerHTML = 'Ошибка';
            return;
        }
        setCurrentValue(String(result));
    };

    // ===== Задание 6: возведение в квадрат x² (умножение на само себя) =====
    document.getElementById('btn_op_square').onclick = function () {
        const current = getCurrentValue();
        if (current === '') return;
        setCurrentValue(String((+current) * (+current)));
    };

    // ===== Задание 7: факториал x! (цикл) =====
    document.getElementById('btn_op_fact').onclick = function () {
        const current = getCurrentValue();
        const n = +current;
        if (current === '' || n < 0 || !Number.isInteger(n) || n > 170) {
            outputElement.innerHTML = 'Ошибка';
            return;
        }
        let factorial = 1;
        for (let i = 2; i <= n; i++) {
            factorial *= i;
        }
        setCurrentValue(String(factorial));
    };

    // ===== Задание 8: кнопка, добавляющая сразу три нуля (000) =====
    document.getElementById('btn_op_triple0').onclick = function () {
        onDigitButtonClicked('000');
    };

    // Задания 9 и 10 (накапливаемые сложение и вычитание) реализованы
    // в функции prepareAccumulation выше - кнопки "+" и "-".

    // ===== Задание 11: смена цвета окна вывода результата по кнопке =====
    const screenPalette = ['#000000', '#1b1b1b', '#3d0505', '#07301f', '#071a3d'];
    let screenIndex = 0;
    document.getElementById('btn_theme_screen').onclick = function () {
        screenIndex = (screenIndex + 1) % screenPalette.length;
        outputElement.style.backgroundColor = screenPalette[screenIndex];
    };
};
