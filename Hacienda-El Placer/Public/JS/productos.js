    const NUMERO_WHATSAPP = "593XXXXXXXXX";
    const nombresCategoria = {
    lacteos: "Lácteos",
    ganado: "Ganado",
    agricolas: "Agrícolas"
    };
    let productos = [];
    function crearTarjeta(producto) {
    const precio = producto.precio !== null
        ? `<span class="producto__precio">$${producto.precio.toFixed(2)}</span><span class="producto__unidad">/ ${producto.unidad}</span>`
        : `<span class="producto__consultar">Precio a consultar</span>`;
    const mensaje = encodeURIComponent(`Hola, me interesa: ${producto.nombre}`);
    return `
        <article class="producto">
        <div class="producto__imagen">
            <img src="${producto.imagen}" alt="${producto.nombre}" loading="lazy">
            <span class="producto__categoria">${nombresCategoria[producto.categoria]}</span>
        </div>
        <div class="producto__cuerpo">
            <h3 class="producto__nombre">${producto.nombre}</h3>
            <p class="producto__descripcion">${producto.descripcion}</p>
            <div class="producto__pie">
            <div>${precio}</div>
            <a href="https://wa.me/${NUMERO_WHATSAPP}?text=${mensaje}" target="_blank" rel="noopener"
                class="producto__boton" aria-label="Pedir ${producto.nombre} por WhatsApp">
                <i class="fa-brands fa-whatsapp"></i>
            </a>
            </div>
        </div>
        </article>
    `;
    }
    function mostrarProductos(categoria) {
    const contenedor = document.getElementById("listaProductos");
    const lista = categoria === "todos"
        ? productos
        : productos.filter(p => p.categoria === categoria);
    contenedor.innerHTML = lista.map(crearTarjeta).join("");
    }
    function activarFiltros() {
    const botones = document.querySelectorAll(".filtro");
    botones.forEach(boton => {
        boton.addEventListener("click", () => {
        botones.forEach(b => b.classList.remove("activo"));
        boton.classList.add("activo");
        mostrarProductos(boton.dataset.categoria);
        });
    });
    }
    async function cargarProductos() {
    const contenedor = document.getElementById("listaProductos");
    if (!contenedor) return;
    try {
        const respuesta = await fetch("Data/productos.json");
        productos = await respuesta.json();
        mostrarProductos("todos");
        activarFiltros();
    } catch (error) {
        contenedor.innerHTML = "<p>No se pudieron cargar los productos.</p>";
        console.error(error);
    }
    }

document.addEventListener("DOMContentLoaded", cargarProductos);