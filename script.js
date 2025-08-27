const personagem = document.getElementById('personagem');
const cenario = document.getElementById('cenario');

let x = 50;
let y = 250;
const passo = 10;

document.addEventListener('keydown', function(event) {
  if (["ArrowRight","ArrowLeft","ArrowUp","ArrowDown"].includes(event.key)) {
    event.preventDefault();
  }

  const maxX = cenario.clientWidth - personagem.clientWidth;
  const maxY = cenario.clientHeight - personagem.clientHeight;

  if (event.key === "ArrowRight" && x < maxX) {
    x += passo;
  }
  if (event.key === "ArrowLeft" && x > 0) {
    x -= passo;
  }
  if (event.key === "ArrowUp" && y > 0) {
    y -= passo;
  }
  if (event.key === "ArrowDown" && y < maxY) {
    y += passo;
  }

  personagem.style.left = x + "px";
  personagem.style.top = y + "px";
});
