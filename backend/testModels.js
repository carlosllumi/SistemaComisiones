
const sequelize = require('./config/database');

const { Vendedor, Venta, Regla } = require('./models');

const testModels = async () => {
    try {
        await sequelize.authenticate();

        console.log('CONEXION SQL SERVER: EXITOSA');

        console.log('\nMODELOS REGISTRADOS:');

        console.log('Vendedor:', Vendedor.tableName);
        console.log('Venta:', Venta.tableName);
        console.log('Regla:', Regla.tableName);

        console.log('\nRELACIONES:');

        console.log(
            'Vendedor -> Ventas:',
            Vendedor.associations.ventas ? 'OK' : 'ERROR'
        );

        console.log(
            'Venta -> Vendedor:',
            Venta.associations.vendedor ? 'OK' : 'ERROR'
        );

        console.log(
            'Regla -> Ventas:',
            Regla.associations.ventas ? 'OK' : 'ERROR'
        );

        console.log(
            'Venta -> Regla:',
            Venta.associations.regla ? 'OK' : 'ERROR'
        );

        console.log('\nPRUEBA FINALIZADA');

    } catch (error) {
        console.error('ERROR:', error.message);

    } finally {
        await sequelize.close();
    }
};

testModels();
