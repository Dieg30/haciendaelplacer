function obtenerIniciales(nombre) {
    return nombre
        .split(" ")
        .map(palabra => palabra[0])
        .slice(0, 2)
        .join("")
        .toUpperCase();
    }
    function dibujarEstrellas(cantidad) {
    let estrellas = "";
    for (let i = 1; i <= 5; i++) {
        estrellas += i <= cantidad
        ? '<i class="fa-solid fa-star"></i>'
        : '<i class="fa-regular fa-star"></i>';
    }
    return estrellas;
    }
    async function cargarOpiniones() {
    const contenedor = document.getElementById("listaOpiniones");
    if (!contenedor) return;
    try {
        const respuesta = await fetch("Data/opiniones.json");
        const opiniones = await respuesta.json();
        contenedor.innerHTML = opiniones.map(opinion => {
        const avatar = opinion.foto
            ? `<img src="${opinion.foto}" alt="${opinion.nombre}" class="opinion__foto">`
            : `<div class="opinion__avatar">${obtenerIniciales(opinion.nombre)}</div>`;
        return `
            <article class="opinion">
            <i class="fa-solid fa-quote-left opinion__comillas"></i>
            <div class="opinion__estrellas">${dibujarEstrellas(opinion.estrellas)}</div>
            <p class="opinion__comentario">"${opinion.comentario}"</p>
            <div class="opinion__cliente">
                ${avatar}
                <div>
                <h3 class="opinion__nombre">${opinion.nombre}</h3>
                <span class="opinion__lugar">${opinion.lugar}</span>
                </div>
            </div>
            </article>
        `;
        }).join("");
    } catch (error) {
        contenedor.innerHTML = "<p>No se pudieron cargar las opiniones.</p>";
        console.error(error);
    }
}

document.addEventListener("DOMContentLoaded", cargarOpiniones);