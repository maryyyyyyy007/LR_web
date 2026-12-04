const express = require('express');
const path = require('path');
const opticsRouter = require('./routes/optics');
const opticsService = require('./services/opticsService');

const app = express();
const PORT = 3000;

const DATA_FILE_PATH = path.join(__dirname, 'data/optics.json');

opticsService.init(DATA_FILE_PATH);

// 1. Парсинг JSON
app.use(express.json());

// 2. Логирование запросов
app.use((req, res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
    next();
});

// 3. РАЗДАЧА СТАТИКИ (ФРОНТЕНДА) 
// Эта строчка ищет файлы в папке dist в корне проекта
app.use(express.static(path.join(__dirname, '..', 'dist')));

// 4. Маршруты API
app.use('/optics', opticsRouter);

// 5. 404 (Если ни статика, ни API не совпали)
app.use((req, res) => {
    res.status(404).json({ error: 'Маршрут не найден' });
});

// 6. Error handler
app.use((err, req, res, next) => {
    console.error(err);
    res.status(500).json({ error: 'Внутренняя ошибка сервера' });
});

// 7. Запуск
app.listen(PORT, () => {
    console.log(`Сервер запущен по адресу http://localhost:${PORT}`);
});