
import { useState } from "react";

export function Header() {
    const [mostrarAdministracion, setMostrarAdministracion] = useState(false);

    return (
        <header className="header">
            <div className="header-contenedor">

                <div className="logo">
                    <img src="LOGUITOPO.png" alt="El Mero Mole" />

                    <div className="logo-texto">
                        <h1>El Mero Mole</h1>
                        <p>Todo lo que necesitas, en un solo lugar</p>
                    </div>
                </div>

                <nav className="menu">
                    <a href="/">Inicio</a>
                    <a href="/#sobre-nosotros">Sobre nosotros</a>
                    <a href="/#mision-vision">Misión y visión</a>
                    <a href="/#servicios-productos">Servicios / Productos</a>
                    <a href="/#clientes">Clientes</a>
                    <a href="/#galeria">Galería</a>
                    <a href="/#testimonios">Testimonios</a>
                    <a href="/#formulario">Formulario</a>
                    <a href="/#redes-sociales">Redes sociales</a>
                    <a href="/#aviso-privacidad">Aviso de privacidad</a>

                    {/* ADMINISTRACIÓN */}
                    <div className="menu-administracion">

                        <button
                            type="button"
                            onClick={() => setMostrarAdministracion(!mostrarAdministracion)}
                            aria-expanded={mostrarAdministracion}
                        >
                            Administración ▾
                        </button>

                        {mostrarAdministracion && (
                            <div className="submenu">
                                <a href="/administracion/clientes">
                                    Clientes
                                </a>

                                <a href="/administracion/productos">
                                    Productos
                                </a>
                            </div>
                        )}

                    </div>
                </nav>

            </div>
        </header>
    );
}
