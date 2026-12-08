// ===== PRODUCTOS =====

const RUTA_IMG = 'img/';

// Catalogo items
const productos = [
  {n:"Guitarra acústica", c:"Cuerdas", p:450000, col:"#7a4a24", img:"guitarraacustica.jpg",
   d:"Tapa de abeto y cuerpo de caoba, con sonido cálido para acompañar canto.",
   s:["Cuerdas de acero","Diapasón de palisandro","Incluye funda"]},
  {n:"Violín 4/4", c:"Cuerdas", p:890000, col:"#8c3b1f", img:"violin4x4.jpg",
   d:"Violín de estudio con arco y estuche, afinado y ajustado en taller.",
   s:["Tapa de abeto macizo","Clavijas de ébano","Incluye arco y resina"]},
  {n:"Guitarra eléctrica", c:"Cuerdas", p:1350000, col:"#3d4a5c", img:"guitarraelectrica.jpeg",
   d:"Dos pastillas humbucker y cuerpo sólido, versátil para rock y blues.",
   s:["Cuerpo de tilo","Mástil de arce","Cable no incluido"]},
  {n:"Flauta traversa", c:"Vientos", p:780000, col:"#6b6b73", img:"flautatraversa.jpg",
   d:"Flauta plateada en Do, pensada para estudiantes de banda y conservatorio.",
   s:["Llaves cerradas","Cuerpo plateado","Incluye estuche y paño"]},
  {n:"Saxofón alto", c:"Vientos", p:3200000, col:"#a8782a", img:"saxofonalto.webp",
   d:"Saxofón en Mib con acabado dorado, ideal para jazz y banda.",
   s:["Boquilla incluida","Estuche rígido","Revisado en taller"]},
  {n:"Cajón peruano", c:"Percusión", p:320000, col:"#8a5a34", img:"cajonperuano.webp",
   d:"Cajón de madera con bordón interno, sonido seco y potente.",
   s:["Madera de abedul","Tapa frontal de 4 mm","Cómodo para sentarse encima"]},
  {n:"Batería acústica 5 piezas", c:"Percusión", p:2400000, col:"#5a2a2a", img:"bateria.jpg",
   d:"Set completo con platillos y banco para empezar a tocar.",
   s:["Bombo de 22 pulgadas","Hardware incluido","Baquetas de regalo"]},
  {n:"Teclado de 61 teclas", c:"Teclados", p:620000, col:"#2f4b4f", img:"teclado.webp",
   d:"Teclado sensitivo con ritmos y sonidos, buen primer paso hacia el piano.",
   s:["61 teclas sensitivas","Atril incluido","Entrada para pedal"]}
];

const fmt = n => n.toLocaleString('es-CO',{style:'currency',currency:'COP',maximumFractionDigits:0});
// Fondo de la imagen: la foto si existe, o el degradado de color si no
const fondoDe = x => x.img
  ? `url('${RUTA_IMG}${x.img}') center/cover`
  : `linear-gradient(145deg,${x.col},#120d0a)`;

let cat = 'todos', max = 4000000;
const grid = document.getElementById('grid');

function pintar(){
  const lista = productos.map((x,i)=>({...x,i})).filter(x => (cat==='todos'||x.c===cat) && x.p<=max);
  document.getElementById('vacio').classList.toggle('d-none', lista.length>0);
  grid.innerHTML = lista.map(x => `
    <div class="col"><div class="card h-100">
      <div class="thumb" style="background:${fondoDe(x)}">${x.img ? '' : x.c}</div>
      <div class="card-body">
        <h3 class="h5">${x.n}</h3>
        <p class="text-secondary small mb-0">${x.d}</p>
      </div>
      <div class="card-footer d-flex justify-content-between align-items-center bg-transparent border-secondary">
        <span class="price">${fmt(x.p)}</span>
        <button class="btn btn-primary btn-sm" data-i="${x.i}">Ver más</button>
      </div>
    </div></div>`).join('');
}

// Filtro por categoría
document.getElementById('chips').addEventListener('click', e=>{
  const b = e.target.closest('.chip'); if(!b) return;
  document.querySelectorAll('.chip').forEach(c=>c.classList.remove('active'));
  b.classList.add('active'); cat = b.dataset.cat; pintar();
});

// Filtro por precio
const rango = document.getElementById('rango'), rTxt = document.getElementById('rangoTxt');
const actualizaRango = ()=>{ max = +rango.value; rTxt.textContent = fmt(max); pintar(); };
rango.addEventListener('input', actualizaRango);

// Ventana "Ver más"
grid.addEventListener('click', e=>{
  const b = e.target.closest('button[data-i]'); if(!b) return;
  const x = productos[b.dataset.i];
  const dThumb = document.getElementById('dThumb');
  document.getElementById('detalleTitulo').textContent = x.n;
  dThumb.style.background = fondoDe(x);
  dThumb.textContent = x.img ? '' : x.c;
  document.getElementById('dDesc').textContent = x.d;
  document.getElementById('dSpecs').innerHTML = x.s.map(t=>`<li>• ${t}</li>`).join('');
  document.getElementById('dPrecio').textContent = fmt(x.p);
  bootstrap.Modal.getOrCreateInstance(document.getElementById('detalle')).show();
});

actualizaRango();



// ===== FORMULARIO DE REGISTRO =====
const formRegistro = document.getElementById('formRegistro');
const { password, confirmar } = formRegistro.elements;

const revisaClaves = () =>
  confirmar.setCustomValidity(password.value === confirmar.value ? '' : 'No coinciden');
password.addEventListener('input', revisaClaves);
confirmar.addEventListener('input', revisaClaves);

formRegistro.addEventListener('submit', e => {
  e.preventDefault();
  revisaClaves();
  formRegistro.classList.add('was-validated');
  if (!formRegistro.checkValidity()) return;   // si algo está mal, no deja pasar

  // Aquí envías los datos al servidor
  bootstrap.Modal.getOrCreateInstance(document.getElementById('registro')).hide();
  formRegistro.reset();
  formRegistro.classList.remove('was-validated');
});

// Marca en rojo cada campo al salir de él
formRegistro.querySelectorAll('input').forEach(campo => {
  campo.addEventListener('blur', () => campo.classList.toggle('is-invalid', !campo.checkValidity()));
  campo.addEventListener('input', () => {
    if (campo.classList.contains('is-invalid')) campo.classList.toggle('is-invalid', !campo.checkValidity());
  });
});