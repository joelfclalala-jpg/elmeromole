
const mysql = require("mysql2");
const fs = require("fs");
const path = require("path");

require("dotenv").config({
    path: path.join(__dirname, "..", ".env")
});

// ==========================================
// CERTIFICADO SSL DE AIVEN
// ==========================================

const rutaCertificado = process.env.RENDER
    ? "/etc/secrets/ca.pem"
    : path.join(__dirname, "..", "certs", "ca.pem");

if (!fs.existsSync(rutaCertificado)) {
    throw new Error(
        "No se encontró el certificado CA de Aiven: " +
        rutaCertificado
    );
}

// ==========================================
// CONEXIÓN A LA BASE DE DATOS
// ==========================================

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

// ==========================================
// CONECTAR Y COMPROBAR BASE DE DATOS
// ==========================================

conexion.connect((error) => {
    if (error) {
        console.error("Error al conectar con Aiven:");
        console.error(error.message);
        return;
    }

    console.log("==================================");
    console.log("CONEXIÓN CON AIVEN ESTABLECIDA");
    console.log("Base de datos:", process.env.DB_NAME);
    console.log("==================================");

    // COMPROBAR CLIENTES
    conexion.query(
        "SHOW COLUMNS FROM clientes",
        (error, resultados) => {
            if (error) {
                console.error(
                    "Error al consultar columnas de clientes:",
                    error.message
                );
                return;
            }

            const columnas = resultados.map(columna => columna.Field);

            console.log("Columnas de clientes:", columnas);

            if (columnas.includes("fecha")) {
                console.log("La columna fecha existe en clientes.");
            } else {
                console.error("FALTA LA COLUMNA fecha EN clientes.");
            }
        }
    );

    // COMPROBAR PRODUCTOS
    conexion.query(
        "SHOW COLUMNS FROM productos",
        (error, resultados) => {
            if (error) {
                console.error(
                    "Error al consultar columnas de productos:",
                    error.message
                );
                return;
            }

            const columnas = resultados.map(columna => columna.Field);

            console.log("Columnas de productos:", columnas);

            if (columnas.includes("fecha")) {
                console.log("La columna fecha existe en productos.");
            } else {
                console.error("FALTA LA COLUMNA fecha EN productos.");
            }
        }
    );
});

module.exports = conexion;
