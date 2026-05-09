
// 1. Creamos el observador
const observador = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
        // Si el elemento está visible en la pantalla
        if (entrada.isIntersecting) {
            // Le agregamos la clase 'mostrar'
            entrada.target.classList.add('mostrar');
        }
        else {
            //entrada.target.classList.remove('mostrar');
        }
    });
});

// 2. Seleccionamos todos los elementos que tengan la clase 'oculto'
const elementosOcultos = document.querySelectorAll('.oculto');

// 3. Le decimos al observador que vigile cada uno de esos elementos
elementosOcultos.forEach((elemento) => {
    observador.observe(elemento);
});

/////////////////////////////////////////////////////////////////////////////////////////////////////

document.addEventListener("DOMContentLoaded", () => {
    const filtros = document.querySelectorAll(".filtro");
    const cards = document.querySelectorAll(".card");

    filtros.forEach(filtro => {
        filtro.addEventListener("click", () => {
            // 1. Quitamos 'activo' de todos y se lo ponemos al seleccionado
            filtros.forEach(f => f.classList.remove("activo"));
            filtro.classList.add("activo");

            // 2. Obtenemos el ID del filtro seleccionado
            const categoriaSeleccionada = filtro.id;

            // 3. Recorremos las tarjetas
            cards.forEach(card => {
                // Obtenemos el texto completo (ej: "talleres uacj")
                const categoriasDeLaCard = card.getAttribute("data-categoria");

                // Convertimos ese texto en una lista de palabras separadas por los espacios
                // Quedaría como una lista: ["talleres", "uacj"]
                const listaDeCategorias = categoriasDeLaCard.split(" ");

                // 4. Verificamos si la lista incluye la categoría seleccionada
                if (categoriaSeleccionada === "todo" || listaDeCategorias.includes(categoriaSeleccionada)) {
                    // Mantenemos el formato flex que tienes en tu CSS
                    card.style.display = "flex";
                } else {
                    card.style.display = "none";
                }
            });
        });
    });
});