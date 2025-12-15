const { Sequelize } = require('sequelize');


const sequelize = new Sequelize(
    process.env.DB_NAME,
    process.env.DB_USER,
    process.env.DB_PASSWORD,
    {
        host: process.env.DB_HOST,
        port: process.env.DB_PORT,
        dialect: 'postgres',
        logging: true
    }
);


sequelize.authenticate()
    .then(() => console.log("DB AUTHENTICATED !!!!!"))
    .catch((err) => console.log("DB AUTHENTICATION FAILED !!!!", err))



module.exports = sequelize