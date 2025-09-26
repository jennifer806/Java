const formulario = document.getElementById("miFormulario");
const resultado = document.getElementById("resultado");

formulario.addEventListener("submit", function(event) {
  event.preventDefault();

  const nombre = document.getElementById("nombre").value;
  const edad = document.getElementById("edad").value;

  resultado.textContent = `✅ Nombre: ${nombre}, Edad: ${edad} años`;
});
