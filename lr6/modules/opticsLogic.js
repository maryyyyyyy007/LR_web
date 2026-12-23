// ЗАДАНИЕ 2.1 (Фамилия Я): НОД (Наибольший общий делитель)
export function euclid(...args) {
    if (args.length === 0) return 0;
    
    const gcdTwo = (a, b) => {
        while (b !== 0) {
            let temp = b;
            b = a % b;
            a = temp;
        }
        return a;
    };

    let result = args[0];
    for (let i = 1; i < args.length; i++) {
        result = gcdTwo(result, args[i]);
    }
    return result;
}

// ЗАДАНИЕ 1.7 (Имя М): Сравнение двух объектов
export function isEqualObj(obj1, obj2) {
    const keys1 = Object.keys(obj1);
    const keys2 = Object.keys(obj2);

    if (keys1.length !== keys2.length) return false;

    for (let key of keys1) {
        if (obj1[key] !== obj2[key]) return false;
    }
    return true;
}

// ЗАДАНИЕ 1.3 (Имя М): Сумма квадратов значений массива
export function sumOfSquares(arr) {
    let sum = 0;
    for (let i = 0; i < arr.length; i++) {
        sum += arr[i] * arr[i];
    }
    return sum;
}

// ЗАДАНИЕ 3.3 (3 уровень): Функция flatten
// Принимает массив любой вложенности и делает его плоским
export function flatten(arr) {
    let result = [];
    for (let i = 0; i < arr.length; i++) {
        if (Array.isArray(arr[i])) {
            // Если элемент - массив, рекурсивно вызываем flatten и добавляем элементы
            result = result.concat(flatten(arr[i]));
        } else {
            result.push(arr[i]);
        }
    }
    return result;
}

// ЗАДАНИЕ 3.1 (3 уровень): Функция merge
// Объединяет несколько объектов в один. Если поле повторяется, берет значение из первого объекта
export function merge(...objects) {
    const result = {};
    
    for (let obj of objects) {
        for (let key in obj) {
            // Если ключа еще нет в результате, добавляем его
            // Если ключ уже есть (встретился раньше), мы его пропускаем, чтобы сохранить первое значение
            if (!(key in result)) {
                result[key] = obj[key];
            }
        }
    }
    return result;
}


