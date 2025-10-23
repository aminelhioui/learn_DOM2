document.addEventListener("DOMContentLoaded", function () {
  const colorBox = document.getElementById("color-box");
  const changeColorBtn = document.getElementById("change-color-btn");

  // Fonction pour générer une couleur aléatoire au format HEX
  function getRandomColor() {
    const letters = "0123456789ABCDEF";
    let color = "#";
    for (let i = 0; i < 6; i++) {
      color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
  }

  // Événement sur le clic du bouton
  changeColorBtn.addEventListener("click", function () {
    const randomColor = getRandomColor();

    // Changer la couleur du carré
    colorBox.style.backgroundColor = randomColor;

    // Changer aussi la couleur du bouton
    changeColorBtn.style.backgroundColor = randomColor;

    // Adapter la couleur du texte du bouton pour être lisible
    const luminance = parseInt(randomColor.slice(1), 16) > 0xffffff / 2 ? "black" : "white";
    changeColorBtn.style.color = luminance;
  });
});

