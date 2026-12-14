
import { useEffect, useState } from "react";

function Clientes() {
    const API = `${import.meta.env.VITE_API_URL}/clientes`;

    const [clientes, setClientes] = useState([]);
    const [id, setId] = useState("");
    const [nombre, setNombre] = useState("");
    const [correo, setCorreo] = useState("");
    const [direccion, setDireccion] = useState("");
    const [fecha, setFecha] = useState("");
    const [cargando, setCargando] = useState(false);

    // MOSTRAR TODOS LOS CLIENTES
    const mostrarClientes = async () => {
        try {
            setCargando(true);

            const respuesta = await fetch(API);
            const datos = await respuesta.json();

            if (!respuesta.ok) {
                throw new Error(datos.mensaje || "Error al cargar clientes");
            }

            setClientes(datos);
        } catch (error) {
            console.error("Error al cargar clientes:", error);
            alert("Error al cargar clientes: " + error.message);
        } finally {
            setCargando(false);
        }
    };

    useEffect(() => {
        mostrarClientes();
    }, []);

    // LIMPIAR CAMPOS
    const limpiar = () => {
        setId("");
        setNombre("");
        setCorreo("");
        setDireccion("");
        setFecha("");
    };

    // INSERTAR CLIENTE
    const insertar = async () => {
        if (!nombre.trim() || !correo.trim() || !direccion.trim() || !fecha) {
            alert("Completa todos los campos, incluida la fecha.");
            return;
        }

        try {
            const respuesta = await fetch(API, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    nombre,
                    correo,
                    direccion,
                    fecha
                })
            });

            const datos = await respuesta.json();

            if (!respuesta.ok) {
                throw new Error(datos.mensaje || "Error al insertar cliente");
            }

            alert("Cliente registrado correctamente.");
            limpiar();
            await mostrarClientes();

        } catch (error) {
            console.error("Error al insertar:", error);
            alert("Error al insertar cliente: " + error.message);
        }
    };

    // BUSCAR CLIENTE POR ID
    const buscar = async () => {
        if (!id.trim()) {
            alert("Ingresa el ID del cliente que deseas buscar.");
            return;
        }

        try {
            const respuesta = await fetch(
                `${API}/${encodeURIComponent(id.trim())}`
            );

            const datos = await respuesta.json();

            if (!respuesta.ok) {
                throw new Error(datos.mensaje || "Cliente no encontrado");
            }

            setId(String(datos.id));
            setNombre(datos.nombre || "");
            setCorreo(datos.correo || "");
            setDireccion(datos.direccion || "");
            setFecha(datos.fecha ? String(datos.fecha).slice(0, 10) : "");

            alert("Cliente encontrado correctamente.");

        } catch (error) {
            console.error("Error al buscar:", error);
            alert("Error al buscar cliente: " + error.message);
        }
    };

    // MODIFICAR CLIENTE
    const modificar = async () => {
        if (!id.trim()) {
            alert("Ingresa el ID del cliente que deseas modificar.");
            return;
        }

        if (!nombre.trim() || !correo.trim() || !direccion.trim() || !fecha) {
            alert("Completa todos los campos, incluida la fecha.");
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
                        nombre,
                        correo,
                        direccion,
                        fecha
                    })
                }
            );

            const datos = await respuesta.json();

            if (!respuesta.ok) {
                throw new Error(datos.mensaje || "Error al modificar cliente");
            }

            alert("Cliente modificado correctamente.");
            limpiar();
            await mostrarClientes();

        } catch (error) {
            console.error("Error al modificar:", error);
            alert("Error al modificar cliente: " + error.message);
        }
    };

    // ELIMINAR CLIENTE
    const eliminar = async () => {
        if (!id.trim()) {
            alert("Ingresa el ID del cliente que deseas eliminar.");
            return;
        }

        const confirmar = window.confirm(
            `¿Estás seguro de eliminar al cliente con ID ${id}?`
        );

        if (!confirmar) return;

        try {
            const respuesta = await fetch(
                `${API}/${encodeURIComponent(id.trim())}`,
                {
                    method: "DELETE"
                }
            );

            const datos = await respuesta.json();

            if (!respuesta.ok) {
                throw new Error(datos.mensaje || "Error al eliminar cliente");
            }

            alert("Cliente eliminado correctamente.");
            limpiar();
            await mostrarClientes();

        } catch (error) {
            console.error("Error al eliminar:", error);
            alert("Error al eliminar cliente: " + error.message);
        }
    };

    // SELECCIONAR CLIENTE DE LA TABLA
    const seleccionar = (cliente) => {
        setId(String(cliente.id));
        setNombre(cliente.nombre || "");
        setCorreo(cliente.correo || "");
        setDireccion(cliente.direccion || "");
        setFecha(cliente.fecha ? String(cliente.fecha).slice(0, 10) : "");
    };

    // DISEÑO DE LA PÁGINA
    return (
        <main className="pagina-clientes">

            <div className="encabezado-clientes">
                <span className="etiqueta-clientes">
                    Administración
                </span>

                <h1>Administración de Clientes</h1>

                <p>
                    Registra, busca, modifica y elimina clientes de El Mero Mole.
                </p>
            </div>

            <section className="formulario-clientes">

                <h2 className="titulo-formulario">
                    Datos del cliente
                </h2>

                <p className="descripcion-formulario">
                    Ingresa la información del cliente.
                </p>

                <div className="campos-clientes">

                    <div className="campo-cliente">
                        <label>ID del cliente</label>
                        <input
                            type="number"
                            placeholder="Escribe el ID para buscar"
                            value={id}
                            onChange={(e) => setId(e.target.value)}
                        />
                    </div>

                    <div className="campo-cliente">
                        <label>Nombre</label>
                        <input
                            type="text"
                            placeholder="Nombre completo"
                            value={nombre}
                            onChange={(e) => setNombre(e.target.value)}
                        />
                    </div>

                    <div className="campo-cliente">
                        <label>Correo electrónico</label>
                        <input
                            type="email"
                            placeholder="correo@ejemplo.com"
                            value={correo}
                            onChange={(e) => setCorreo(e.target.value)}
                        />
                    </div>

                    <div className="campo-cliente campo-direccion">
                        <label>Dirección</label>
                        <input
                            type="text"
                            placeholder="Dirección del cliente"
                            value={direccion}
                            onChange={(e) => setDireccion(e.target.value)}
                        />
                    </div>

                    <div className="campo-cliente">
                        <label>Fecha</label>
                        <input
                            type="date"
                            value={fecha}
                            onChange={(e) => setFecha(e.target.value)}
                        />
                    </div>

                </div>

                <div className="botones-clientes">

                    <button
                        type="button"
                        className="btn-insertar"
                        onClick={insertar}
                    >
                        Insertar
                    </button>

                    <button
                        type="button"
                        className="btn-buscar"
                        onClick={buscar}
                    >
                        Buscar
                    </button>

                    <button
                        type="button"
                        className="btn-modificar"
                        onClick={modificar}
                    >
                        Modificar
                    </button>

                    <button
                        type="button"
                        className="btn-eliminar"
                        onClick={eliminar}
                    >
                        Eliminar
                    </button>

                    <button
                        type="button"
                        className="btn-limpiar"
                        onClick={limpiar}
                    >
                        Limpiar
                    </button>

                    <button
                        type="button"
                        className="btn-mostrar"
                        onClick={mostrarClientes}
                    >
                        Mostrar todos
                    </button>

                </div>

            </section>

            {/* TABLA DE CLIENTES */}
            <section className="lista-clientes">

                <div className="encabezado-lista-clientes">
                    <h2>Lista de clientes</h2>

                    <span className="contador-clientes">
                        Total: {clientes.length}
                    </span>
                </div>

                <div className="tabla-clientes-contenedor">

                    <table className="tabla-clientes">

                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Nombre</th>
                                <th>Correo</th>
                                <th>Dirección</th>
                                <th>Fecha</th>
                                <th>Acciones</th>
                            </tr>
                        </thead>

                        <tbody>

                            {cargando ? (
                                <tr>
                                    <td colSpan="6">
                                        Cargando clientes...
                                    </td>
                                </tr>
                            ) : clientes.length > 0 ? (

                                clientes.map((cliente) => (
                                    <tr key={cliente.id}>
                                        <td>{cliente.id}</td>
                                        <td>{cliente.nombre}</td>
                                        <td>{cliente.correo}</td>
                                        <td>{cliente.direccion}</td>
                                        <td>
                                            {cliente.fecha
                                                ? String(cliente.fecha).slice(0, 10)
                                                : ""}
                                        </td>
                                        <td>
                                            <button
                                                type="button"
                                                className="btn-seleccionar"
                                                onClick={() => seleccionar(cliente)}
                                            >
                                                Seleccionar
                                            </button>
                                        </td>
                                    </tr>
                                ))

                            ) : (

                                <tr>
                                    <td colSpan="6" className="sin-clientes">
                                        No hay clientes registrados.
                                    </td>
                                </tr>

                            )}

                        </tbody>

                    </table>

                </div>

            </section>

        </main>
    );
}

export default Clientes;
