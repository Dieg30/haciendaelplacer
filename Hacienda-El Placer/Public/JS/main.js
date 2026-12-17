document.addEventListener("click", (e) => {
    const boton = e.target.closest("#menuToggle");
    if (boton) {
        document.getElementById("menu").classList.toggle("abierto");
    }
});