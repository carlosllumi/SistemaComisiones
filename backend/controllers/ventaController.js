
const { Venta, Vendedor, Regla } = require('../models');
const { Op } = require('sequelize');

// Listar ventas
const listarVentas = async (req, res) => {
    try {
        const ventas = await Venta.findAll({
            include: [
                {
                    model: Vendedor,
                    as: 'vendedor',
                    attributes: ['idVendedor', 'nombres', 'apellidos']
                },
                {
                    model: Regla,
                    as: 'regla'
                }
            ],
            order: [['fechaVenta', 'DESC']]
        });

        res.json(ventas);

    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al consultar ventas',
            error: error.message
        });
    }
};

// Registrar venta y asignar regla automáticamente
const crearVenta = async (req, res) => {
    try {
        const { idVendedor, fechaVenta, monto } = req.body;

        const montoNumero = Number(monto);
        const idNumero = Number(idVendedor);

        if (
            !Number.isInteger(idNumero) ||
            idNumero <= 0 ||
            !Number.isFinite(montoNumero) ||
            montoNumero <= 0
        ) {
            return res.status(400).json({
                mensaje: 'El vendedor y el monto deben ser válidos'
            });
        }

        // Verificar que exista el vendedor
        const vendedor = await Vendedor.findOne({
            where: {
                idVendedor: idNumero,
                estado: true
            }
        });

        if (!vendedor) {
            return res.status(404).json({
                mensaje: 'Vendedor no encontrado o inactivo'
            });
        }

        // Buscar la regla correspondiente al monto
        const reglas = await Regla.findAll({
            where: {
                estado: true,
                montoMinimo: {
                    [Op.lte]: montoNumero
                },
                [Op.or]: [
                    { montoMaximo: null },
                    {
                        montoMaximo: {
                            [Op.gt]: montoNumero
                        }
                    }
                ]
            }
        });

        if (reglas.length === 0) {
            return res.status(400).json({
                mensaje: 'No existe una regla para el monto de esta venta'
            });
        }

        if (reglas.length > 1) {
            return res.status(409).json({
                mensaje: 'Existe más de una regla para este monto'
            });
        }

        const regla = reglas[0];

        // Guardar el porcentaje aplicado en la venta
        const venta = await Venta.create({
            idVendedor: idNumero,
            idRegla: regla.idRegla,
            fechaVenta: fechaVenta || new Date(),
            monto: montoNumero,
            porcentajeAplicado: regla.porcentaje
        });

        res.status(201).json({
            mensaje: 'Venta registrada correctamente',
            venta,
            reglaAplicada: regla.nombre,
            porcentaje: regla.porcentaje,
            comision: Number(
                (montoNumero * Number(regla.porcentaje) / 100).toFixed(2)
            )
        });

    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al registrar venta',
            error: error.message
        });
    }
};

module.exports = {
    listarVentas,
    crearVenta
};
