const mysql = require('mysql2');
require('dotenv').config();

const db = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
});

db.connect((err) => {

    if (err) {
        console.log("Error conectando MySQL");
        console.log(err);
        return;
    }

   
    console.log("MySQL conectado correctamente");
    console.log("Base de datos:", process.env.DB_NAME);
});

module.exports = db;