const express = require('express');
const router = express.Router();
const opticsController = require('../controllers/opticsController');

router.get('/search', opticsController.searchOptics); 
router.get('/', opticsController.getAllOptics);
router.get('/:id', opticsController.getOpticById);
router.post('/', opticsController.createOptic);
router.patch('/:id', opticsController.updateOptic);
router.delete('/:id', opticsController.deleteOptic);

module.exports = router;