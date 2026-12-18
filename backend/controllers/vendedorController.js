
const { Vendedor } = require('../models');

// Listar vendedores
const listarVendedores = async (req, res) => {
    try {

        console.log('================================');
        console.log('SOLICITUD: LISTAR VENDEDORES');

        const vendedores = await Vendedor.findAll({
            order: [['idVendedor', 'DESC']]
        });

        console.log('Vendedores encontrados:', vendedores.length);

        console.log('Datos:', JSON.stringify(vendedores, null, 2));

        console.log('================================');

        return res.status(200).json(vendedores);

    } catch (error) {

        console.error('ERROR AL CONSULTAR VENDEDORES:', error);

        return res.status(500).json({
            mensaje: 'Error al consultar vendedores',
            error: error.message
        });

    }
};

// Registrar vendedor
const crearVendedor = async (req, res) => {
    try {
        const { nombres, apellidos, correo } = req.body;

        if (!nombres || !apellidos) {
            return res.status(400).json({
                mensaje: 'Nombres y apellidos son obligatorios'
            });
        }

        const vendedor = await Vendedor.create({
            nombres,
            apellidos,
            correo
        });

        res.status(201).json({
            mensaje: 'Vendedor registrado correctamente',
            vendedor
        });

    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al registrar vendedor',
            error: error.message
        });
    }
};

module.exports = {
    listarVendedores,
    crearVendedor
};
