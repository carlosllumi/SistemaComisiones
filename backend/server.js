
require('dotenv').config();

const app = require('./app');
const sequelize = require('./config/database');

const PORT = process.env.PORT || 3000;

const iniciarServidor = async () => {
    try {
        await sequelize.authenticate();

        console.log('CONEXION A SQL SERVER EXITOSA');

        app.listen(PORT, () => {
            console.log(`SERVIDOR ACTIVO EN PUERTO ${PORT}`);
            console.log(`URL: http://localhost:${PORT}`);
        });

    } catch (error) {
        console.error('ERROR AL INICIAR EL SERVIDOR:');
        console.error(error.message);

        process.exit(1);
    }
};

iniciarServidor();
