function irGaleria(){

  document.body.classList.add("fade-out");

  setTimeout(() => {
    window.location.href = "galeria.html";
  }, 600);
}

function irCartas(){

  document.body.classList.add("fade-out");

  setTimeout(() => {
    window.location.href = "cartas.html";
  }, 600);
}

function mostrarTexto(imagen){

  const mensaje =
    imagen.nextElementSibling;

  if(mensaje.style.opacity === "1"){

    mensaje.style.opacity = "0";
    mensaje.style.visibility = "hidden";

  }else{

    mensaje.style.opacity = "1";
    mensaje.style.visibility = "visible";
  }
}

function abrirTab(id){

  const tabs =
    document.querySelectorAll(".tab-contenido");

  tabs.forEach(tab => {
    tab.style.display = "none";
  });

  document.getElementById(id).style.display = "block";
}

function abrirCarta(id){

  const carta =
    document.getElementById(id);

  if(carta.style.display === "block"){
    carta.style.display = "none";
  }else{
    carta.style.display = "block";
  }
}

function actualizarContador(){

  const fechaInicio =
    new Date("2025-09-29 00:00:00");

  const ahora = new Date();

  const diferencia =
    ahora - fechaInicio;

  const dias =
    Math.floor(diferencia / (1000 * 60 * 60 * 24));

  const horas =
    ahora.getHours();

  const minutos =
    ahora.getMinutes();

  document.getElementById("tiempoJuntos").innerHTML =
    `Llevamos juntos ${dias} días 💛`;
}

setInterval(actualizarContador, 1000);

function pantallaSecreta(){

  const clave =
    prompt("Introduce nuestra contraseña 💛");

  if(clave === "29092025"){

    alert("Bienvenida mi amor ✨");

    window.location.href =
      "secreto.html";

  }else{

    alert("Contraseña incorrecta 💔");
  }
}

function incorrecto(){

  alert("Ese no era 😢");
}

function correcto(){

  document.getElementById(
    "cartaFinal"
  ).style.display = "block";
}

function irJuego(){

  document.body.classList.add("fade-out");

  setTimeout(() => {

    window.location.href =
      "juego.html";

  }, 600);
}

let corazonCorrecto =
  Math.floor(Math.random() * 5);

function comprobarCorazon(numero){

  if(numero === corazonCorrecto){

    document.getElementById(
      "cartaFinal"
    ).style.display = "block";

  }else{

    alert("Ese no era 😢");

  }
}