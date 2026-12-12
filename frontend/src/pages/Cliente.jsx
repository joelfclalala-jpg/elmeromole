
import { useEffect, useState } from "react";

function Cliente() {
  const API = "http://localhost:3001/cliente";

  const [clientes, setClientes] = useState([]);
  const [nombre, setNombre] = useState("");
  const [correo, setCorreo] = useState("");
  const [direccion, setDireccion] = useState("");
  const [idEditar, setIdEditar] = useState(null);
  const [mensaje, setMensaje] = useState("");
  const [error, setError] = useState("");

  // CONSULTAR CLIENTES
  const obtenerCliente = async () => {
    try {
      const respuesta = await fetch(API);

      if (!respuesta.ok) {
        throw new Error("No fue posible consultar los clientes");
      }

      const datos = await respuesta.json();
      setClientes(datos);
      setError("");
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => {
    obtenerClientes();
  }, []);

  // LIMPIAR FORMULARIO
  const limpiarFormulario = () => {
    setNombre("");
    setCorreo("");
    setDireccion("");
    setIdEditar(null);
    setMensaje("");
  };

  // REGISTRAR O ACTUALIZAR CLIENTE
  const guardarCliente = async (e) => {
    e.preventDefault();

    const datos = {
      nombre,
      correo,
      direccion
    };

    try {
      const url = idEditar
        ? `${API}/${idEditar}`
        : API;

      const metodo = idEditar ? "PUT" : "POST";

      const respuesta = await fetch(url, {
        method: metodo,
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(datos)
      });

      const resultado = await respuesta.json();

      if (!respuesta.ok) {
        throw new Error(
          resultado.message || "No se pudo guardar el cliente"
        );
      }

      setMensaje(
        resultado.mensaje ||
        (idEditar
          ? "Cliente actualizado correctamente"
          : "Cliente registrado correctamente")
      );

      limpiarFormulario();
      await obtenerClientes();

    } catch (err) {
      setError(err.message);
    }
  };

  // PREPARAR EDICIÓN
  const editarCliente = (cliente) => {
    setIdEditar(cliente.idcliente);
    setNombre(cliente.nombre);
    setCorreo(cliente.correo);
    setDireccion(cliente.direccion);

    setMensaje("");
    setError("");
  };

  // ELIMINAR CLIENTE
  const eliminarCliente = async (id) => {
    const confirmar = window.confirm(
      "¿Estás seguro de eliminar este cliente?"
    );

    if (!confirmar) return;

    try {
      const respuesta = await fetch(`${API}/${id}`, {
        method: "DELETE"
      });

      const resultado = await respuesta.json();

      if (!respuesta.ok) {
        throw new Error(
          resultado.message || "No se pudo eliminar el cliente"
        );
      }

      setMensaje(
        resultado.mensaje || "Cliente eliminado correctamente"
      );

      await obtenerClientes();

    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <section
      id="clientes"
      className="min-h-screen scroll-mt-40 p-8 bg-slate-100"
    >
      <div className="max-w-6xl mx-auto">

        <h2 className="text-3xl font-bold text-slate-800 mb-2">
          CRUD DE CLIENTES
        </h2>

        <p className="text-slate-600 mb-8">
          Administración de clientes de MI TIENDA CECYTEM.
        </p>

        {/* FORMULARIO */}
        <div className="bg-white rounded-xl shadow-md p-6 mb-8">

          <h3 className="text-xl font-bold text-slate-800 mb-5">
            {idEditar ? "Actualizar cliente" : "Registrar cliente"}
          </h3>

          <form onSubmit={guardarCliente}>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

              <div>
                <label className="block text-slate-700 font-medium mb-2">
                  Nombre del cliente
                </label>

                <input
                  type="text"
                  value={nombre}
                  onChange={(e) => setNombre(e.target.value)}
                  placeholder="Ej. Juan Pérez"
                  required
                  className="w-full border border-slate-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>

              <div>
                <label className="block text-slate-700 font-medium mb-2">
                  Correo electrónico
                </label>

                <input
                  type="email"
                  value={correo}
                  onChange={(e) => setCorreo(e.target.value)}
                  placeholder="Ej. correo@gmail.com"
                  required
                  className="w-full border border-slate-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>

              <div>
                <label className="block text-slate-700 font-medium mb-2">
                  Dirección
                </label>

                <input
                  type="text"
                  value={direccion}
                  onChange={(e) => setDireccion(e.target.value)}
                  placeholder="Ej. San Felipe del Progreso"
                  required
                  className="w-full border border-slate-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>

            </div>

            <div className="flex flex-wrap gap-3 mt-6">

              <button
                type="submit"
                className="bg-blue-700 hover:bg-blue-800 text-white px-6 py-3 rounded-lg font-semibold"
              >
                {idEditar ? "Actualizar cliente" : "Guardar cliente"}
              </button>

              <button
                type="button"
                onClick={limpiarFormulario}
                className="bg-slate-500 hover:bg-slate-600 text-white px-6 py-3 rounded-lg font-semibold"
              >
                Limpiar
              </button>

            </div>
          </form>
        </div>

        {/* MENSAJES */}
        {mensaje && (
          <div className="bg-green-100 text-green-800 p-4 rounded-lg mb-5">
            {mensaje}
          </div>
        )}

        {error && (
          <div className="bg-red-100 text-red-800 p-4 rounded-lg mb-5">
            {error}
          </div>
        )}

        {/* TABLA */}
        <div className="bg-white rounded-xl shadow-md p-6 overflow-x-auto">

          <h3 className="text-xl font-bold text-slate-800 mb-5">
            Lista de clientes
          </h3>

          <table className="w-full text-left border-collapse">

            <thead>
              <tr className="bg-slate-800 text-white">
                <th className="p-3">ID</th>
                <th className="p-3">Nombre</th>
                <th className="p-3">Correo</th>
                <th className="p-3">Dirección</th>
                <th className="p-3">Acciones</th>
              </tr>
            </thead>

            <tbody>

              {clientes.map((cliente) => (
                <tr
                  key={cliente.idcliente}
                  className="border-b hover:bg-slate-50"
                >

                  <td className="p-3">
                    {cliente.idcliente}
                  </td>

                  <td className="p-3">
                    {cliente.nombre}
                  </td>

                  <td className="p-3">
                    {cliente.correo}
                  </td>

                  <td className="p-3">
                    {cliente.direccion}
                  </td>

                  <td className="p-3">
                    <div className="flex gap-2">

                      <button
                        onClick={() => editarCliente(cliente)}
                        className="bg-amber-500 hover:bg-amber-600 text-white px-3 py-2 rounded-lg"
                      >
                        Editar
                      </button>

                      <button
                        onClick={() => eliminarCliente(cliente.idcliente)}
                        className="bg-red-600 hover:bg-red-700 text-white px-3 py-2 rounded-lg"
                      >
                        Eliminar
                      </button>

                    </div>
                  </td>

                </tr>
              ))}

              {clientes.length === 0 && (
                <tr>
                  <td
                    colSpan="5"
                    className="text-center p-6 text-slate-500"
                  >
                    No hay clientes registrados.
                  </td>
                </tr>
              )}

            </tbody>
          </table>
        </div>

      </div>
    </section>
  );
}

export default Cliente;
