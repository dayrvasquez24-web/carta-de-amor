// 1. EDITA AQUÍ TU MENSAJE DE AMOR
const mensajeCarta = `Quería hacerte algo diferente, creado por mí desde cero, para recordarte lo mucho que significas en mi vida.

Desde que llegaste, cada día tiene un color distinto. Me encanta tu sonrisa, la forma en la que me haces sentir y cada momento que compartimos juntos, desde los más simples hasta los más locos.

Gracias por ser mi persona favorita. Te Amo muchísimo.`;

const btnAbrirSobre = document.getElementById("btn-abrir-sobre");
const pantallaSobre = document.getElementById("pantalla-sobre");
const pantallaCarta = document.getElementById("pantalla-carta");
const textoCarta = document.getElementById("texto-carta");

// 2. Función que escribe la carta letra por letra
let indice = 0;
function escribirCarta() {
  if (indice < mensajeCarta.length) {
    textoCarta.textContent += mensajeCarta.charAt(indice);
    indice++;
    setTimeout(escribirCarta, 35);
  }
}

// 3. Al hacer clic en el sobre
btnAbrirSobre.addEventListener("click", () => {
  pantallaSobre.classList.add("oculto");
  pantallaCarta.classList.remove("oculto");
  escribirCarta();
});

// 4. Corazones flotando
setInterval(() => {
  const corazon = document.createElement("div");
  corazon.classList.add("corazon-flotante");
  corazon.textContent = "❤️";
  corazon.style.left = Math.random() * 100 + "vw";
  corazon.style.fontSize = Math.random() * 15 + 15 + "px";

  document.getElementById("corazones-fondo").appendChild(corazon);

  setTimeout(() => {
    corazon.remove();
  }, 6000);
}, 500);