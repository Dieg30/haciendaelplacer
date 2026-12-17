    const URL_CLIMA = "https://api.open-meteo.com/v1/forecast?latitude=-1.38&longitude=-78.61&current=temperature_2m,relative_humidity_2m,precipitation,weather_code,wind_speed_10m&timezone=America%2FGuayaquil";
    function describirClima(codigo) {
    if (codigo === 0) return { texto: "Despejado", icono: "fa-sun" };
    if (codigo <= 3) return { texto: "Parcialmente nublado", icono: "fa-cloud-sun" };
    if (codigo <= 48) return { texto: "Neblina", icono: "fa-smog" };
    if (codigo <= 57) return { texto: "Llovizna", icono: "fa-cloud-rain" };
    if (codigo <= 67) return { texto: "Lluvia", icono: "fa-cloud-showers-heavy" };
    if (codigo <= 77) return { texto: "Granizo", icono: "fa-snowflake" };
    if (codigo <= 82) return { texto: "Aguaceros", icono: "fa-cloud-showers-heavy" };
    return { texto: "Tormenta", icono: "fa-cloud-bolt" };
    }
    async function cargarClima() {
    const contenedor = document.getElementById("clima");
    if (!contenedor) return;
    try {
        const respuesta = await fetch(URL_CLIMA);
        const datos = await respuesta.json();
        const actual = datos.current;
        const clima = describirClima(actual.weather_code);
        contenedor.innerHTML = `
        <div class="clima__titulo">Clima en Quero ahora</div>
        <div class="clima__principal">
            <i class="fa-solid ${clima.icono}"></i>
            <span class="clima__temp">${Math.round(actual.temperature_2m)}°C</span>
        </div>
        <div class="clima__estado">${clima.texto}</div>
        <div class="clima__detalles">
            <span><i class="fa-solid fa-droplet"></i> ${actual.relative_humidity_2m}%</span>
            <span><i class="fa-solid fa-wind"></i> ${Math.round(actual.wind_speed_10m)} km/h</span>
        </div>
        `;
    } catch (error) {
        contenedor.innerHTML = "No se pudo cargar el clima.";
        console.error(error);
    }
}