async function cargarPromociones() {
    const contenedor = document.getElementById("listaPromociones");
    if (!contenedor) return;
    try {
        const respuesta = await fetch("Data/promociones.json");
        const promociones = await respuesta.json();
        contenedor.innerHTML = promociones.map(promo => {
        const ahorro = Math.round((1 - promo.precioAhora / promo.precioAntes) * 100);
        return `
            <article class="promo">
            <div class="promo__imagen">
                <img src="${promo.imagen}" alt="${promo.titulo}">
                <span class="promo__etiqueta">${promo.etiqueta}</span>
                <span class="promo__descuento">-${ahorro}%</span>
            </div>
            <div class="promo__cuerpo">
                <h3>${promo.titulo}</h3>
                <p>${promo.descripcion}</p>
                <div class="promo__precios">
                <span class="promo__antes">$${promo.precioAntes.toFixed(2)}</span>
                <span class="promo__ahora">$${promo.precioAhora.toFixed(2)}</span>
                </div>
            </div>
            </article>
        `;
        }).join("");
    } catch (error) {
        contenedor.innerHTML = "<p>No se pudieron cargar las promociones.</p>";
        console.error(error);
    }
}
document.addEventListener("DOMContentLoaded", cargarPromociones);