const express = require('express');
const router = express.Router();

const {
    listarReglas,
    crearRegla
} = require('../controllers/reglaController');

router.get('/', listarReglas);
router.post('/', crearRegla);

module.exports = router;