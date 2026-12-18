const express = require('express');
const router = express.Router();

const {
    calcularComisiones
} = require('../controllers/comisionController');

router.get('/', calcularComisiones);

module.exports = router;