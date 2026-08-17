// Si ya hay productos guardados en localStorage, los usamos.
// Si no, arrancamos con los que vienen de productos.js
let listaProductos = JSON.parse(localStorage.getItem("productos")) || productos;

const form = document.getElementById("form-producto");
const listaAdmin = document.getElementById("lista-admin");

function guardarEnLocalStorage() {
  localStorage.setItem("productos", JSON.stringify(listaProductos));
}

function mostrarListaAdmin() {
  listaAdmin.innerHTML = listaProductos.map((p, indice) => `
    <div class="producto">
      <strong>${p.nombre}</strong><br>
      ${p.categoria} — ${p.subcategoria} — $${p.precio.toLocaleString("es-AR")}
      <button class="btn-eliminar" data-indice="${indice}">Eliminar</button>
    </div>
  `).join("");
}
// Escucha clicks en cualquier botón "Eliminar" dentro de la lista
listaAdmin.addEventListener("click", (evento) => {
  if (evento.target.classList.contains("btn-eliminar")) {
    const indice = evento.target.dataset.indice;
    listaProductos.splice(indice, 1); // saca 1 elemento en esa posición
    guardarEnLocalStorage();
    mostrarListaAdmin();
  }
});

// Al enviar el formulario
form.addEventListener("submit", (evento) => {
  evento.preventDefault(); // evita que la página se recargue sola

  const nuevoProducto = {
    nombre: document.getElementById("nombre").value,
    categoria: document.getElementById("categoria").value,
    subcategoria: document.getElementById("subcategoria").value,
    precio: Number(document.getElementById("precio").value)
  };

  listaProductos.push(nuevoProducto);
  guardarEnLocalStorage();
  mostrarListaAdmin();

  form.reset(); // limpia el formulario para el próximo producto
});

// Acá guardamos la referencia a la carpeta, una vez que el usuario la elige
let carpetaProyecto = null;

document.getElementById("btn-conectar").addEventListener("click", async () => {
  try {
    carpetaProyecto = await window.showDirectoryPicker();
    document.getElementById("estado-guardado").textContent = "Carpeta conectada ✅";
  } catch (error) {
    document.getElementById("estado-guardado").textContent = "Error: " + error.message;
  }
});

document.getElementById("btn-guardar").addEventListener("click", async () => {
  if (!carpetaProyecto) {
    document.getElementById("estado-guardado").textContent = "Primero conectá la carpeta";
    return;
  }

  try {
    const archivo = await carpetaProyecto.getFileHandle("productos.js", { create: true });
    const escritor = await archivo.createWritable();
    const texto = "const productos = " + JSON.stringify(listaProductos, null, 2) + ";";
    await escritor.write(texto);
    await escritor.close();
    document.getElementById("estado-guardado").textContent = "Cambios guardados ✅";
  } catch (error) {
    document.getElementById("estado-guardado").textContent = "Error: " + error.message;
  }
});

// Mostrar lo que ya había al abrir la página
mostrarListaAdmin();