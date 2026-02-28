/* ══════════════════════════════════════════════════════
   script.js — NOVA Tienda
   Funciones: renderProducts · addToCart · countdown · scrollTo
══════════════════════════════════════════════════════ */

/* ──────────────────────────────────────────────────────
   1. BASE DE DATOS DE PRODUCTOS
   Cada objeto representa un producto de la tienda.
   Puedes agregar, quitar o editar productos aquí.
────────────────────────────────────────────────────── */
const products = [
  { name: "Auriculares Pro X",    cat: "Audio",       price: 129, old: 179, emoji: "🎧", bg: "#1a1a2e", badge: "Oferta", stars: 5 },
  { name: "Reloj Minimalista",    cat: "Moda",        price: 89,  old: null, emoji: "⌚", bg: "#1a2520", badge: "Nuevo",  stars: 5 },
  { name: "Laptop Sleeve Cuero",  cat: "Tecnología",  price: 45,  old: 60,  emoji: "💼", bg: "#251a1a", badge: "Oferta", stars: 4 },
  { name: "Lámpara Nórdica",      cat: "Hogar",       price: 67,  old: null, emoji: "💡", bg: "#1e1e14", badge: null,    stars: 5 },
  { name: "Teclado Mecánico",     cat: "Tecnología",  price: 149, old: 199, emoji: "⌨️", bg: "#141e1e", badge: "Oferta", stars: 5 },
  { name: "Vela Artesanal",       cat: "Bienestar",   price: 28,  old: null, emoji: "🕯️", bg: "#1e1814", badge: "Nuevo",  stars: 4 },
  { name: "Cámara Vintage",       cat: "Tecnología",  price: 320, old: 400, emoji: "📷", bg: "#1a1520", badge: "Oferta", stars: 5 },
  { name: "Libro Arte Moderno",   cat: "Libros",      price: 35,  old: null, emoji: "📘", bg: "#141a20", badge: null,    stars: 4 },
];

/* ──────────────────────────────────────────────────────
   2. ESTADO DEL CARRITO
   Guardamos cuántos artículos hay en el carrito.
────────────────────────────────────────────────────── */
let cartCount = 0;

/* ──────────────────────────────────────────────────────
   3. RENDERIZAR PRODUCTOS
   Genera el HTML de cada tarjeta de producto
   y lo inserta en el contenedor #productsGrid.
────────────────────────────────────────────────────── */
function renderProducts() {
  const grid = document.getElementById('productsGrid');

  // Usamos map() para convertir cada objeto en HTML,
  // luego join('') los une en un solo string.
  grid.innerHTML = products.map((producto, indice) => {

    // Generamos las estrellas ★ según la puntuación
    const estrellasLlenas  = '★'.repeat(producto.stars);
    const estrellasVacias  = '☆'.repeat(5 - producto.stars);

    // Badge (etiqueta): null = sin etiqueta, "Nuevo" = badge naranja
    const badgeHTML = producto.badge
      ? `<span class="badge ${producto.badge === 'Nuevo' ? 'new' : ''}">${producto.badge}</span>`
      : '';

    // Precio tachado (precio anterior), solo si existe
    const precioOldHTML = producto.old
      ? `<span class="price-old">$${producto.old}</span>`
      : '';

    return `
      <div class="product-card" style="animation: fadeUp .5s ${indice * 0.08}s ease both">

        <!-- Imagen / emoji del producto -->
        <div class="product-img" style="background: ${producto.bg}">
          ${badgeHTML}
          <span>${producto.emoji}</span>
        </div>

        <!-- Información del producto -->
        <div class="product-info">
          <div class="product-category">${producto.cat.toUpperCase()}</div>
          <div class="product-name">${producto.name}</div>
          <div class="stars">${estrellasLlenas}${estrellasVacias}</div>

          <div class="product-footer">
            <div>
              <span class="price">$${producto.price}</span>
              ${precioOldHTML}
            </div>
            <!-- Al hacer clic llama a addToCart() con el nombre del producto -->
            <button class="add-btn" onclick="addToCart('${producto.name}')">+</button>
          </div>
        </div>

      </div>
    `;

  }).join('');
}

/* ──────────────────────────────────────────────────────
   4. AÑADIR AL CARRITO
   Incrementa el contador y muestra una notificación.
────────────────────────────────────────────────────── */
function addToCart(nombreProducto) {
  // Incrementar contador
  cartCount++;
  document.getElementById('cartCount').textContent = cartCount;

  // Mostrar notificación (toast)
  const toast = document.getElementById('toast');
  toast.textContent = `✓ "${nombreProducto}" añadido`;
  toast.classList.add('show');

  // Ocultar después de 2.5 segundos
  setTimeout(() => {
    toast.classList.remove('show');
  }, 2500);
}

/* ──────────────────────────────────────────────────────
   5. CUENTA REGRESIVA
   Calcula el tiempo restante (12 horas desde la carga)
   y actualiza los elementos cada segundo.
────────────────────────────────────────────────────── */

// Fecha límite: ahora + 12 horas en milisegundos
const fechaFin = Date.now() + 12 * 60 * 60 * 1000;

function actualizarCuentaRegresiva() {
  const diferencia = Math.max(0, fechaFin - Date.now());

  // Calcular horas, minutos y segundos
  const horas    = Math.floor(diferencia / 3600000);
  const minutos  = Math.floor((diferencia % 3600000) / 60000);
  const segundos = Math.floor((diferencia % 60000)   / 1000);

  // padStart(2, '0') asegura que siempre tenga 2 dígitos → "09" en lugar de "9"
  document.getElementById('hours').textContent = String(horas).padStart(2, '0');
  document.getElementById('mins').textContent  = String(minutos).padStart(2, '0');
  document.getElementById('secs').textContent  = String(segundos).padStart(2, '0');
}

// Ejecutar inmediatamente y repetir cada 1000ms (1 segundo)
actualizarCuentaRegresiva();
setInterval(actualizarCuentaRegresiva, 1000);

/* ──────────────────────────────────────────────────────
   6. DESPLAZAMIENTO SUAVE
   Evita conflicto con window.scrollTo nativo.
────────────────────────────────────────────────────── */
function scrollTo(selector) {
  const elemento = document.querySelector(selector);
  if (elemento) {
    elemento.scrollIntoView({ behavior: 'smooth' });
  }
}

/* ──────────────────────────────────────────────────────
   7. INICIALIZACIÓN
   Se ejecuta cuando el archivo carga.
────────────────────────────────────────────────────── */
renderProducts();
