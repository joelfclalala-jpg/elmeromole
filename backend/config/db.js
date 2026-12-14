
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
// CONEXIÓN A AIVEN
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
// FUNCIONES PARA VERIFICAR COLUMNAS
// ==========================================

function agregarFecha(tabla, callback) {
    const sql = `
        SELECT COUNT(*) AS existe
        FROM INFORMATION_SCHEMA.COLUMNS
        WHERE TABLE_SCHEMA = DATABASE()
        AND TABLE_NAME = ?
        AND COLUMN_NAME = 'fecha'
    `;

    conexion.query(sql, [tabla], (error, resultados) => {
        if (error) {
            return callback(error);
        }

        if (resultados[0].existe > 0) {
            console.log(`La columna fecha ya existe en ${tabla}.`);
            return callback(null);
        }

        const alterSql = `ALTER TABLE \`${tabla}\` ADD COLUMN fecha DATE DEFAULT NULL`;

        conexion.query(alterSql, (error) => {
            if (error) {
                return callback(error);
            }

            console.log(`Columna fecha agregada correctamente a ${tabla}.`);
            callback(null);
        });
    });
}

// ==========================================
// CONECTAR Y ACTUALIZAR BASE DE DATOS
// ==========================================

conexion.connect((error) => {
    if (error) {
        console.error("Error al conectar con Aiven:");
        console.error(error.message);
        return;
    }

    console.log("-----------------------------------");
    console.log("CONEXIÓN CON AIVEN ESTABLECIDA");
    console.log("Base de datos:", process.env.DB_NAME);
    console.log("-----------------------------------");

    // MOSTRAR VERSIÓN MYSQL
    conexion.query(
        "SELECT VERSION() AS version",
        (error, resultados) => {
            if (error) {
                console.error("Error al consultar versión:", error.message);
            } else {
                console.log("VERSIÓN MYSQL:", resultados[0].version);
            }
        }
    );

    // AGREGAR FECHA A CLIENTES
    agregarFecha("clientes", (error) => {
        if (error) {
            console.error("Error en columna fecha de clientes:", error.message);
            return;
        }

        // AGREGAR FECHA A PRODUCTOS
        agregarFecha("productos", (error) => {
            if (error) {
                console.error("Error en columna fecha de productos:", error.message);
                return;
            }

            console.log("-----------------------------------");
            console.log("ESTRUCTURA DE TABLAS ACTUALIZADA");
            console.log("-----------------------------------");

            // VERIFICAR CLIENTES
            conexion.query(
                "SHOW COLUMNS FROM clientes",
                (error, resultados) => {
                    if (error) {
                        console.error(error.message);
                        return;
                    }

                    console.log(
                        "COLUMNAS CLIENTES:",
                        resultados.map(columna => columna.Field)
                    );
                }
            );

            // VERIFICAR PRODUCTOS
            conexion.query(
                "SHOW COLUMNS FROM productos",
                (error, resultados) => {
                    if (error) {
                        console.error(error.message);
                        return;
                    }

                    console.log(
                        "COLUMNAS PRODUCTOS:",
                        resultados.map(columna => columna.Field)
                    );
                }
            );
        });
    });
});

module.exports = conexion;
