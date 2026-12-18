const sequelize = require('./config/database');

const testConnection = async () => {
    try {
        await sequelize.authenticate();

        console.log('================================');
        console.log('CONEXION EXITOSA A SQL SERVER');
        console.log('Base de datos: SistemaComisionesDB');
        console.log('================================');

    } catch (error) {
        console.error('ERROR DE CONEXION:');
        console.error(error.message);

    } finally {
        await sequelize.close();
    }
};

testConnection();