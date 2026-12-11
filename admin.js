// La lista sale SIEMPRE de productos.js (la versión que está en la carpeta).
// Los cambios se hacen en memoria y se escriben al archivo con "Guardar cambios".
let listaProductos = productos.map((p) => ({ ...p }));
let hayCambiosSinGuardar = false;

const form = document.getElementById("form-producto");
const listaAdmin = document.getElementById("lista-admin");
const filtro = document.getElementById("filtro-admin");
const estado = document.getElementById("estado-guardado");
const contador = document.getElementById("contador");

const seguro = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const normal = (t) => t.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

function marcarCambios() {
  hayCambiosSinGuardar = true;
  estado.textContent = "⚠️ Hay cambios sin guardar. Tocá \"Guardar cambios\".";
}

function actualizarSugerencias() {
  const subs = [...new Set(listaProductos.map((p) => p.subcategoria))];
  document.getElementById("sugerencias-sub").innerHTML = subs.map((s) => `<option value="${seguro(s)}">`).join("");
}

function mostrarListaAdmin() {
  const texto = normal(filtro.value.trim());
  const palabras = texto ? texto.split(/\s+/) : [];
  let html = "";
  let mostrados = 0;

  listaProductos.forEach((p, indice) => {
    const t = normal(p.nombre + " " + p.categoria + " " + p.subcategoria);
    if (!palabras.every((w) => t.includes(w))) return;
    mostrados++;
    html += `
      <div class="item-admin">
        <strong>${seguro(p.nombre)}</strong>
        <small>${seguro(p.categoria)} — ${seguro(p.subcategoria)}</small>
        <div class="fila-precios">
          <label>Unidad $<input type="number" min="0" data-indice="${indice}" data-campo="precio" value="${p.precio ?? ""}"></label>
          <label>Caja $<input type="number" min="0" data-indice="${indice}" data-campo="precioCaja" value="${p.precioCaja ?? ""}"></label>
          <button class="btn-eliminar" data-indice="${indice}">Eliminar</button>
        </div>
      </div>`;
  });

  listaAdmin.innerHTML = html || "<p>No hay productos con ese nombre.</p>";
  contador.textContent = `(${mostrados} de ${listaProductos.length})`;
}

filtro.addEventListener("input", mostrarListaAdmin);

// Cambiar un precio desde la lista
listaAdmin.addEventListener("change", (e) => {
  const input = e.target;
  if (!input.dataset.campo) return;
  const p = listaProductos[Number(input.dataset.indice)];
  const valor = input.value.trim();
  if (valor === "") {
    // No se puede dejar un producto sin ningún precio
    const otro = input.dataset.campo === "precio" ? "precioCaja" : "precio";
    if (p[otro] == null) {
      input.value = p[input.dataset.campo] ?? "";
      estado.textContent = "El producto tiene que tener al menos un precio.";
      return;
    }
    delete p[input.dataset.campo];
  } else {
    p[input.dataset.campo] = Number(valor);
  }
  marcarCambios();
});

// Eliminar
listaAdmin.addEventListener("click", (e) => {
  if (!e.target.classList.contains("btn-eliminar")) return;
  const p = listaProductos[Number(e.target.dataset.indice)];
  if (!confirm(`¿Eliminar "${p.nombre}"?`)) return;
  listaProductos.splice(Number(e.target.dataset.indice), 1);
  marcarCambios();
  mostrarListaAdmin();
});

// Agregar producto nuevo
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const precio = document.getElementById("precio").value;
  const precioCaja = document.getElementById("precioCaja").value;
  const unidadesCaja = document.getElementById("unidadesCaja").value;

  if (precio === "" && precioCaja === "") {
    estado.textContent = "Poné al menos un precio (unidad o caja).";
    return;
  }

  const nuevo = {
    nombre: document.getElementById("nombre").value.trim(),
    categoria: document.getElementById("categoria").value,
    subcategoria: document.getElementById("subcategoria").value.trim()
  };
  if (precio !== "") nuevo.precio = Number(precio);
  if (precioCaja !== "") {
    nuevo.precioCaja = Number(precioCaja);
    if (unidadesCaja !== "") nuevo.unidadesCaja = Number(unidadesCaja);
  }

  listaProductos.unshift(nuevo); // el nuevo aparece primero en esta lista
  marcarCambios();
  actualizarSugerencias();
  filtro.value = "";
  mostrarListaAdmin();
  form.reset();
});

// Conectar carpeta y guardar
let carpetaProyecto = null;

document.getElementById("btn-conectar").addEventListener("click", async () => {
  try {
    carpetaProyecto = await window.showDirectoryPicker({ mode: "readwrite" });
    estado.textContent = "Carpeta conectada ✅";
  } catch (error) {
    estado.textContent = "Error: " + error.message;
  }
});

document.getElementById("btn-guardar").addEventListener("click", async () => {
  if (!carpetaProyecto) {
    estado.textContent = "Primero conectá la carpeta";
    return;
  }
  try {
    const archivo = await carpetaProyecto.getFileHandle("productos.js", { create: true });
    const escritor = await archivo.createWritable();
    await escritor.write("const productos = " + JSON.stringify(listaProductos, null, 2) + ";\n");
    await escritor.close();
    hayCambiosSinGuardar = false;
    estado.textContent = "Cambios guardados ✅ Ahora subilos a GitHub (git add, commit, push) para que los vean los celulares.";
  } catch (error) {
    estado.textContent = "Error: " + error.message;
  }
});

// Avisa si intenta cerrar con cambios sin guardar
window.addEventListener("beforeunload", (e) => {
  if (hayCambiosSinGuardar) { e.preventDefault(); e.returnValue = ""; }
});

actualizarSugerencias();
mostrarListaAdmin();
