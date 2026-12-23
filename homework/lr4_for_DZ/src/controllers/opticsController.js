const opticsService = require('../services/opticsService');

const searchOptics = (req, res) => {
    const { q } = req.query; 
    if (!q) {
        return res.status(400).json({ error: 'Укажите параметр поиска, например: /optics/search?q=очки' });
    }

    const results = opticsService.findAll(q);
    res.json(results);
};


const getAllOptics = (req, res) => {
    const { title } = req.query;
    const items = opticsService.findAll(title);
    res.json(items);
};

const getOpticById = (req, res) => {
    const id = parseInt(req.params.id);
    const item = opticsService.findOne(id);

    if (!item) {
        return res.status(404).json({ error: 'Карточка не найдена' });
    }
    res.json(item);
};

const createOptic = (req, res) => {
    const { src, title, text } = req.body;

    if (!src || !title || !text) {
        return res.status(400).json({ error: 'Не все поля заполнены' });
    }

    const newItem = opticsService.create({ src, title, text });
    res.status(201).json(newItem);
};

const updateOptic = (req, res) => {
    const id = parseInt(req.params.id);
    const updated = opticsService.update(id, req.body);

    if (!updated) {
        return res.status(404).json({ error: 'Карточка не найдена' });
    }
    res.json(updated);
};

const deleteOptic = (req, res) => {
    const id = parseInt(req.params.id);
    const success = opticsService.remove(id);

    if (!success) {
        return res.status(404).json({ error: 'Карточка не найдена' });
    }
    res.status(204).send();
};

module.exports = {
    getAllOptics,
    getOpticById,
    createOptic,
    updateOptic,
    deleteOptic,
    searchOptics 
};