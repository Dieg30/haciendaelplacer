async function cargarComponente(id, ruta) {
    const contenedor = document.getElementById(id);
    if (!contenedor) return;
    try {
        const respuesta = await fetch(ruta);
        const html = await respuesta.text();
        contenedor.innerHTML = html;
    } catch (error) {
        console.error("No se pudo cargar " + ruta, error);
    }
    }
    document.addEventListener("DOMContentLoaded", async () => {
    await cargarComponente("header", "components/header.html");
    await cargarComponente("footer", "components/footer.html");
    await cargarComponente("header", "components/header.html");
    await cargarComponente("footer", "components/footer.html");
    if (typeof cargarClima === "function") cargarClima();
    const paginaActual = location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll(".header__link").forEach(link => {
        if (link.getAttribute("href") === paginaActual) {
        link.classList.add("activo");
        }
    });
});