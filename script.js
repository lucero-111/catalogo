// La lista sale siempre de productos.js (así todos ven la versión subida a GitHub)
const lista = productos;

const resultados = document.getElementById("resultados");
const buscador = document.getElementById("buscador");
const barra = document.getElementById("barra");
const titulo = document.getElementById("titulo-lista");
const subcats = document.getElementById("subcategorias");
const nombresCat = { PESCA: "🎣 Pesca", CAZA: "🎯 Caza", CAMPING: "⛺ Camping", REPUESTOS: "🏍️ Repuestos" };

let categoriaActual = null;

// Saca tildes y mayúsculas para que "bigua" encuentre "Biguá"
const normal = (t) => t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
const plata = (n) => "$" + n.toLocaleString("es-AR");
const seguro = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

function tarjeta(p, i) {
  let precios = "";
  if (p.precio != null) precios += `<div class="precio"><span>Unidad</span><b>${plata(p.precio)}</b></div>`;
  if (p.precioCaja != null) {
    const caja = p.unidadesCaja ? `Caja x${p.unidadesCaja}` : "Caja";
    precios += `<div class="precio caja"><span>${caja}</span><b>${plata(p.precioCaja)}</b></div>`;
  }
  return `
    <article class="producto cat-${p.categoria}" style="--i:${Math.min(i, 12)}">
      <span class="etiqueta">${seguro(p.subcategoria)}</span>
      <h3>${seguro(p.nombre)}</h3>
      <div class="precios">${precios}</div>
    </article>`;
}

function mostrarProductos(items) {
  if (items.length === 0) {
    resultados.innerHTML = `<p class="aviso">No hay productos con ese nombre. Probá con otra palabra.</p>`;
    return;
  }
  resultados.innerHTML = `<div class="grilla">${items.map(tarjeta).join("")}</div>`;
}

function abrirCategoria(cat, sub = null) {
  categoriaActual = cat;
  document.body.classList.add("viendo-lista");
  barra.hidden = false;
  titulo.textContent = nombresCat[cat] || cat;

  const deLaCat = lista.filter((p) => p.categoria === cat);
  const nombresSub = [...new Set(deLaCat.map((p) => p.subcategoria))];
  subcats.innerHTML = ["Todo", ...nombresSub].map((s) => {
    const activo = (s === "Todo" && !sub) || s === sub;
    return `<button class="chip${activo ? " activo" : ""}" data-sub="${seguro(s)}">${seguro(s)}</button>`;
  }).join("");

  mostrarProductos(sub ? deLaCat.filter((p) => p.subcategoria === sub) : deLaCat);
}

function volverAlInicio() {
  categoriaActual = null;
  buscador.value = "";
  document.body.classList.remove("viendo-lista");
  barra.hidden = true;
  subcats.innerHTML = "";
  resultados.innerHTML = `<p class="aviso">Tocá una categoría o escribí lo que buscás</p>`;
}

document.querySelectorAll(".btn-categoria").forEach((boton) => {
  boton.addEventListener("click", () => {
    buscador.value = "";
    abrirCategoria(boton.dataset.categoria);
  });
});

subcats.addEventListener("click", (e) => {
  const chip = e.target.closest(".chip");
  if (!chip) return;
  abrirCategoria(categoriaActual, chip.dataset.sub === "Todo" ? null : chip.dataset.sub);
});

document.getElementById("btn-volver").addEventListener("click", volverAlInicio);

buscador.addEventListener("input", () => {
  const texto = normal(buscador.value.trim());
  if (texto === "") return volverAlInicio();

  document.body.classList.add("viendo-lista");
  barra.hidden = false;
  subcats.innerHTML = "";
  categoriaActual = null;

  // Busca todas las palabras escritas, en cualquier orden
  const palabras = texto.split(/\s+/);
  const encontrados = lista.filter((p) => {
    const t = normal(p.nombre + " " + p.subcategoria);
    return palabras.every((w) => t.includes(w));
  });
  titulo.textContent = `${encontrados.length} resultado${encontrados.length === 1 ? "" : "s"}`;
  mostrarProductos(encontrados);
});
