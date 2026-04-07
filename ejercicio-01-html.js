// Generado desde ejercicio-01-html.ts (compila con: tsc)
const inputNombre = document.getElementById("nombre");
const boton = document.getElementById("saludar");
const salida = document.getElementById("salida");
boton.addEventListener("click", () => {
    const nombre = inputNombre.value.trim();
    if (nombre === "") {
        salida.textContent = "Escribe un nombre primero.";
        return;
    }
    salida.textContent = "Hola, " + nombre;
});
