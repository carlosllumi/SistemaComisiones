
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Regla = sequelize.define('Regla', {
    idRegla: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },

    nombre: {
        type: DataTypes.STRING(100),
        allowNull: false
    },

    montoMinimo: {
        type: DataTypes.DECIMAL(12, 2),
        allowNull: false
    },

    montoMaximo: {
        type: DataTypes.DECIMAL(12, 2),
        allowNull: true
    },

    porcentaje: {
        type: DataTypes.DECIMAL(5, 2),
        allowNull: false
    },

    estado: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: true
    }

}, {
    tableName: 'Reglas',
    timestamps: false
});

module.exports = Regla;
