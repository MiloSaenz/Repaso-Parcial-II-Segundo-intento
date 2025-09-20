const express = require('express');
const router = express.Router();
const controller = require('../controllers/habitacion27.controller');

// Definición de rutas para la entidad "Carro"
router.get('/', controller.index);
module.exports = router;