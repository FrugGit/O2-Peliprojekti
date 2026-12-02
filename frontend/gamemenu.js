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
    alert("Scoreboard");
}
// Palaa takaisin aloitusvalikkoon
function backToMenu() {
    document.getElementById("instructions").style.display = "none";
    document.getElementById("menu-buttons").style.display = "flex";
}
// Näyttää pelin lopetuksen
function showEndScreen(message) {
    document.getElementById("game-container").style.display = "none";
    document.getElementById("game-end").style.display = "flex";
    document.getElementById("end-message").textContent= message;
if (message === "GAME OVER") {
    document.getElementById("end-reason").textContent =
    "The data centers reached the bottom ;)";
}
}