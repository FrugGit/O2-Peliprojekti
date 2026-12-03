// Käynnistää pelin
function startGame() {
  document.getElementById("game-menu").style.display = "none";
  document.getElementById("game-container").style.display = "block";
  const script = document.createElement("script");
  script.src = "game.js";
  document.body.appendChild(script);
}
// Näyttää pelin ohjeet
function showInstructions() {
  document.getElementById("menu-buttons").style.display = "none";
  document.getElementById("instructions").style.display = "block";
}
// Näyttää pistetaulukon
function showScoreboard() {
  document.getElementById("menu-buttons").style.display = "none";
  document.getElementById("scoreboard").style.display = "block";

  const resultElement = document.getElementById("result");
  loadScores(resultElement);
}
// Palaa takaisin aloitusvalikkoon
function backToMenu() {
  document.getElementById("instructions").style.display = "none";
  document.getElementById("scoreboard").style.display = "none";
  document.getElementById("menu-buttons").style.display = "flex";
}
// Näyttää pelin lopetuksen
function showEndScreen(message, score) {
  if (document.getElementById("game-end").style.display === "flex") {
    return;
  }

  document.getElementById("game-container").style.display = "none";
  document.getElementById("game-end").style.display = "flex";
  document.getElementById("end-message").textContent = message;

  if (message === "GAME OVER") {
    document.getElementById("end-reason").textContent =
      "The data centers reached the bottom ;)";
  }

  setTimeout(() => {
    const playerName = prompt("Enter your name (max 4 letters):")
      ?.toUpperCase()
      .replace(/[^A-Z]/g, "")
      .slice(0, 4);

    if (playerName) {
      saveScore(playerName, score);
    }
  }, 3000);
}
