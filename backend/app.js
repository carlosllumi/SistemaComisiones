
const express = require('express');
const cors = require('cors');

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Ruta principal
app.get('/', (req, res) => {
    res.json({
        mensaje: 'API Sistema de Comisiones',
        estado: 'Funcionando'
    });
});

// Verificar servidor
app.get('/api/health', (req, res) => {
    res.json({
        estado: 'OK',
        mensaje: 'Servidor funcionando correctamente'
    });
});

// Rutas del sistema
app.use('/api/vendedores', require('./routes/vendedorRoutes'));
app.use('/api/reglas', require('./routes/reglaRoutes'));
app.use('/api/ventas', require('./routes/ventaRoutes'));
app.use('/api/comisiones', require('./routes/comisionRoutes'));

module.exports = app;
