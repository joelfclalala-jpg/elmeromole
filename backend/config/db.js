
const mysql = require("mysql2");
const fs = require("fs");
const path = require("path");

require("dotenv").config({
    path: path.join(__dirname, "..", ".env")
});

// CERTIFICADO SSL
const rutaRender = "/etc/secrets/ca.pem";

const rutaLocal = path.join(
    __dirname,
    "..",
    "certs",
    "ca.pem"
);

const rutaCertificado = fs.existsSync(rutaRender)
    ? rutaRender
    : rutaLocal;

if (!fs.existsSync(rutaCertificado)) {
    throw new Error(
        "No se encontró el certificado CA de Aiven: " +
        rutaCertificado
    );
}

// CONEXIÓN A AIVEN
const conexion = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: Number(process.env.DB_PORT),
    ssl: {
        ca: fs.readFileSync(rutaCertificado),
        rejectUnauthorized: true
    }
});

// CONECTAR
conexion.connect((error) => {
    if (error) {
        console.error("Error al conectar con Aiven:");
        console.error(error.message);
        return;
    }

    console.log("Conexión con Aiven establecida correctamente.");
    console.log("Base de datos:", process.env.DB_NAME);
});

module.exports = conexion;
