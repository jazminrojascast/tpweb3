//Jazmín Rojas 127580/3 y Maria Del Mar Rossi 124988/2
// Noviembre 2026
//COM: 3
// link al video:https://youtu.be/4pj8s-gq9MY
let juego;
let fuente;
let ImgTaylor;
let ImgTaylorCantando;
let ImgTaylorSinVoz;
let ImgNota;
let ImgMute;
let ImgFondoInicio;
let ImgBotonIniciar;
let ImgBotonCreditos;
let ImgBotonReiniciar;
let ImgBotonJugar;
let ImgGanaste;
let ImgPerdiste;
let ImgCreditos;
let ImgInstrucciones;
let fondo;
let cancion;
let sonidoGanaste;
let sonidoPerdiste;
let sonidoCreditos;
let izquierda = false;
let derecha = false;

function preload() {
  fondo = loadImage("tpfinalparte2/data/fondo.jpg");
  fuente = loadFont ("tpfinalparte2/data/unifont.otf");
  ImgFondoInicio = loadImage("tpfinalparte2/data/fondoInicio.png");
  ImgBotonIniciar = loadImage("tpfinalparte2/data/botonIniciar.png");
  ImgBotonCreditos = loadImage("tpfinalparte2/data/BotonCreditos.png");
  ImgBotonReiniciar = loadImage("tpfinalparte2/data/botonReiniciar.png");
  ImgBotonJugar = loadImage("tpfinalparte2/data/botonJugar.png");
  ImgGanaste = loadImage("tpfinalparte2/data/ganaste.png");
  ImgPerdiste = loadImage("tpfinalparte2/data/perdiste.png");
  ImgCreditos = loadImage("tpfinalparte2/data/creditos.png");
  ImgInstrucciones = loadImage("tpfinalparte2/data/instrucciones.png");
  ImgTaylor = loadImage("tpfinalparte2/data/TaylorSwift.png");
  ImgTaylorCantando = loadImage("tpfinalparte2/data/TaylorCantando.PNG");
  ImgTaylorSinVoz = loadImage("tpfinalparte2/data/TaylorSinVoz.PNG");
  ImgNota = loadImage("tpfinalparte2/data/NotaMusical.png");
  ImgMute = loadImage("tpfinalparte2/data/ObstaculoMute.png");
  sonidoGanaste = loadSound ("tpfinalparte2/data/ganaste.mp3");
  sonidoPerdiste = loadSound ("tpfinalparte2/data/perdiste.mp3");
  sonidoCreditos = loadSound("tpfinalparte2/data/creditos.mp3");
  cancion = loadSound("tpfinalparte2/data/cancion.mp3");
}

function setup() {
  createCanvas(800, 400);
  juego = new Juego();
}

function draw() {
  juego.dibujar();
}

function mousePressed() {
  juego.click();
}

function keyPressed() {
  if (key == 'a' || key == 'A') {
    izquierda = true;
  }
  if (key == 'k' || key == 'K') {
    derecha = true;
  }
}

function keyReleased() {
  if (key == 'a' || key == 'A') {
    izquierda = false;
  }
  if (key == 'k' || key == 'K') {
    derecha = false;
  }
}
