
const { Regla } = require('../models');
const { Op } = require('sequelize');

// Listar reglas
const listarReglas = async (req, res) => {
    try {
        const reglas = await Regla.findAll({
            order: [['montoMinimo', 'ASC']]
        });

        res.json(reglas);

    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al consultar reglas',
            error: error.message
        });
    }
};

// Crear regla
const crearRegla = async (req, res) => {
    try {
        const {
            nombre,
            montoMinimo,
            montoMaximo,
            porcentaje
        } = req.body;

        const minimo = Number(montoMinimo);
        const maximo = montoMaximo === null ||
                       montoMaximo === undefined ||
                       montoMaximo === ''
            ? null
            : Number(montoMaximo);

        const porcentajeNumero = Number(porcentaje);

        if (
            !nombre ||
            !Number.isFinite(minimo) ||
            !Number.isFinite(porcentajeNumero) ||
            minimo < 0 ||
            porcentajeNumero < 0 ||
            porcentajeNumero > 100 ||
            (maximo !== null &&
                (!Number.isFinite(maximo) || maximo <= minimo))
        ) {
            return res.status(400).json({
                mensaje: 'Los datos de la regla no son válidos'
            });
        }

        // Evitar rangos superpuestos entre reglas activas
        const reglasExistentes = await Regla.findAll({
            where: { estado: true }
        });

        const superpuesta = reglasExistentes.some(regla => {
            const otroMin = Number(regla.montoMinimo);
            const otroMax = regla.montoMaximo === null
                ? Infinity
                : Number(regla.montoMaximo);

            const nuevoMax = maximo === null
                ? Infinity
                : maximo;

            return minimo < otroMax && otroMin < nuevoMax;
        });

        if (superpuesta) {
            return res.status(409).json({
                mensaje: 'El rango se superpone con otra regla activa'
            });
        }

        const regla = await Regla.create({
            nombre,
            montoMinimo: minimo,
            montoMaximo: maximo,
            porcentaje: porcentajeNumero
        });

        res.status(201).json({
            mensaje: 'Regla creada correctamente',
            regla
        });

    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al crear regla',
            error: error.message
        });
    }
};

module.exports = {
    listarReglas,
    crearRegla
};
