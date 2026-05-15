// 1. Seleccionamos los elementos clave del HTML
const modal = document.getElementById("miModal");
const imgAmpliada = document.getElementById("imgAmpliada");
const imagenesGaleria = document.querySelectorAll(".gallery img");
const botonCerrar = document.querySelector(".cerrar");

// 2. Función para abrir el modal al hacer clic en CUALQUIER imagen de la galería
imagenesGaleria.forEach(imagen => {
    imagen.addEventListener("click", function() {
        modal.style.display = "block"; // Muestra el contenedor oscuro
        imgAmpliada.src = this.src;    // Asigna la imagen clickeada a la imagen ampliada
    });
});

// 3. Función para cerrar el modal al hacer clic en la "X"
botonCerrar.addEventListener("click", function() {
    modal.style.display = "none";
});

// 4. Cerrar el modal al hacer clic en el fondo oscuro (fuera de la imagen)
window.addEventListener("click", function(event) {
    if (event.target === modal) {
        modal.style.display = "none";
    }
});