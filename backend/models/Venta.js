
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Venta = sequelize.define('Venta', {
    idVenta: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },

    idVendedor: {
        type: DataTypes.INTEGER,
        allowNull: false
    },

    idRegla: {
        type: DataTypes.INTEGER,
        allowNull: false
    },

    fechaVenta: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW
    },

    monto: {
        type: DataTypes.DECIMAL(12, 2),
        allowNull: false
    },

    porcentajeAplicado: {
        type: DataTypes.DECIMAL(5, 2),
        allowNull: false
    }

}, {
    tableName: 'Ventas',
    timestamps: false
});

module.exports = Venta;
