// On attend que la page HTML soit complètement chargée
document.addEventListener("DOMContentLoaded", function () {

  // On récupère la boîte et le bouton grâce à leurs id
  const colorBox = document.getElementById("color-box");
  const changeColorBtn = document.getElementById("change-color-btn");

  // Cette fonction crée une couleur aléatoire en hexadécimal
  function getRandomColor() {
    const letters = "0123456789ABCDEF";
    let color = "#";

    for (let i = 0; i < 6; i++) {
      color = color + letters[Math.floor(Math.random() * 16)];
    }

    return color;
  }

  // Quand on clique sur le bouton, la boîte change de couleur
  changeColorBtn.addEventListener("click", function () {
    const randomColor = getRandomColor();
    colorBox.style.backgroundColor = randomColor;
  });

});
