
import { useEffect, useState } from "react";

function Productos() {
    const API = `${import.meta.env.VITE_API_URL}/productos`;

    const [productos, setProductos] = useState([]);
    const [id, setId] = useState("");
    const [nombre, setNombre] = useState("");
    const [descripcion, setDescripcion] = useState("");
    const [precio, setPrecio] = useState("");
    const [cantidad, setCantidad] = useState("");
    const [fecha, setFecha] = useState("");
    const [cargando, setCargando] = useState(false);

    // CONSULTAR PRODUCTOS
    const mostrarProductos = async () => {
        try {
            setCargando(true);

            const respuesta = await fetch(API);
            const datos = await respuesta.json();

            if (!respuesta.ok) {
                throw new Error(
                    datos.error || datos.mensaje || "Error al consultar productos"
                );
            }

            setProductos(datos);

        } catch (error) {
            console.error("Error al cargar productos:", error);
            alert("No se pudieron cargar los productos: " + error.message);
        } finally {
            setCargando(false);
        }
    };

    useEffect(() => {
        mostrarProductos();
    }, []);

    // LIMPIAR FORMULARIO
    const limpiar = () => {
        setId("");
        setNombre("");
        setDescripcion("");
        setPrecio("");
        setCantidad("");
        setFecha("");
    };

    // INSERTAR PRODUCTO
    const insertar = async () => {
        if (
            !nombre.trim() ||
            !descripcion.trim() ||
            precio === "" ||
            !fecha
        ) {
            alert("Completa todos los campos obligatorios, incluida la fecha.");
            return;
        }

        if (isNaN(Number(precio)) || Number(precio) <= 0) {
            alert("Ingresa un precio válido.");
            return;
        }

        if (cantidad !== "" && (!Number.isInteger(Number(cantidad)) || Number(cantidad) < 0)) {
            alert("Ingresa una cantidad válida.");
            return;
        }

        try {
            const respuesta = await fetch(API, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    nombre: nombre.trim(),
                    descripcion: descripcion.trim(),
                    precio: Number(precio),
                    cantidad: cantidad === "" ? null : Number(cantidad),
                    fecha
                })
            });

            const datos = await respuesta.json();

            if (!respuesta.ok) {
                throw new Error(
                    datos.error || datos.mensaje || "Error al insertar"
                );
            }

            alert("Producto registrado correctamente.");

            limpiar();
            await mostrarProductos();

        } catch (error) {
            console.error("Error al insertar:", error);
            alert("Error al insertar: " + error.message);
        }
    };

    // BUSCAR PRODUCTO
    const buscar = async () => {
        if (!id.trim()) {
            alert("Escribe el ID del producto.");
            return;
        }

        try {
            const respuesta = await fetch(
                `${API}/${encodeURIComponent(id.trim())}`
            );

            const datos = await respuesta.json();

            if (!respuesta.ok) {
                throw new Error(
                    datos.error || datos.mensaje || "Producto no encontrado"
                );
            }

            seleccionar(datos);
            alert("Producto encontrado.");

        } catch (error) {
            console.error("Error al buscar:", error);
            alert("Error al buscar: " + error.message);
        }
    };

    // SELECCIONAR PRODUCTO
    const seleccionar = (producto) => {
        setId(String(producto.id ?? ""));
        setNombre(producto.nombre ?? "");
        setDescripcion(producto.descripcion ?? "");
        setPrecio(String(producto.precio ?? ""));
        setCantidad(producto.cantidad == null ? "" : String(producto.cantidad));
        setFecha(producto.fecha ? String(producto.fecha).slice(0, 10) : "");
    };

    // MODIFICAR PRODUCTO
    const modificar = async () => {
        if (!id.trim()) {
            alert("Primero busca o selecciona un producto.");
            return;
        }

        if (
            !nombre.trim() ||
            !descripcion.trim() ||
            precio === "" ||
            !fecha
        ) {
            alert("Completa todos los campos obligatorios, incluida la fecha.");
            return;
        }

        if (isNaN(Number(precio)) || Number(precio) <= 0) {
            alert("Ingresa un precio válido.");
            return;
        }

        if (cantidad !== "" && (!Number.isInteger(Number(cantidad)) || Number(cantidad) < 0)) {
            alert("Ingresa una cantidad válida.");
            return;
        }

        try {
            const respuesta = await fetch(
                `${API}/${encodeURIComponent(id.trim())}`,
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        nombre: nombre.trim(),
                        descripcion: descripcion.trim(),
                        precio: Number(precio),
                        cantidad: cantidad === "" ? null : Number(cantidad),
                        fecha
                    })
                }
            );

            const datos = await respuesta.json();

            if (!respuesta.ok) {
                throw new Error(
                    datos.error || datos.mensaje || "Error al modificar"
                );
            }

            alert("Producto modificado correctamente.");

            limpiar();
            await mostrarProductos();

        } catch (error) {
            console.error("Error al modificar:", error);
            alert("Error al modificar: " + error.message);
        }
    };

    // ELIMINAR PRODUCTO
    const eliminar = async (idProducto = id) => {
        if (!idProducto || !String(idProducto).trim()) {
            alert("Primero selecciona o busca un producto.");
            return;
        }

        const confirmar = window.confirm(
            `¿Estás seguro de que deseas eliminar el producto con ID ${idProducto}?`
        );

        if (!confirmar) return;

        try {
            const respuesta = await fetch(
                `${API}/${encodeURIComponent(idProducto)}`,
                {
                    method: "DELETE"
                }
            );

            const datos = await respuesta.json();

            if (!respuesta.ok) {
                throw new Error(
                    datos.error || datos.mensaje || "Error al eliminar"
                );
            }

            alert("Producto eliminado correctamente.");

            await mostrarProductos();

            if (Number(id) === Number(idProducto)) {
                limpiar();
            }

        } catch (error) {
            console.error("Error al eliminar:", error);
            alert("Error al eliminar: " + error.message);
        }
    };

    // DISEÑO DE LA PÁGINA
    return (
        <div className="contenedor-productos">

            <h2>Administración de Productos</h2>

            <div className="formulario-productos">

                <label>ID del producto:</label>
                <input
                    type="number"
                    value={id}
                    onChange={(e) => setId(e.target.value)}
                    placeholder="Ingresa el ID"
                />

                <label>Nombre:</label>
                <input
                    type="text"
                    value={nombre}
                    onChange={(e) => setNombre(e.target.value)}
                    placeholder="Nombre del producto"
                />

                <label>Descripción:</label>
                <input
                    type="text"
                    value={descripcion}
                    onChange={(e) => setDescripcion(e.target.value)}
                    placeholder="Descripción del producto"
                />

                <label>Precio:</label>
                <input
                    type="number"
                    step="0.01"
                    value={precio}
                    onChange={(e) => setPrecio(e.target.value)}
                    placeholder="Precio del producto"
                />

                <label>Cantidad:</label>
                <input
                    type="number"
                    min="0"
                    step="1"
                    value={cantidad}
                    onChange={(e) => setCantidad(e.target.value)}
                    placeholder="Cantidad del producto"
                />

                <label>Fecha:</label>
                <input
                    type="date"
                    value={fecha}
                    onChange={(e) => setFecha(e.target.value)}
                />

                <div className="botones-productos">

                    <button type="button" onClick={insertar}>
                        Insertar
                    </button>

                    <button type="button" onClick={buscar}>
                        Buscar
                    </button>

                    <button type="button" onClick={modificar}>
                        Modificar
                    </button>

                    <button type="button" onClick={() => eliminar()}>
                        Eliminar
                    </button>

                    <button type="button" onClick={limpiar}>
                        Limpiar
                    </button>

                    <button type="button" onClick={mostrarProductos}>
                        Mostrar todos
                    </button>

                </div>
            </div>

            <div className="tabla-productos-contenedor">

                <h3>Lista de productos</h3>

                <p>
                    Total de productos: {productos.length}
                </p>

                <table className="tabla-productos">

                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Nombre</th>
                            <th>Descripción</th>
                            <th>Precio</th>
                            <th>Cantidad</th>
                            <th>Fecha</th>
                            <th>Acciones</th>
                        </tr>
                    </thead>

                    <tbody>

                        {cargando ? (
                            <tr>
                                <td colSpan="7">Cargando productos...</td>
                            </tr>
                        ) : productos.length > 0 ? (

                            productos.map((producto) => (

                                <tr key={producto.id}>
                                    <td>{producto.id}</td>
                                    <td>{producto.nombre}</td>
                                    <td>{producto.descripcion}</td>
                                    <td>
                                        ${Number(producto.precio).toFixed(2)}
                                    </td>
                                    <td>{producto.cantidad ?? ""}</td>
                                    <td>
                                        {producto.fecha
                                            ? String(producto.fecha).slice(0, 10)
                                            : ""}
                                    </td>

                                    <td>
                                        <button
                                            type="button"
                                            onClick={() => seleccionar(producto)}
                                        >
                                            Seleccionar
                                        </button>

                                        <button
                                            type="button"
                                            onClick={() => eliminar(producto.id)}
                                        >
                                            Eliminar
                                        </button>
                                    </td>
                                </tr>

                            ))

                        ) : (

                            <tr>
                                <td colSpan="7">
                                    No hay productos registrados.
                                </td>
                            </tr>

                        )}

                    </tbody>

                </table>

            </div>

        </div>
    );
}

export default Productos;
