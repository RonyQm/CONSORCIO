// ---------------------------
// DATOS DE PRODUCTOS (15 items)
// ---------------------------
// Cada producto tiene: id, title, price, short, long, img (ruta local en assets/img/)
const PRODUCTS = [
  {id:1, title:"Laptop Pro 14\"", price:4299, short:"Intel i7, 16GB RAM, 512GB SSD", long:"Rendimiento para empresa y multimedia. Pantalla 14\" IPS, batería 10h, peso 1.4kg.", img:"assets/img/prod-1.jpg"},
  {id:2, title:"Smartphone X200", price:1899, short:"6.5\" AMOLED, 128GB", long:"Cámara 64MP, carga rápida 65W, ideal para fotografía móvil y productividad.", img:"assets/img/prod-2.jpg"},
  {id:3, title:"Auriculares ANC Elite", price:499, short:"Cancelación activa de ruido", long:"Confortables, 35h de batería y sonido hi-fi.", img:"assets/img/prod-3.jpg"},
  {id:4, title:"Smartwatch Series 6", price:799, short:"Monitor cardiaco y GPS", long:"Resistente al agua, notificaciones inteligentes y control de actividad.", img:"assets/img/prod-4.jpg"},
  {id:5, title:"Tablet Pro 11\"", price:1599, short:"8GB RAM, 256GB", long:"Ideal para diseño y presentaciones, stylus opcional.", img:"assets/img/prod-5.jpg"},
  {id:6, title:"Cámara Compacta 4K", price:2599, short:"Video 4K y estabilización", long:"Compacta con excelente calidad para creación de contenido.", img:"assets/img/prod-1.jpg"},
  {id:7, title:"Router Empresarial AX", price:1299, short:"WiFi 6, gestión VLAN", long:"Alta capacidad para oficinas y Pymes.", img:"assets/img/prod-2.jpg"},
  {id:8, title:"Monitor 27\" 4K", price:1199, short:"IPS, color profesional", long:"Recomendado para edición de video y fotografía.", img:"assets/img/prod-3.jpg"},
  {id:9, title:"Dock Thunderbolt", price:399, short:"Varios puertos, 85W", long:"Expande tus puertos y carga laptop mediante Thunderbolt.", img:"assets/img/prod-4.jpg"},
  {id:10, title:"Teclado mecánico Pro", price:299, short:"Switches rojo, RGB", long:"Diseñado para escritura y gaming profesional.", img:"assets/img/prod-5.jpg"},
  {id:11, title:"Cámara IP 2MP", price:249, short:"Vigilancia 24/7", long:"Motion detection y acceso remoto seguro.", img:"assets/img/prod-1.jpg"},
  {id:12, title:"Almacenamiento NAS 4TB", price:999, short:"Backup centralizado", long:"Solución de almacenamiento para pequeñas empresas.", img:"assets/img/prod-2.jpg"},
  {id:13, title:"Microfono XLR Studio", price:549, short:"Calidad broadcast", long:"Ideal para podcast y transmisión profesional.", img:"assets/img/prod-3.jpg"},
  {id:14, title:"UPS 1500VA", price:799, short:"Protección y respaldo", long:"Protege equipos críticos y permite apagado seguro.", img:"assets/img/prod-4.jpg"},
  {id:15, title:"Estación de trabajo GPU", price:8199, short:"RTX + Xeon opcional", long:"Configuración para render y IA a demanda empresarial.", img:"assets/img/prod-5.jpg"}
];

// Tu número WA (coloca +51 al inicio); aquí usamos el que proporcionaste
const BUSINESS_WHATSAPP = "51989787512"; // +51 989 787 512

// ---------------------------
// FUNCIONES DE RENDER (INDEX / PRODUCTOS)
// ---------------------------
function el(tag, cls = ""){ const e = document.createElement(tag); if(cls) e.className = cls; return e; }

// Render destacados (index)
function renderFeatured(){
  const row = document.getElementById('featured-row');
  if(!row) return;
  const featured = PRODUCTS.slice(0,4);
  row.innerHTML = "";
  featured.forEach(p=>{
    const col = el('div','col-md-3');
    col.innerHTML = `
      <div class="card card-product h-100">
        <img src="${p.img}" alt="${p.title}" class="prod-img card-img-top">
        <div class="card-body">
          <h5 class="card-title small mb-1">${p.title}</h5>
          <div class="price">S/ ${p.price.toLocaleString()}</div>
          <p class="small text-muted mb-0">${p.short}</p>
          <a href="producto.html?id=${p.id}" class="stretched-link"></a>
        </div>
      </div>
    `;
    row.appendChild(col);
  });
}

// Render listado en productos.html
function renderProductsList(){
  const container = document.getElementById('products-list');
  if(!container) return;
  container.innerHTML = "";
  PRODUCTS.forEach(p=>{
    const col = el('div','col-12 col-md-6 col-lg-4');
    col.innerHTML = `
      <div class="card card-product h-100">
        <img src="${p.img}" alt="${p.title}" class="prod-img card-img-top">
        <div class="card-body">
          <h5 class="card-title">${p.title}</h5>
          <p class="text-muted small">${p.short}</p>
          <div class="d-flex justify-content-between align-items-center mt-3">
            <div class="price">S/ ${p.price.toLocaleString()}</div>
            <div>
              <a href="producto.html?id=${p.id}" class="btn btn-outline-primary btn-sm">Ver detalle</a>
              <a href="consulta.html?pid=${p.id}" class="btn btn-primary btn-sm ms-2">Solicitar</a>
            </div>
          </div>
        </div>
      </div>
    `;
    container.appendChild(col);
  });
}

// Filtrado simple
function filterProducts(){
  const q = (document.getElementById('search-box')?.value || "").toLowerCase();
  const filtered = PRODUCTS.filter(p=> p.title.toLowerCase().includes(q) || p.short.toLowerCase().includes(q));
  const container = document.getElementById('products-list');
  if(!container) return;
  container.innerHTML = "";
  filtered.forEach(p=>{
    const col = el('div','col-12 col-md-6 col-lg-4');
    col.innerHTML = `
      <div class="card card-product h-100">
        <img src="${p.img}" alt="${p.title}" class="prod-img card-img-top">
        <div class="card-body">
          <h5 class="card-title">${p.title}</h5>
          <p class="text-muted small">${p.short}</p>
          <div class="d-flex justify-content-between align-items-center mt-3">
            <div class="price">S/ ${p.price.toLocaleString()}</div>
            <div>
              <a href="producto.html?id=${p.id}" class="btn btn-outline-primary btn-sm">Ver</a>
              <a href="consulta.html?pid=${p.id}" class="btn btn-primary btn-sm ms-2">Solicitar</a>
            </div>
          </div>
        </div>
      </div>
    `;
    container.appendChild(col);
  });
}

// ---------------------------
// CARGAR DETALLE PRODUCTO (producto.html?id=...)
// ---------------------------
function loadProductDetail(){
  const detailEl = document.getElementById('product-detail');
  if(!detailEl) return;
  const params = new URLSearchParams(location.search);
  const id = parseInt(params.get('id') || "1", 10);
  const p = PRODUCTS.find(x=> x.id === id) || PRODUCTS[0];

  detailEl.innerHTML = `
    <div class="col-md-6">
      <img src="${p.img}" class="img-fluid rounded" style="object-fit:cover; width:100%; height:420px" alt="${p.title}">
    </div>
    <div class="col-md-6">
      <h2>${p.title}</h2>
      <div class="price mb-3">S/ ${p.price.toLocaleString()}</div>
      <p class="text-muted">${p.long}</p>
      <ul class="small text-muted">
        <li>Stock: Consultar</li>
        <li>Garantía: 12 meses</li>
        <li>Entrega: 2-5 días hábiles</li>
      </ul>

      <div class="mt-4">
        <a href="consulta.html?pid=${p.id}" class="btn btn-primary me-2">Solicitar información</a>
        <button id="btn-wa-now" class="btn btn-success">Enviar por WhatsApp</button>
      </div>

      <div class="mt-4 small text-muted">
        <strong>Referencia:</strong> IMERO-P${String(p.id).padStart(3,'0')}
      </div>
    </div>
  `;

  // evento para enviar WA directo:
  const btnWa = document.getElementById('btn-wa-now');
  if(btnWa){
    btnWa.addEventListener('click', ()=>{
      const text = encodeURIComponent(`Hola, quiero más info del producto: ${p.title} (Ref: IMERO-P${String(p.id).padStart(3,'0')}). Por favor contáctenme.`);
      window.open(`https://wa.me/${BUSINESS_WHATSAPP}?text=${text}`, '_blank');
    });
  }
}

// ---------------------------
// FORMULARIO DE CONSULTA (consulta.html)
// abre WA con los datos del cliente
// ---------------------------
function initConsultaForm(){
  const form = document.getElementById('consulta-form');
  if(!form) return;
  form.addEventListener('submit', (e)=>{
    e.preventDefault();
    const name = document.getElementById('c-name').value || "Sin nombre";
    const phone = document.getElementById('c-phone').value || "No proporcionado";
    const message = document.getElementById('c-message').value || "";
    const params = new URLSearchParams(location.search);
    const pid = params.get('pid');
    const product = pid ? (PRODUCTS.find(x=>x.id==pid)?.title || "") : "";

    // construir mensaje
    let text = `Hola Consorcio Imero,%0A%0AMe interesa${product?(' el producto: '+product):' sus servicios'}.%0A%0ANombre: ${encodeURIComponent(name)}%0ATeléfono: ${encodeURIComponent(phone)}%0AComentario: ${encodeURIComponent(message)}`;
    // abrir WA
    window.open(`https://wa.me/${BUSINESS_WHATSAPP}?text=${text}`, '_blank');
  });
}

// ---------------------------
// CONTACTO: boton WA (contacto.html)
// ---------------------------
function initContactPage(){
  const btn = document.getElementById('btn-whatsapp-contact');
  if(!btn) return;
  const text = encodeURIComponent("Hola Consorcio Imero, quisiera más información.");
  btn.href = `https://wa.me/${BUSINESS_WHATSAPP}?text=${text}`;
}

// ---------------------------
// ENCUESTA: guardar en localStorage y mostrar gracias
// ---------------------------
function initSurvey(){
  const form = document.getElementById('survey-form');
  const thanks = document.getElementById('survey-thanks');
  if(!form) return;
  form.addEventListener('submit', (e)=>{
    e.preventDefault();
    const q1 = document.getElementById('q1').value;
    const q2 = document.getElementById('q2').value;
    const existing = JSON.parse(localStorage.getItem('imero_survey') || '[]');
    existing.push({date: new Date().toISOString(), q1, q2});
    localStorage.setItem('imero_survey', JSON.stringify(existing));
    form.reset();
    thanks.classList.remove('d-none');
  });
}

// ---------------------------
// INICIALIZADOR (carga apropiada segun la página)
// ---------------------------
document.addEventListener('DOMContentLoaded', ()=>{
  // si hay contenedores, renderizar
  renderFeatured();
  renderProductsList();
  loadProductDetail();
  initConsultaForm();
  initContactPage();
  initSurvey();

  // ajustar botón WA global (otros usos)
  // opcional: colocar en todo el site algún otro enlace si se desea
});
