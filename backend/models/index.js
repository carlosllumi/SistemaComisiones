
const Vendedor = require('./Vendedor');
const Venta = require('./Venta');
const Regla = require('./Regla');

// Un vendedor puede tener muchas ventas
Vendedor.hasMany(Venta, {
    foreignKey: 'idVendedor',
    as: 'ventas'
});

// Cada venta pertenece a un vendedor
Venta.belongsTo(Vendedor, {
    foreignKey: 'idVendedor',
    as: 'vendedor'
});

// Una regla puede aplicarse a muchas ventas
Regla.hasMany(Venta, {
    foreignKey: 'idRegla',
    as: 'ventas'
});

// Cada venta utiliza una regla
Venta.belongsTo(Regla, {
    foreignKey: 'idRegla',
    as: 'regla'
});

module.exports = {
    Vendedor,
    Venta,
    Regla
};
