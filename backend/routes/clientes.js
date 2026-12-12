
const express = require("express");
const router = express.Router();
const conexion = require("../config/db");

// ==================================
// MOSTRAR TODOS LOS CLIENTES (GET)
// ==================================
router.get("/", (req, res) => {
    const sql = "SELECT * FROM clientes ORDER BY id ASC";

    conexion.query(sql, (error, resultados) => {
        if (error) {
            console.error("Error al consultar clientes:", error.message);

            return res.status(500).json({
                mensaje: "Error al consultar los clientes",
                error: error.message
            });
        }

        res.status(200).json(resultados);
    });
});

// ==================================
// INSERTAR CLIENTE (POST)
// ==================================
router.post("/", (req, res) => {
    const { nombre, correo, direccion } = req.body;

    if (!nombre || !correo || !direccion) {
        return res.status(400).json({
            mensaje: "Todos los campos son obligatorios"
        });
    }

    const sql = `
        INSERT INTO clientes (nombre, correo, direccion)
        VALUES (?, ?, ?)
    `;

    conexion.query(
        sql,
        [nombre, correo, direccion],
        (error, resultado) => {
            if (error) {
                console.error("Error al insertar cliente:", error.message);

                return res.status(500).json({
                    mensaje: "Error al registrar el cliente",
                    error: error.message
                });
            }

            res.status(201).json({
                mensaje: "Cliente registrado correctamente",
                id: resultado.insertId
            });
        }
    );
});

// ==================================
// BUSCAR CLIENTE POR ID (GET)
// ==================================
router.get("/:id", (req, res) => {
    const { id } = req.params;

    const sql = "SELECT * FROM clientes WHERE id = ?";

    conexion.query(sql, [id], (error, resultados) => {
        if (error) {
            console.error("Error al buscar cliente:", error.message);

            return res.status(500).json({
                mensaje: "Error al buscar el cliente",
                error: error.message
            });
        }

        if (resultados.length === 0) {
            return res.status(404).json({
                mensaje: "Cliente no encontrado"
            });
        }

        res.status(200).json(resultados[0]);
    });
});

// ==================================
// MODIFICAR CLIENTE (PUT)
// ==================================
router.put("/:id", (req, res) => {
    const { id } = req.params;
    const { nombre, correo, direccion } = req.body;

    if (!nombre || !correo || !direccion) {
        return res.status(400).json({
            mensaje: "Completa todos los campos"
        });
    }

    const sql = `
        UPDATE clientes
        SET nombre = ?, correo = ?, direccion = ?
        WHERE id = ?
    `;

    conexion.query(
        sql,
        [nombre, correo, direccion, id],
        (error, resultado) => {
            if (error) {
                console.error("Error al modificar cliente:", error.message);

                return res.status(500).json({
                    mensaje: "Error al modificar el cliente",
                    error: error.message
                });
            }

            if (resultado.affectedRows === 0) {
                return res.status(404).json({
                    mensaje: "Cliente no encontrado"
                });
            }

            res.status(200).json({
                mensaje: "Cliente modificado correctamente"
            });
        }
    );
});

// ==================================
// ELIMINAR CLIENTE (DELETE)
// ==================================
router.delete("/:id", (req, res) => {
    const { id } = req.params;

    const sql = "DELETE FROM clientes WHERE id = ?";

    conexion.query(sql, [id], (error, resultado) => {
        if (error) {
            console.error("Error al eliminar cliente:", error.message);

            return res.status(500).json({
                mensaje: "Error al eliminar el cliente",
                error: error.message
            });
        }

        if (resultado.affectedRows === 0) {
            return res.status(404).json({
                mensaje: "Cliente no encontrado"
            });
        }

        res.status(200).json({
            mensaje: "Cliente eliminado correctamente"
        });
    });
});

module.exports = router;
