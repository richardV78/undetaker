// Función para barajar un array (shuffle)
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

document.addEventListener('DOMContentLoaded', () => {
    const carousels = document.querySelectorAll('.carousel');
    carousels.forEach(carousel => {
        let items = Array.from(carousel.children);
        // Barajar los ítems de forma aleatoria
        items = shuffleArray(items);
        // Vaciar el carrusel
        carousel.innerHTML = '';
        // Añadir los ítems barajados dos veces para el bucle infinito
        items.forEach(item => carousel.appendChild(item.cloneNode(true)));
        items.forEach(item => carousel.appendChild(item.cloneNode(true)));
    });
});