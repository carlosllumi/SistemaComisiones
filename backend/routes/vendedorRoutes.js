const express = require('express');
const router = express.Router();

const {
    listarVendedores,
    crearVendedor
} = require('../controllers/vendedorController');

router.get('/', listarVendedores);
router.post('/', crearVendedor);

module.exports = router;