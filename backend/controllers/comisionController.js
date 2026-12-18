
const { Venta, Vendedor, Regla } = require('../models');
const { Op } = require('sequelize');

// Consultar comisiones por rango de fechas
const calcularComisiones = async (req, res) => {
    try {
        const { fechaInicio, fechaFin } = req.query;

        // Validar formato de fechas YYYY-MM-DD
        const formatoFecha = /^\d{4}-\d{2}-\d{2}$/;

        if (
            !fechaInicio ||
            !fechaFin ||
            !formatoFecha.test(fechaInicio) ||
            !formatoFecha.test(fechaFin)
        ) {
            return res.status(400).json({
                mensaje: 'Debe proporcionar fechaInicio y fechaFin en formato YYYY-MM-DD'
            });
        }

        const inicio = new Date(`${fechaInicio}T00:00:00.000Z`);
        const fin = new Date(`${fechaFin}T00:00:00.000Z`);

        if (
            Number.isNaN(inicio.getTime()) ||
            Number.isNaN(fin.getTime()) ||
            inicio.toISOString().slice(0, 10) !== fechaInicio ||
            fin.toISOString().slice(0, 10) !== fechaFin ||
            inicio > fin
        ) {
            return res.status(400).json({
                mensaje: 'El rango de fechas no es válido'
            });
        }

        // Incluir todo el día final
        const finExclusivo = new Date(fin);
        finExclusivo.setUTCDate(finExclusivo.getUTCDate() + 1);

        const ventas = await Venta.findAll({
            where: {
                fechaVenta: {
                    [Op.gte]: inicio,
                    [Op.lt]: finExclusivo
                }
            },
            include: [
                {
                    model: Vendedor,
                    as: 'vendedor',
                    attributes: ['idVendedor', 'nombres', 'apellidos']
                },
                {
                    model: Regla,
                    as: 'regla',
                    attributes: ['idRegla', 'nombre']
                }
            ],
            order: [['fechaVenta', 'ASC']]
        });

        // Agrupar las comisiones por vendedor
        const resumen = {};

        for (const venta of ventas) {
            const monto = Number(venta.monto);
            const porcentaje = Number(venta.porcentajeAplicado);

            const comision = Number(
                (monto * porcentaje / 100).toFixed(2)
            );

            const id = venta.idVendedor;

            if (!resumen[id]) {
                resumen[id] = {
                    idVendedor: id,
                    vendedor: `${venta.vendedor.nombres} ${venta.vendedor.apellidos}`,
                    cantidadVentas: 0,
                    totalVentas: 0,
                    totalComision: 0,
                    detalleVentas: []
                };
            }

            resumen[id].cantidadVentas++;

            resumen[id].totalVentas = Number(
                (resumen[id].totalVentas + monto).toFixed(2)
            );

            resumen[id].totalComision = Number(
                (resumen[id].totalComision + comision).toFixed(2)
            );

            resumen[id].detalleVentas.push({
                idVenta: venta.idVenta,
                fechaVenta: venta.fechaVenta,
                monto,
                porcentajeAplicado: porcentaje,
                regla: venta.regla.nombre,
                comision
            });
        }

        const resultados = Object.values(resumen);

        const totalVentas = Number(
            resultados.reduce((sum, item) => sum + item.totalVentas, 0).toFixed(2)
        );

        const totalComisiones = Number(
            resultados.reduce((sum, item) => sum + item.totalComision, 0).toFixed(2)
        );

        res.json({
            fechaInicio,
            fechaFin,
            cantidadVendedores: resultados.length,
            cantidadVentas: ventas.length,
            totalVentas,
            totalComisiones,
            vendedores: resultados
        });

    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al calcular comisiones',
            error: error.message
        });
    }
};

module.exports = {
    calcularComisiones
};
