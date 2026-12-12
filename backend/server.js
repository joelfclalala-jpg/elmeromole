
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const conexion = require("./config/db");

const clientesRoutes = require("./routes/clientes");
const productosRoutes = require("./routes/productos");

const app = express();

// CONFIGURACIÓN
app.use(cors());
app.use(express.json());

// PÁGINA PRINCIPAL
app.get("/", (req, res) => {
    res.send("Backend de El Mero Mole funcionando correctamente");
});

// PROBAR CONEXIÓN MYSQL
app.get("/probar-db", (req, res) => {
    conexion.query(
        "SELECT DATABASE() AS base",
        (error, resultados) => {
            if (error) {
                return res.status(500).json({
                    mensaje: "Error al comprobar MySQL",
                    error: error.message
                });
            }

            res.json({
                mensaje: "Conexión comprobada correctamente",
                base: resultados[0].base
            });
        }
    );
});

// RUTAS
app.use("/clientes", clientesRoutes);
app.use("/productos", productosRoutes);

// INICIAR SERVIDOR
const PUERTO = process.env.PORT || 3001;

app.listen(PUERTO, () => {
    console.log("-----------------------------------");
    console.log("BACKEND EL MERO MOLE");
    console.log("-----------------------------------");
    console.log(`Servidor iniciado en puerto ${PUERTO}`);
    console.log("Ruta clientes: /clientes");
    console.log("Ruta productos: /productos");
    console.log("Prueba MySQL: /probar-db");
    console.log("-----------------------------------");
});
