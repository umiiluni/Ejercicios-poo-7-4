// 1.1 — Saludo: el nombre se lee desde el HTML
const inputNombre = document.getElementById("nombre") as HTMLInputElement;
const boton = document.getElementById("saludar") as HTMLButtonElement;
const salida = document.getElementById("salida") as HTMLParagraphElement;

boton.addEventListener("click", () => {
  const nombre = inputNombre.value.trim();
  if (nombre === "") {
    salida.textContent = "Escribe un nombre primero.";
    return;
  }
  salida.textContent = "Hola, " + nombre;
});
