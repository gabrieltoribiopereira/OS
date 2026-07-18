// ==== Variables globales ====
let biggestIndex = 1;
var selectedIcon = undefined;

// ==== Reloj de la barra superior ====
function actualizarHora() {
  document.querySelector("#timeElement").textContent = new Date().toLocaleString();
}
actualizarHora();
setInterval(actualizarHora, 1000);

// ==== Referencias a elementos ====
var topBar = document.querySelector("#top");
var welcomeScreen = document.querySelector("#window");
var welcomeScreenClose = document.querySelector("#welcomeclose");
var welcomeScreenOpen = document.querySelector("#welcomeopen");
var notesScreen = document.querySelector("#notes");
var notesScreenClose = document.querySelector("#notesclose");
var notesScreenOpen = document.querySelector("#notesopen");

// ==== Abrir / cerrar ventanas ====
// Usamos display para mostrar/ocultar (coincide con openWindow)
function abrirVentana(element) {
  element.style.display = "flex";
  biggestIndex++;
  element.style.zIndex = biggestIndex;
  if (topBar) topBar.style.zIndex = biggestIndex + 1;
}

function cerrarVentana(element) {
  element.style.display = "none";
}

// Alias para el onclick del HTML del icono Libros
function openWindow(element) {
  abrirVentana(element);
}

// ==== Traer ventana al frente al hacer click ====
function handleWindowTap(element) {
  biggestIndex++;
  element.style.zIndex = biggestIndex;
  if (topBar) topBar.style.zIndex = biggestIndex + 1;
}

// ==== Listeners de la ventana de bienvenida (GTP-OS) ====
welcomeScreenOpen.addEventListener("click", function () {
  abrirVentana(welcomeScreen);
});

welcomeScreenClose.addEventListener("click", function (event) {
  event.stopPropagation();
  cerrarVentana(welcomeScreen);
});

// ==== Listeners de la ventana de notas ====
// El icono Libros ya abre notas por su onclick="openWindow(...)" en el HTML,
// pero dejamos también el del icono por si acaso:
notesScreenOpen.addEventListener("click", function (event) {
  event.stopPropagation();
  abrirVentana(notesScreen);
});

notesScreenClose.addEventListener("click", function (event) {
  event.stopPropagation();
  cerrarVentana(notesScreen);
});

// ==== Traer al frente al hacer click en cada ventana ====
welcomeScreen.addEventListener("mousedown", () => handleWindowTap(welcomeScreen));
notesScreen.addEventListener("mousedown", () => handleWindowTap(notesScreen));

// ==== Hacer ventanas arrastrables ====
dragElement(document.getElementById("window"));
dragElement(document.querySelector("#notes"));

function dragElement(element) {
  var initialX = 0;
  var initialY = 0;
  var currentX = 0;
  var currentY = 0;

  var header = document.getElementById(element.id + "header");
  if (header) {
    header.onmousedown = startDragging;
  } else {
    element.onmousedown = startDragging;
  }

  function startDragging(e) {
    e = e || window.event;
    e.preventDefault();
    initialX = e.clientX;
    initialY = e.clientY;
    document.onmouseup = stopDragging;
    document.onmousemove = doDrag;
  }

  function doDrag(e) {
    e = e || window.event;
    e.preventDefault();
    currentX = initialX - e.clientX;
    currentY = initialY - e.clientY;
    initialX = e.clientX;
    initialY = e.clientY;
    element.style.top = (element.offsetTop - currentY) + "px";
    element.style.left = (element.offsetLeft - currentX) + "px";
  }

  function stopDragging() {
    document.onmouseup = null;
    document.onmousemove = null;
  }
}
