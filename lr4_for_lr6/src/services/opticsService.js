const fileService = require('./fileService');

let dataFilePath;

const init = (filePath) => {
    dataFilePath = filePath;
};

// Поиск по названию (query-параметр title)
const findAll = (title) => {
    const items = fileService.readData(dataFilePath);
    if (title) {
        return items.filter(item =>
            item.title.toLowerCase().includes(title.toLowerCase())
        );
    }
    return items;
};

const findOne = (id) => {
    const items = fileService.readData(dataFilePath);
    return items.find(item => item.id === id);
};

const create = (data) => {
    const items = fileService.readData(dataFilePath);

    const newId = items.length > 0
        ? Math.max(...items.map(i => i.id)) + 1
        : 1;

    const newItem = { id: newId, ...data };
    items.push(newItem);
    fileService.writeData(dataFilePath, items);

    return newItem;
};

const update = (id, data) => {
    const items = fileService.readData(dataFilePath);
    const index = items.findIndex(i => i.id === id);

    if (index === -1) return null;

    items[index] = { ...items[index], ...data };
    fileService.writeData(dataFilePath, items);

    return items[index];
};

const remove = (id) => {
    const items = fileService.readData(dataFilePath);
    const filtered = items.filter(i => i.id !== id);

    if (filtered.length === items.length) {
        return false;
    }

    fileService.writeData(dataFilePath, filtered);
    return true;
};

module.exports = { init, findAll, findOne, create, update, remove };