const express = require('express');
const SensorController = require('../controllers/SensorController');

const router = express.Router();
const controller = new SensorController();

// POST /lecturas
router.post('/', controller.registrarLectura.bind(controller));

// GET /sensores
router.get('/', controller.listarSensores.bind(controller));

module.exports = router;

