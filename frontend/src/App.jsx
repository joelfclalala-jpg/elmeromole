
import { useState } from "react";
import { Header } from "./components/Header";
import Clientes from "./pages/Clientes";
import Productos from "./pages/Productos";
import "./App.css";

function App() {
    const [imagenSeleccionada, setImagenSeleccionada] = useState(null);

    const ruta = window.location.pathname;

    // ==================================
    // ADMINISTRACIÓN - CLIENTES
    // ==================================
    if (ruta === "/administracion/clientes") {
        return (
            <div>
                <Header />
                <main>
                    <Clientes />
                </main>
            </div>
        );
    }

    // ==================================
    // ADMINISTRACIÓN - PRODUCTOS
    // ==================================
    if (ruta === "/administracion/productos") {
        return (
            <div>
                <Header />
                <main>
                    <Productos />
                </main>
            </div>
        );
    }

    // ==================================
    // PÁGINA PRINCIPAL
    // ==================================
    return (
        <div>
            <Header />

            <main>
                <section id="inicio">
                    <h2>Bienvenidos a El Mero Mole</h2>
                    <p>
                        ¡El sabor de México está en nuestra tienda! Somos tu
                        mejor opción para encontrar todo lo que necesitas
                        para tu hogar, desde alimentos básicos hasta productos
                        de uso diario.
                    </p>
                    <p>
                        En El Mero Mole trabajamos para ofrecerte productos
                        de calidad, precios accesibles y una atención cercana.
                    </p>
                    <p>
                        Porque en nuestra tienda siempre encontrarás
                        tradición, confianza y ese sabor que nos identifica
                        como mexicanos.
                    </p>
                </section>

                <section id="sobre-nosotros">
                    <h2>Sobre nosotros</h2>
                    <p>
                        El Mero Mole es una tienda de abarrotes creada con el
                        propósito de satisfacer las necesidades de las familias
                        de nuestra comunidad. Ofrecemos alimentos, bebidas
                        y artículos para el hogar.
                    </p>
                    <p>
                        Nos caracterizamos por brindar un servicio amable,
                        cercano y de confianza.
                    </p>
                    <p>
                        Nuestra identidad está inspirada en los tradicionales
                        mercados mexicanos, donde la variedad de productos,
                        los colores y los sabores forman parte de nuestra cultura.
                    </p>
                </section>

                <section id="mision-vision">
                    <h2>Misión y visión</h2>

                    <h3>Misión</h3>
                    <p>
                        Ofrecer productos de calidad a precios accesibles,
                        brindando una atención amable y cercana a nuestros
                        clientes.
                    </p>

                    <h3>Visión</h3>
                    <p>
                        Ser una tienda de abarrotes reconocida por su calidad,
                        confianza, variedad de productos y excelente servicio
                        a la comunidad.
                    </p>
                </section>

                <section id="servicios-productos">
                    <h2>Servicios y productos</h2>
                    <p>
                        En El Mero Mole contamos con diferentes productos
                        pensados para facilitar las compras de todos los días.
                    </p>

                    <h3>Abarrotes y alimentos básicos</h3>
                    <ul>
                        <li>Arroz, frijol, azúcar y harina.</li>
                        <li>Pastas, sopas y cereales.</li>
                        <li>Aceites, condimentos y especias.</li>
                        <li>Enlatados y productos empacados.</li>
                    </ul>

                    <h3>Frutas y verduras</h3>
                    <ul>
                        <li>Frutas de temporada.</li>
                        <li>Verduras frescas.</li>
                    </ul>

                    <h3>Bebidas y refrescos</h3>
                    <ul>
                        <li>Agua natural y mineral.</li>
                        <li>Refrescos de diferentes sabores.</li>
                        <li>Jugos y bebidas preparadas.</li>
                    </ul>

                    <h3>Productos de limpieza</h3>
                    <ul>
                        <li>Detergentes y suavizantes.</li>
                        <li>Jabones y limpiadores.</li>
                        <li>Desinfectantes.</li>
                    </ul>

                    <h3>Higiene personal</h3>
                    <ul>
                        <li>Shampoo y acondicionador.</li>
                        <li>Jabón corporal y pasta dental.</li>
                        <li>Papel higiénico.</li>
                    </ul>

                    <h3>Botanas y dulces</h3>
                    <ul>
                        <li>Botanas y frituras.</li>
                        <li>Caramelos, chocolates y paletas.</li>
                        <li>Dulces tradicionales mexicanos.</li>
                    </ul>

                    <h3>Atención y servicio</h3>
                    <p>
                        Ofrecemos atención personalizada y un trato amable
                        para que cada compra sea rápida y satisfactoria.
                    </p>
                </section>

                <section id="clientes">
                    <h2>Nuestros clientes</h2>
                    <p>
                        Nuestros principales clientes son las familias,
                        estudiantes, trabajadores y habitantes de nuestra
                        comunidad.
                    </p>
                    <p>
                        Valoramos la confianza que depositan en nosotros
                        y trabajamos diariamente para ofrecer una experiencia
                        de compra agradable.
                    </p>
                </section>

                {/* GALERÍA */}
                <section id="galeria">
                    <h2>Galería</h2>
                    <p>
                        ¡Conoce El Mero Mole! Productos y sabores que representan
                        la tradición de las tiendas y mercados mexicanos.
                    </p>

                    <div className="galeria-contenedor">
                        {[
                            {
                                imagen: "https://commons.wikimedia.org/wiki/Special:FilePath/Tienda_de_abarrotes_en_el_mercado_de_Coyoac%C3%A1n.jpg",
                                titulo: "Productos de abarrotes",
                                descripcion: "Los productos básicos que no pueden faltar en casa."
                            },
                            {
                                imagen: "https://commons.wikimedia.org/wiki/Special:FilePath/Central_de_Abastos_-_Frutas_y_Verduras.jpg",
                                titulo: "Frutas y verduras",
                                descripcion: "Colores y frescura de los mercados de México."
                            },
                            {
                                imagen: "https://commons.wikimedia.org/wiki/Special:FilePath/Chiles_secos_en_mercado_mexicano.jpg",
                                titulo: "Chiles y especias",
                                descripcion: "Ingredientes tradicionales para nuestras recetas."
                            },
                            {
                                imagen: "https://commons.wikimedia.org/wiki/Special:FilePath/Dulces_t%C3%ADpicos_de_M%C3%A9xico.jpg",
                                titulo: "Dulces mexicanos",
                                descripcion: "Dulces tradicionales mexicanos."
                            },
                            {
                                imagen: "https://commons.wikimedia.org/wiki/Special:FilePath/Local_que_vende_moles_y_chiles_secos_en_el_mercado_de_Coyoac%C3%A1n.jpg",
                                titulo: "Moles y condimentos",
                                descripcion: "El sabor tradicional de la cocina mexicana."
                            },
                            {
                                imagen: "https://commons.wikimedia.org/wiki/Special:FilePath/Dulces_mexicanos_en_Mercado_Roma.jpg",
                                titulo: "Botanas y antojitos",
                                descripcion: "Golosinas y botanas con sabores mexicanos."
                            }
                        ].map((item, index) => (
                            <div className="galeria-item" key={index}>
                                <img
                                    src={item.imagen}
                                    alt={item.titulo}
                                    onClick={() =>
                                        setImagenSeleccionada(item.imagen)
                                    }
                                />
                                <h3>{item.titulo}</h3>
                                <p>{item.descripcion}</p>
                            </div>
                        ))}
                    </div>

                    {imagenSeleccionada && (
                        <div
                            className="visor-imagen"
                            onClick={() => setImagenSeleccionada(null)}
                        >
                            <button
                                type="button"
                                className="cerrar-imagen"
                                onClick={() => setImagenSeleccionada(null)}
                            >
                                ×
                            </button>

                            <img
                                src={imagenSeleccionada}
                                alt="Imagen ampliada"
                                onClick={(e) => e.stopPropagation()}
                            />
                        </div>
                    )}
                </section>

                <section id="testimonios">
                    <h2>Testimonios</h2>
                    <p>
                        La satisfacción de nuestros clientes es una de nuestras
                        principales prioridades. Valoramos cada opinión y
                        sugerencia para continuar ofreciendo un servicio de calidad.
                    </p>
                </section>

                <section id="formulario">
                    <h2>Contáctanos</h2>
                    <p>
                        ¿Tienes alguna duda, comentario o sugerencia?
                        Envíanos un mensaje.
                    </p>

                    <form
                        action="https://formspree.io/f/maeokpne"
                        method="POST"
                    >
                        <label htmlFor="nombre">Nombre:</label>
                        <input
                            type="text"
                            id="nombre"
                            name="nombre"
                            placeholder="Escribe tu nombre"
                            required
                        />

                        <label htmlFor="correo">Correo electrónico:</label>
                        <input
                            type="email"
                            id="correo"
                            name="email"
                            placeholder="Escribe tu correo electrónico"
                            required
                        />

                        <label htmlFor="asunto">Asunto:</label>
                        <input
                            type="text"
                            id="asunto"
                            name="asunto"
                            placeholder="Escribe el asunto"
                            required
                        />

                        <label htmlFor="mensaje">Mensaje:</label>
                        <textarea
                            id="mensaje"
                            name="mensaje"
                            placeholder="Escribe tu mensaje"
                            required
                        ></textarea>

                        <button type="submit">Enviar mensaje</button>
                    </form>
                </section>

                <section id="redes-sociales">
                    <h2>Redes sociales</h2>
                    <p>
                        ¡Mantente conectado con El Mero Mole! Conoce nuestras
                        novedades, promociones y productos.
                    </p>
                </section>

                <section id="aviso-privacidad">
                    <h2>Aviso de privacidad</h2>
                    <p>
                        En Abarrotes El Mero Mole respetamos la privacidad
                        de nuestros clientes. Los datos proporcionados mediante
                        nuestro formulario serán utilizados para atender
                        consultas y responder mensajes.
                    </p>
                </section>
            </main>

            <footer>
                <p>© 2026 Abarrotes El Mero Mole. Todos los derechos reservados.</p>
                <p>Tradición, calidad y confianza en un solo lugar.</p>
            </footer>
        </div>
    );
}

export default App;
