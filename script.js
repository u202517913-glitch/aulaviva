// 1. Detectar si estamos en la página de registro
const formulario = document.querySelector("form");

if (formulario) {
  formulario.addEventListener("submit", function (evento) {
    // Busca el primer campo de texto (normalmente el nombre)
    const inputNombre = formulario.querySelector("input[type='text']");
    
    if (inputNombre && inputNombre.value.trim() !== "") {
      // Guarda el nombre en la memoria del navegador
      localStorage.setItem("nombreUsuario", inputNombre.value.trim());
    }
  });
}

// 2. Detectar si estamos en la página de confirmación
if (window.location.pathname.includes("confirmacion.html")) {
  const nombreGuardado = localStorage.getItem("nombreUsuario");
  const titulo = document.querySelector("h1, h2");

  if (nombreGuardado && titulo) {
    // Cambia el título para saludar al usuario con su nombre
    titulo.textContent = `¡Gracias por registrarte, ${nombreGuardado}!`;
  }
}
