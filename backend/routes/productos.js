
const express = require("express");
const router = express.Router();
const conexion = require("../config/db");

// ==================================
// CONSULTAR TODOS LOS PRODUCTOS
// ==================================
router.get("/", (req, res) => {
    const sql = "SELECT * FROM productos ORDER BY id ASC";

    conexion.query(sql, (error, resultados) => {
        if (error) {
            console.error("Error al consultar productos:", error.message);

            return res.status(500).json({
                mensaje: "Error al consultar productos",
                error: error.message
            });
        }

        res.status(200).json(resultados);
    });
});

// ==================================
// BUSCAR PRODUCTO POR ID
// ==================================
router.get("/:id", (req, res) => {
    const id = req.params.id;

    conexion.query(
        "SELECT * FROM productos WHERE id = ?",
        [id],
        (error, resultados) => {
            if (error) {
                console.error("Error al buscar producto:", error.message);

                return res.status(500).json({
                    mensaje: "Error al buscar producto",
                    error: error.message
                });
            }

            if (resultados.length === 0) {
                return res.status(404).json({
                    mensaje: "Producto no encontrado"
                });
            }

            res.status(200).json(resultados[0]);
        }
    );
});

// ==================================
// INSERTAR PRODUCTO
// ==================================
router.post("/", (req, res) => {
    const { nombre, descripcion, precio, cantidad } = req.body;

    if (
        !nombre ||
        !descripcion ||
        precio === undefined ||
        precio === null ||
        precio === ""
    ) {
        return res.status(400).json({
            mensaje: "Completa todos los campos obligatorios"
        });
    }

    const sql = `
        INSERT INTO productos
        (nombre, descripcion, precio, cantidad)
        VALUES (?, ?, ?, ?)
    `;

    conexion.query(
        sql,
        [nombre, descripcion, precio, cantidad ?? null],
        (error, resultado) => {
            if (error) {
                console.error("Error al registrar producto:", error.message);

                return res.status(500).json({
                    mensaje: "Error al registrar producto",
                    error: error.message
                });
            }

            res.status(201).json({
                mensaje: "Producto registrado correctamente",
                id: resultado.insertId
            });
        }
    );
});

// ==================================
// MODIFICAR PRODUCTO
// ==================================
router.put("/:id", (req, res) => {
    const id = req.params.id;
    const { nombre, descripcion, precio, cantidad } = req.body;

    if (
        !nombre ||
        !descripcion ||
        precio === undefined ||
        precio === null ||
        precio === ""
    ) {
        return res.status(400).json({
            mensaje: "Completa todos los campos obligatorios"
        });
    }

    const sql = `
        UPDATE productos
        SET nombre = ?, descripcion = ?, precio = ?, cantidad = ?
        WHERE id = ?
    `;

    conexion.query(
        sql,
        [nombre, descripcion, precio, cantidad ?? null, id],
        (error, resultado) => {
            if (error) {
                console.error("Error al modificar producto:", error.message);

                return res.status(500).json({
                    mensaje: "Error al modificar producto",
                    error: error.message
                });
            }

            if (resultado.affectedRows === 0) {
                return res.status(404).json({
                    mensaje: "Producto no encontrado"
                });
            }

            res.status(200).json({
                mensaje: "Producto modificado correctamente"
            });
        }
    );
});

// ==================================
// ELIMINAR PRODUCTO
// ==================================
router.delete("/:id", (req, res) => {
    const id = req.params.id;

    const sql = "DELETE FROM productos WHERE id = ?";

    conexion.query(sql, [id], (error, resultado) => {
        if (error) {
            console.error("Error al eliminar producto:", error.message);

            return res.status(500).json({
                mensaje: "Error al eliminar producto",
                error: error.message
            });
        }

        if (resultado.affectedRows === 0) {
            return res.status(404).json({
                mensaje: "Producto no encontrado"
            });
        }

        res.status(200).json({
            mensaje: "Producto eliminado correctamente"
        });
    });
});

module.exports = router;
