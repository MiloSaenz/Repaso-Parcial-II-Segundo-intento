const express = require('express');
const router = express.Router();
const controller = require('../controllers/habitacion27.controller');

// Definición de rutas para la entidad "Carro"
router.get('/', controller.index);
// Nueva ruta para el formulario de creación
router.get('/create', controller.create);
// Ruta para ver detalles de un carro específico
router.get('/:id', controller.show);
// Ruta para manejar el envío del formulario de creación
router.post('/', controller.store);

module.exports = router;