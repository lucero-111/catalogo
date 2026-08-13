// Si hay productos guardados en localStorage (cargados desde admin.html), los usamos.
// Si no hay nada guardado todavía, usamos los de productos.js
let productosActuales = JSON.parse(localStorage.getItem("productos")) || productos;

// Referencia al contenedor donde mostramos resultados
const resultados = document.getElementById("resultados");

// Función que dibuja una lista de productos en pantalla
function mostrarProductos(lista) {
  if (lista.length === 0) {
    resultados.innerHTML = "<p>No se encontraron productos</p>";
    return;
  }

  resultados.innerHTML = lista.map(p => `
    <div class="producto">
      <strong>${p.nombre}</strong><br>
      ${p.subcategoria} — $${p.precio.toLocaleString("es-AR")}
    </div>
  `).join("");
}

// Agarra todos los botones de categoría
const botones = document.querySelectorAll(".btn-categoria");

// Le agrega a CADA botón un "escuchador" de clics
botones.forEach(boton => {
  boton.addEventListener("click", () => {
    const categoriaElegida = boton.dataset.categoria;
    const filtrados = productosActuales.filter(p => p.categoria === categoriaElegida);
    mostrarProductos(filtrados);
  });
});

// Referencia al buscador
const buscador = document.getElementById("buscador");

// Escucha cada vez que el usuario escribe algo
buscador.addEventListener("input", () => {
  const texto = buscador.value.toLowerCase().trim();

  if (texto === "") {
    resultados.innerHTML = "<p>Elegí una categoría o buscá un producto</p>";
    return;
  }

  const filtrados = productosActuales.filter(p =>
    p.nombre.toLowerCase().includes(texto)
  );

  mostrarProductos(filtrados);
});